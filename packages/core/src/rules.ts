import { checkAllArithmetic, largestStorage, yearlyBytes } from "./quantities";
import { isAnnotation, type Design, type DesignNode } from "./schema";

/**
 * Deterministic design rules (spec FR-8.5, FR-8.6, section 6.5).
 *
 * A rule looks at the drawn graph plus the written text and returns findings. Detection is code;
 * a model only phrases the follow-up. Every rule is phase-gated: it cannot fire before `phase`
 * (AC-8.2, release-blocking), so a half-drawn diagram at minute 3 is never judged as finished.
 */

export const PHASES = ["clarify", "estimate", "design", "scale", "failures"] as const;
export type Phase = (typeof PHASES)[number];
export const phaseIndex = (p: Phase) => PHASES.indexOf(p);

/** Suggested minutes per phase (spec 2.2) and the one-line explainer shown when a phase is clicked. */
export const PHASE_INFO: Record<Phase, { label: string; minutes: number; explainer: string }> = {
  clarify: { label: "Clarify", minutes: 4, explainer: "Ask what the system must do and how big it is before you draw anything." },
  estimate: { label: "Estimate", minutes: 3, explainer: "Put numbers on it: requests per second, storage, bandwidth. Write the arithmetic down." },
  design: { label: "Design", minutes: 10, explainer: "Draw the main path from client to data, then explain each box and arrow." },
  scale: { label: "Scale", minutes: 6, explainer: "Traffic grows 10x. Find the bottleneck and say how you would remove it." },
  failures: { label: "Failures", minutes: 4, explainer: "Pick any box and ask: what happens when this dies?" },
};

export type Severity = "blocker" | "significant" | "minor" | "observation";
export const SEVERITY_RANK: Record<Severity, number> = { blocker: 3, significant: 2, minor: 1, observation: 0 };

export interface DesignFinding {
  ruleId: string;
  severity: Severity;
  nodeIds: string[];
  /** Internal wording: "DB has no replica". */
  statement: string;
  /** The question to put to the student. */
  probe: string;
  /** The rule cannot fire before this phase. */
  phaseRequired: Phase;
}

export interface RuleContext {
  design: Design;
  /** Problem statement text (prompt, requirements, tags): lets rules like "media needs a CDN" know the domain. */
  problemText?: string;
}

interface Rule {
  id: string;
  severity: Severity;
  phase: Phase;
  /** Only fire once the phase has been left (for rules that mean "by the end of X, nothing"). */
  afterPhase?: boolean;
  run(g: Graph, ctx: RuleContext): Array<Pick<DesignFinding, "nodeIds" | "statement" | "probe">>;
}

/* ---------- graph helpers ---------- */

const DATA_STORES = new Set(["sql_db", "nosql_db", "graph_db", "timeseries_db", "object_store", "search_index", "vector_db"]);
const DATABASES = new Set(["sql_db", "nosql_db", "graph_db", "timeseries_db"]);
const QUEUES = new Set(["message_queue", "event_stream", "pubsub"]);
const PASS_THROUGH = new Set(["load_balancer", "api_gateway", "cdn", "rate_limiter", "dns"]);
const STANDBY = /stand[- ]?by|fail[- ]?over|hot spare|secondary|mirror|active[- ]active|multi[- ]az|replicat/;
const ENTRY_TARGETS = new Set(["api_gateway", "load_balancer", "app_service", "websocket_gateway"]);

class Graph {
  readonly nodes: DesignNode[];
  readonly byId = new Map<string, DesignNode>();
  readonly out = new Map<string, Array<{ to: string; async: boolean }>>();
  readonly inc = new Map<string, string[]>();
  readonly text: string;
  readonly estimationText: string;

  constructor(readonly design: Design) {
    this.nodes = design.nodes.filter((n) => !isAnnotation(n.type));
    for (const n of this.nodes) {
      this.byId.set(n.id, n);
      this.out.set(n.id, []);
      this.inc.set(n.id, []);
    }
    for (const e of design.edges) {
      if (!this.byId.has(e.from) || !this.byId.has(e.to)) continue;
      this.out.get(e.from)!.push({ to: e.to, async: !!e.async });
      this.inc.get(e.to)!.push(e.from);
    }
    // everything the student has written, including free text boxes and sticky notes
    const parts: string[] = [];
    for (const n of design.nodes) parts.push(n.label, n.notes ?? "");
    for (const e of design.edges) parts.push(e.label ?? "");
    parts.push(...Object.values(design.sections));
    this.text = parts.join("\n").toLowerCase();
    this.estimationText = design.sections.estimation;
  }

  ofType(...types: string[]) {
    const s = new Set(types);
    return this.nodes.filter((n) => s.has(n.type));
  }
  mentions(re: RegExp) {
    return re.test(this.text);
  }
  /** Can any of `from` reach any node satisfying `goal` without passing through `skip`? */
  reaches(from: DesignNode[], goal: (n: DesignNode) => boolean, skip?: string): boolean {
    const seen = new Set<string>();
    const stack = from.filter((n) => n.id !== skip).map((n) => n.id);
    while (stack.length) {
      const id = stack.pop()!;
      if (seen.has(id) || id === skip) continue;
      seen.add(id);
      if (goal(this.byId.get(id)!)) return true;
      for (const nx of this.out.get(id)!) stack.push(nx.to);
    }
    return false;
  }
  /** Longest chain of synchronous edges starting at a client and ending at a data store. */
  syncDepth(): number {
    const memo = new Map<string, number>();
    const visiting = new Set<string>();
    const depth = (id: string): number => {
      if (memo.has(id)) return memo.get(id)!;
      if (visiting.has(id)) return 0;
      visiting.add(id);
      let best = DATA_STORES.has(this.byId.get(id)!.type) ? 0 : -Infinity;
      for (const nx of this.out.get(id)!) {
        if (nx.async) continue;
        // a load balancer, gateway, CDN or limiter forwards the request; it is not a hop that adds a dependency
        best = Math.max(best, (PASS_THROUGH.has(this.byId.get(nx.to)!.type) ? 0 : 1) + depth(nx.to));
      }
      visiting.delete(id);
      memo.set(id, best);
      return best;
    };
    return Math.max(0, ...this.ofType("client").map((c) => depth(c.id)));
  }
}

const redundant = (g: Graph, n: DesignNode) =>
  (n.replicas ?? 1) >= 2 || g.ofType(n.type).length >= 2 || (DATA_STORES.has(n.type) && (STANDBY.test(`${n.label} ${n.notes ?? ""}`) || g.mentions(/stand[- ]?by|fail[- ]?over|hot spare/)));
const name = (n: DesignNode) => n.label.trim() || n.type.replace(/_/g, " ");
const GENERIC_LABEL = /^(box|node|thing|item|component|service|server|db|database|block|rect)\s*\d*$/i;

/* ---------- the rules ---------- */

type Hit = Pick<DesignFinding, "nodeIds" | "statement" | "probe">;
const one = (statement: string, probe: string, nodeIds: string[] = []): Hit[] => [{ nodeIds, statement, probe }];
const rule = (id: string, severity: Severity, phase: Phase, afterPhase: boolean, run: Rule["run"]): Rule => ({ id, severity, phase, afterPhase: afterPhase || undefined, run });

const RULES: Rule[] = [
  {
    id: "no_capacity_estimate",
    severity: "significant",
    phase: "estimate",
    afterPhase: true,
    run: (g) =>
      /\d/.test(g.estimationText) && g.design.sections.estimation.trim().length > 20
        ? []
        : [
            {
              nodeIds: [],
              statement: "No capacity estimate was written",
              probe: "Before we go further: roughly how many requests per second and how much storage are we talking about? Show me the arithmetic.",
            },
          ],
  },
  {
    id: "arithmetic_wrong",
    severity: "minor",
    phase: "estimate",
    run: (g) =>
      checkAllArithmetic(g.estimationText)
        .filter((v) => v.status === "wrong")
        .map((v) => ({
          nodeIds: [],
          statement: `Arithmetic does not check out: ${v.line.trim()}`,
          probe: `Let me check that with you: ${(v as { message: string }).message}, right? Does that change anything?`,
        })),
  },
  {
    id: "no_read_write_ratio",
    severity: "significant",
    phase: "design",
    run: (g) =>
      g.mentions(/read[\s-]*(heavy|dominat)|write[\s-]*heavy|read\s*(vs|\/|to)\s*write|\br\s*:\s*w\b|read[^.\n]{0,25}\d+\s*:\s*\d+|\d+\s*:\s*\d+[^.\n]{0,20}(read|write)|mostly (reads|writes)|(reads|writes) (dominate|outnumber)|more (reads|writes)|reads? (are|is) (much )?(more|less)/)
        ? []
        : [
            {
              nodeIds: [],
              statement: "Read/write ratio never stated",
              probe: "Is this read-heavy or write-heavy? Does the answer change your database choice?",
            },
          ],
  },
  {
    id: "unlabelled_components",
    severity: "observation",
    phase: "design",
    run: (g) => {
      const bad = g.nodes.filter((n) => !n.label.trim() || GENERIC_LABEL.test(n.label.trim()));
      return bad.map((n) => ({
        nodeIds: [n.id],
        statement: `Component '${n.label || n.type}' has a generic label`,
        probe: `What exactly is "${n.label.trim() || n.type.replace(/_/g, " ")}"? Which technology, and what does it hold or do?`,
      }));
    },
  },
  {
    id: "disconnected_component",
    severity: "minor",
    phase: "design",
    run: (g) =>
      g.nodes.length < 2
        ? []
        : g.nodes
            .filter((n) => g.out.get(n.id)!.length === 0 && g.inc.get(n.id)!.length === 0)
            .map((n) => ({
              nodeIds: [n.id],
              statement: `${name(n)} is not connected to anything`,
              probe: `How does ${name(n)} fit in? Who talks to it, and what does it talk to?`,
            })),
  },
  {
    id: "cache_no_invalidation",
    severity: "significant",
    phase: "design",
    run: (g) =>
      g.ofType("cache").length === 0 || g.mentions(/invalidat|ttl|expir|evict|write[- ]?(through|back|around)|cache[- ]aside|refresh|stale/)
        ? []
        : g.ofType("cache").map((n) => ({
            nodeIds: [n.id],
            statement: `${name(n)} has no invalidation or expiry story`,
            probe: `How does ${name(n)} know when the underlying data changes? What do users see in the meantime?`,
          })),
  },
  {
    id: "nosql_tradeoff",
    severity: "minor",
    phase: "design",
    run: (g) =>
      g.ofType("nosql_db").length === 0 || g.mentions(/trade[- ]?off|gave up|give up|join|relational|schema|acid|transaction/)
        ? []
        : g.ofType("nosql_db").map((n) => ({
            nodeIds: [n.id],
            statement: `${name(n)}: NoSQL chosen with no trade-off stated`,
            probe: `What did you give up by not using a relational database for ${name(n)}?`,
          })),
  },
  {
    id: "sync_chain_depth",
    severity: "minor",
    phase: "design",
    run: (g) => {
      const d = g.syncDepth();
      return d >= 4
        ? [
            {
              nodeIds: [],
              statement: `${d} synchronous hops from client to data`,
              probe: `A request goes through ${d} synchronous hops before it reaches data. Which of them could be asynchronous, and what happens to latency if one is slow?`,
            },
          ]
        : [];
    },
  },
  {
    id: "no_cdn_for_static",
    severity: "minor",
    phase: "design",
    run: (g, ctx) =>
      g.ofType("cdn").length > 0 || !/\b(media|video|image|photo|static|stream|thumbnail|file|download)s?\b/i.test(ctx.problemText ?? "")
        ? []
        : [
            {
              nodeIds: [],
              statement: "Media or static content with no CDN",
              probe: "Users are fetching media from all over. How do they get it quickly, and what does that cost your origin?",
            },
          ],
  },
  {
    id: "no_load_balancer",
    severity: "significant",
    phase: "scale",
    run: (g) => {
      const services = g.ofType("app_service");
      const many = services.length >= 2 || services.some((n) => (n.replicas ?? 1) >= 2);
      return many && g.ofType("load_balancer", "api_gateway").length === 0
        ? [
            {
              nodeIds: services.map((n) => n.id),
              statement: "Several service instances but nothing spreads traffic across them",
              probe: "You run more than one instance of the service. What decides which one receives each request?",
            },
          ]
        : [];
    },
  },
  {
    id: "db_no_replica",
    severity: "significant",
    phase: "scale",
    run: (g) =>
      g.ofType(...DATABASES).filter((n) => !redundant(g, n) && g.ofType(...DATABASES).length === 1).map((n) => ({
        nodeIds: [n.id],
        statement: `${name(n)} is a single node with no replica`,
        probe: `What happens when ${name(n)} goes down? And what happens to reads when traffic grows tenfold?`,
      })),
  },
  {
    id: "unbounded_queue",
    severity: "significant",
    phase: "scale",
    run: (g) =>
      g.mentions(/autoscal|consumer group|scale (out )?(the )?(workers?|consumers?)|backpressure|back-pressure|dead[- ]letter|dlq|max(imum)? (queue|depth)|bounded/)
        ? []
        : g.ofType(...QUEUES).map((n) => {
            const consumers = g.out.get(n.id)!.map((o) => g.byId.get(o.to)!).filter((c) => c.type === "worker" || c.type === "stream_processor");
            const scaled = consumers.some((c) => (c.replicas ?? 1) >= 2) || consumers.length >= 2;
            return scaled
              ? null
              : {
                  nodeIds: [n.id],
                  statement: `${name(n)} has no consumer scaling or bound`,
                  probe: `Traffic jumps tenfold. What happens to ${name(n)}: how does it drain, and what if it fills up?`,
                };
          }).filter((f): f is NonNullable<typeof f> => f !== null),
  },
  {
    id: "no_rate_limit",
    severity: "significant",
    phase: "scale",
    run: (g) => {
      const publicEntry = g.ofType("client").some((c) => g.out.get(c.id)!.some((o) => ENTRY_TARGETS.has(g.byId.get(o.to)!.type) || DATABASES.has(g.byId.get(o.to)!.type)));
      return publicEntry && g.ofType("rate_limiter").length === 0 && !g.mentions(/rate[- ]?limit|throttl|token bucket|leaky bucket|quota/)
        ? [
            {
              nodeIds: g.ofType("api_gateway", "load_balancer", "app_service").slice(0, 1).map((n) => n.id),
              statement: "Public entry point with no rate limiting",
              probe: "What stops one client from calling this a million times a minute?",
            },
          ]
        : [];
    },
  },
  {
    id: "no_partition_key",
    severity: "significant",
    phase: "scale",
    run: (g) =>
      g.ofType(...DATABASES).filter((n) => /shard|partition/i.test(`${n.label} ${n.notes ?? ""}`) && !/(shard(ed|ing)?|partition(ed|ing)?)\s*(by|on|using|key)\s*[:=]?\s*\w+|(shard|partition)\s*key\s*[:=]?\s*\w+/i.test(`${n.label} ${n.notes ?? ""}`)).map((n) => ({
        nodeIds: [n.id],
        statement: `${name(n)} is sharded but no key is named`,
        probe: `You said ${name(n)} is sharded. On what key, and what happens to a hot key?`,
      })),
  },
  {
    id: "single_store_large_data",
    severity: "significant",
    phase: "scale",
    run: (g) => {
      const big = largestStorage(g.estimationText);
      const dbs = g.ofType(...DATABASES);
      return big >= 1e12 && dbs.length === 1 && (dbs[0].replicas ?? 1) < 2 && !g.mentions(/shard|partition|sharding|distributed|cluster|object store|s3|blob/)
        ? [
            {
              nodeIds: [dbs[0].id],
              statement: `Estimate reaches ${Math.round(big / 1e12)} TB but one database node holds it all`,
              probe: "Your own estimate says this grows past a terabyte. Does that fit on one machine? How do you split it?",
            },
          ]
        : [];
    },
  },
  {
    id: "consistency_unstated",
    severity: "significant",
    phase: "scale",
    run: (g) =>
      g.ofType(...DATABASES, "cache").some((n) => redundant(g, n)) && !g.mentions(/consisten|eventual|strong(ly)?\b|quorum|linearizab|read[- ]your[- ]writes|stale/)
        ? [
            {
              nodeIds: g.ofType(...DATABASES).filter((n) => redundant(g, n)).map((n) => n.id),
              statement: "Replicated data with no consistency choice stated",
              probe: "You replicate this data. If I write and immediately read from another replica, what do I see? Which guarantee did you choose?",
            },
          ]
        : [],
  },
  {
    id: "spof",
    severity: "blocker",
    phase: "failures",
    run: (g) => {
      const clients = g.ofType("client");
      const isData = (n: DesignNode) => DATA_STORES.has(n.type);
      if (!g.reaches(clients, isData)) return [];
      return g.nodes
        .filter((n) => n.type !== "client" && !redundant(g, n) && !g.reaches(clients, isData, n.id))
        .map((n) => ({
          nodeIds: [n.id],
          statement: `${name(n)} is a single point of failure: every client-to-data path goes through it`,
          probe: `Suppose ${name(n)} dies right now. Walk me through what users see and how you recover.`,
        }));
    },
  },
  {
    id: "no_monitoring",
    severity: "observation",
    phase: "failures",
    run: (g) =>
      g.ofType("metrics_monitoring").length > 0 || g.mentions(/monitor|metric|alert|observab|logging|dashboard|tracing|health[- ]?check/)
        ? []
        : [
            {
              nodeIds: [],
              statement: "No monitoring or alerting mentioned",
              probe: "How would you know this system is unhealthy before your users tell you?",
            },
          ],
  },
  /* ---- second batch: written reasoning, async safety, media, external dependencies ---- */
  rule("no_requirements_written", "significant", "clarify", true, (g) =>
    g.design.sections.requirements.trim().length < 15
      ? one("No requirements or clarifying answers were written down", "What did you ask me before designing, and what did you decide is in and out of scope?")
      : []),
  rule("no_api_defined", "minor", "design", false, (g) =>
    g.design.sections.api.trim().length < 10 && !g.mentions(/\b(get|post|put|delete)\s+\/|endpoint|\/v1\//)
      ? one("No API was sketched", "What are the two or three calls a client makes? Show me the request and response for the main one.")
      : []),
  rule("no_data_model", "minor", "design", false, (g) =>
    g.design.sections.dataModel.trim().length < 10 && !g.mentions(/schema|table|primary key|column|partition key|index on/)
      ? one("No data model was written", "What does one record look like, and what is the primary access pattern against it?")
      : []),
  rule("client_to_db_direct", "significant", "design", false, (g) =>
    g.ofType("client").flatMap((c) => g.out.get(c.id)!.map((o) => g.byId.get(o.to)!)).filter((n) => DATABASES.has(n.type)).map((n) => ({
      nodeIds: [n.id],
      statement: `Client talks straight to ${name(n)}`,
      probe: `Your client connects directly to ${name(n)}. Where do authentication, validation and rate limits happen?`,
    }))),
  rule("no_auth_mentioned", "minor", "design", false, (g) =>
    g.ofType("client").some((c) => g.out.get(c.id)!.some((o) => ENTRY_TARGETS.has(g.byId.get(o.to)!.type) || DATABASES.has(g.byId.get(o.to)!.type))) && !g.mentions(/auth|token|oauth|jwt|api[- ]?key|session|login|sso|permission/)
      ? one("Public entry point with no authentication story", "Who is allowed to call this, and how does the service know who is calling?")
      : []),
  rule("no_id_strategy", "minor", "design", false, (g, ctx) =>
    /\b(short(en|ener)?|unique ids?|identifiers?)\b/i.test(ctx.problemText ?? "") && g.ofType("id_generator").length === 0 && !g.mentions(/snowflake|uuid|ulid|hash|base62|counter|sequence|auto[- ]?increment|id generat/)
      ? one("No way of generating unique ids was described", "How do you generate the ids, and what stops two servers from producing the same one?")
      : []),
  rule("fanout_unstated", "significant", "design", false, (g, ctx) =>
    /\b(feed|timeline|followers?|subscribers?|broadcast|news)\b/i.test(ctx.problemText ?? "") && !g.mentions(/fan[- ]?out|push model|pull model|on write|on read|precompute|materiali[sz]/)
      ? one("A feed or broadcast with no fan-out strategy", "When one user posts and a million follow them, do you do the work on write or on read? What does that cost you?")
      : []),
  rule("search_without_index", "minor", "design", false, (g, ctx) =>
    /\bsearch|autocomplete|typeahead\b/i.test(ctx.problemText ?? "") && g.ofType("search_index").length === 0 && !g.mentions(/inverted index|elasticsearch|lucene|trie|full[- ]text/)
      ? one("Search is required but nothing indexes the data", "How does a query find matching records without scanning everything?")
      : []),
  rule("media_without_blob_store", "significant", "design", false, (g, ctx) =>
    /\b(video|photo|image|media|file|upload|attachment)s?\b/i.test(ctx.problemText ?? "") && g.ofType("object_store").length === 0 && !g.mentions(/s3|blob|object (store|storage)|gcs/)
      ? one("Large files with no object store", "Where do the actual bytes live? Why not in the database?")
      : []),
  rule("cdn_without_origin", "minor", "design", false, (g) =>
    g.ofType("cdn").filter((n) => g.out.get(n.id)!.length === 0).map((n) => ({
      nodeIds: [n.id],
      statement: `${name(n)} has no origin to fetch from`,
      probe: `On a miss, where does ${name(n)} get the content, and what is the cache lifetime?`,
    }))),
  rule("cache_is_only_store", "significant", "design", false, (g) =>
    g.ofType("cache").length > 0 && g.ofType(...DATA_STORES).length === 0
      ? one("The cache is the only place data lives", "Your cache holds the data and nothing else does. What happens on eviction or a restart?", g.ofType("cache").map((n) => n.id))
      : []),
  rule("no_tradeoffs_stated", "significant", "scale", false, (g) =>
    g.design.sections.tradeoffs.trim().length < 15 && !g.mentions(/trade[- ]?off|gave up|give up|downside|at the cost|instead of|rather than/)
      ? one("No trade-off was named anywhere", "Pick one choice you made. What did you give up to get it?")
      : []),
  rule("hot_key_unaddressed", "minor", "scale", false, (g) =>
    g.ofType(...DATABASES).filter((n) => /(shard|partition)\w*\s*(by|on|key)/i.test(`${n.label} ${n.notes ?? ""}`)).length > 0 && !g.mentions(/hot (key|shard|partition)|hotspot|skew|celebrit|viral|popular|salting|virtual node|uneven/)
      ? one("A shard key was chosen but skew was not discussed", "What if one key gets a hundred times the traffic of the rest?", g.ofType(...DATABASES).map((n) => n.id))
      : []),
  rule("websocket_single_node", "minor", "scale", false, (g) =>
    g.ofType("websocket_gateway").filter((n) => !redundant(g, n)).map((n) => ({
      nodeIds: [n.id],
      statement: `${name(n)} is a single node holding connections`,
      probe: `How many connections fit on ${name(n)}, and how does a message reach a user connected to a different node?`,
    }))),
  rule("unbounded_growth", "minor", "scale", false, (g) =>
    yearlyBytes(g.estimationText) >= 1e12 && !g.mentions(/retention|archiv|cold storage|expire|ttl|delete after|tiering|compaction/)
      ? one("Your estimate grows past a terabyte with no retention plan", "Does all of this data need to stay hot forever? What do you do with the old data?")
      : []),
  rule("queue_no_retry_story", "minor", "failures", false, (g) =>
    g.ofType(...QUEUES).length > 0 && !g.mentions(/retry|retries|dead[- ]letter|dlq|redeliver|poison|backoff/)
      ? one("Asynchronous work with no retry or dead-letter plan", "A consumer fails on one message. Does it retry, how many times, and where does it end up if it never succeeds?", g.ofType(...QUEUES).map((n) => n.id))
      : []),
  rule("no_idempotency", "significant", "failures", false, (g) =>
    (g.ofType(...QUEUES).length > 0 || g.design.edges.some((e) => e.async)) && !g.mentions(/idempoten|dedup|exactly[- ]once|at[- ]least[- ]once|at[- ]most[- ]once|unique request id|twice|duplicate|harmless|same result|safe to (retry|replay)|replay/)
      ? one("Retries or async delivery with no idempotency story", "A message is delivered twice. What stops the work being done twice?")
      : []),
  rule("external_no_fallback", "significant", "failures", false, (g) =>
    g.ofType("external_service").length > 0 && !g.mentions(/time[- ]?out|fallback|fall back|circuit[- ]?breaker|degrad|bulkhead|fail open/)
      ? g.ofType("external_service").map((n) => ({ nodeIds: [n.id], statement: `${name(n)} is a dependency with no timeout or fallback`, probe: `${name(n)} becomes slow instead of down. What happens to your requests?` }))
      : []),
  rule("lb_no_health_checks", "minor", "failures", false, (g) =>
    g.ofType("load_balancer", "api_gateway").length > 0 && !g.mentions(/health[- ]?check|heartbeat|liveness|readiness|probe/)
      ? one("A load balancer with no mention of health checks", "How does the load balancer learn that one instance has died, and how fast?")
      : []),
  rule("no_backup_plan", "observation", "failures", false, (g) =>
    g.ofType(...DATABASES).length > 0 && !g.mentions(/backup|snapshot|restore|point[- ]in[- ]time|pitr|disaster|dr\b|multi[- ]region|cross[- ]region/)
      ? one("No backup or disaster-recovery plan", "If the whole region went away, what do you restore from, and how much data do you lose?")
      : []),
  /* ---- AI systems: each needs an AI part on the canvas, so classic designs are never affected ---- */
  rule("llm_no_guardrail", "significant", "design", false, (g) =>
    g.ofType("llm").length > 0 && g.ofType("client").length > 0 && g.ofType("guardrails").length === 0 && !g.mentions(/guardrail|prompt[- ]injection|moderation|content filter|saniti[sz]|input validation/)
      ? one("User text reaches the model with no guardrail", "A user types instructions meant to make the model misbehave. What checks the message going in and the reply coming out?", g.ofType("llm").map((n) => n.id))
      : []),
  rule("llm_no_fallback", "significant", "failures", false, (g) =>
    g.ofType("llm").length === 1 && !g.mentions(/fall[- ]?back|fall back|time[- ]?out|circuit[- ]?breaker|secondary|(second|another|backup) (model|provider)|degrad/)
      ? one("One model with no fallback", "The model provider is down or very slow. What do your users see?", g.ofType("llm").map((n) => n.id))
      : []),
  rule("llm_no_evaluation", "significant", "scale", false, (g) =>
    g.ofType("llm").length > 0 && !g.mentions(/\bevals?\b|evaluat|golden|test (set|cases|questions|conversations)|labell?ed|known (questions|answers|results)|regression|human review|ground truth|a\/b test/)
      ? one("No way of measuring answer quality", "You change the prompt or the model. How do you know the answers did not get worse?", g.ofType("llm").map((n) => n.id))
      : []),
  rule("llm_no_cost_control", "minor", "scale", false, (g) =>
    g.ofType("llm").length > 0 && !g.mentions(/\bcosts?\b|budget|cheap|small(er)? model|semantic cache|prompt cach|cache (repeated |common )?(answers|responses)|max[_ -]?tokens|token limit|spend/)
      ? one("Model cost was never considered", "What does one request cost in tokens, and what would you do to halve the monthly bill?", g.ofType("llm").map((n) => n.id))
      : []),
  rule("vectors_no_embedder", "minor", "design", false, (g) =>
    g.ofType("vector_db").length > 0 && g.ofType("embedding_model").length === 0 && !g.mentions(/embed/)
      ? one("A vector database with nothing that makes vectors", "How does text get into your vector database, and how is a question turned into something you can search with?", g.ofType("vector_db").map((n) => n.id))
      : []),
  rule("retrieval_no_access_control", "significant", "design", false, (g, ctx) =>
    g.ofType("vector_db").length > 0 && /permission|(allowed|permitted) to (read|see)/i.test(ctx.problemText ?? "") && !g.mentions(/permission|access control|\bacl|filter|tenant|\broles?\b|groups?\b|row[- ]level/)
      ? one("Retrieval ignores who is asking", "Two people ask the same question but may read different pages. What stops one seeing the other's content?", g.ofType("vector_db").map((n) => n.id))
      : []),
  rule("agent_action_unchecked", "significant", "design", false, (g, ctx) =>
    g.ofType("llm").length > 0 && /refund|takes? actions?|places? orders?|sends? payments?/i.test(ctx.problemText ?? "") && !g.mentions(/approv|confirm|human|allow[- ]?list|refund limit|limit(ed)? (on|to)|(over|above|under|up to) \$?\d|max(imum)? (amount|refund)/)
      ? one("The model can act with no limit or approval", "The model decides to take an action that costs money. What limits it, and who can stop it?", g.ofType("llm").map((n) => n.id))
      : []),
];

export const RULE_IDS = RULES.map((r) => r.id);

/* ---------- evaluation ---------- */

export interface RuleOptions {
  /** The phase the round is in. Rules gated to a later phase do not run. */
  phase: Phase;
  problemText?: string;
}

/**
 * Run every rule the phase allows. A rule gated to phase P runs when the round is at P or later;
 * a rule marked `afterPhase` runs only once P has been left. Findings come back unsorted.
 */
export function evaluateRules(design: Design, opts: RuleOptions): DesignFinding[] {
  const g = new Graph(design);
  const at = phaseIndex(opts.phase);
  const out: DesignFinding[] = [];
  for (const r of RULES) {
    const need = phaseIndex(r.phase) + (r.afterPhase ? 1 : 0);
    if (at < need) continue;
    let hits: ReturnType<Rule["run"]>;
    try {
      hits = r.run(g, { design, problemText: opts.problemText });
    } catch {
      continue; // a rule that errors must not stop the others (spec section 10)
    }
    for (const h of hits) out.push({ ruleId: r.id, severity: r.severity, phaseRequired: r.phase, ...h });
  }
  return out;
}

export interface ProbePlan {
  /** What to ask, best first: at most one finding per component. */
  probes: DesignFinding[];
  /** Findings that lost to a more severe one on the same component (EC-8.11). They go in the report. */
  secondary: DesignFinding[];
  /** True when the diagram was big enough that only the top findings were kept (EC-8.2). */
  truncated: boolean;
}

export const LARGE_DESIGN_NODES = 60;

/**
 * Pick what to ask. One finding per component, highest severity first (EC-8.11). For very large
 * diagrams only the three most severe are probed (EC-8.2).
 */
export function planProbes(findings: DesignFinding[], nodeCount: number, max = 5): ProbePlan {
  const sorted = [...findings].sort((a, b) => SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity] || phaseIndex(a.phaseRequired) - phaseIndex(b.phaseRequired));
  const taken = new Set<string>();
  const probes: DesignFinding[] = [];
  const secondary: DesignFinding[] = [];
  for (const f of sorted) {
    if (f.nodeIds.length > 0 && f.nodeIds.every((id) => taken.has(id))) {
      secondary.push(f);
      continue;
    }
    f.nodeIds.forEach((id) => taken.add(id));
    probes.push(f);
  }
  const cap = nodeCount >= LARGE_DESIGN_NODES ? Math.min(3, max) : max;
  return { probes: probes.slice(0, cap), secondary: [...secondary, ...probes.slice(cap)], truncated: probes.length > cap };
}

/** Components the failure phase should ask about: the two most exposed (spec 6.3). */
export function failureTargets(design: Design, count = 2): DesignNode[] {
  const g = new Graph(design);
  const score = (n: DesignNode) => {
    const spof = evaluateRules(design, { phase: "failures" }).some((f) => f.ruleId === "spof" && f.nodeIds.includes(n.id)) ? 100 : 0;
    const store = DATA_STORES.has(n.type) ? 10 : 0;
    return spof + store + g.inc.get(n.id)!.length + g.out.get(n.id)!.length;
  };
  return g.nodes
    .filter((n) => n.type !== "client")
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

/** Free-form `Client -> LB -> Service` outlines are out of scope here; the rules only need a Design. */
export function problemTextOf(p: { title: string; tags: string[]; statement: { prompt: string; functionalRequirements: string[] } }): string {
  return [p.title, p.tags.join(" "), p.statement.prompt, ...p.statement.functionalRequirements].join(" ");
}

/* ---------- proactive vs prompted (spec EC-8.12) ---------- */

/** Stable identity of a finding across saves: the rule plus the components it is about. */
export const findingKey = (f: Pick<DesignFinding, "ruleId" | "nodeIds">) => `${f.ruleId}:${[...f.nodeIds].sort().join(",")}`;

/** What the server logs as the student edits: a finding appears, a finding goes away, the interviewer asks one. */
export interface FindingStateEntry {
  kind: "opened" | "closed";
  key: string;
  ruleId: string;
  statement: string;
  phaseRequired: Phase;
  /** The round's phase when this happened. */
  phaseAt: Phase;
  ts: number;
}
export type FindingLogEntry = FindingStateEntry | { kind: "probed"; ruleId: string; ts: number };

export type AddressedStatus =
  /** Fixed before the round reached the phase that would have asked about it. Scored higher. */
  | "proactive"
  /** Fixed after the interviewer asked. */
  | "prompted"
  /** Fixed at or after its phase without being asked. */
  | "self-corrected"
  /** Still a gap. */
  | "open";

export interface AddressedFinding {
  key: string;
  ruleId: string;
  statement: string;
  status: AddressedStatus;
}

/**
 * Turn the log into one status per finding. A finding the student fixed before its phase began is
 * `proactive`; one fixed after a probe about it is `prompted`. Findings that never appeared are not listed.
 */
export function classifyAddressed(log: FindingLogEntry[]): AddressedFinding[] {
  const byKey = new Map<string, { opened?: FindingStateEntry; closed?: FindingStateEntry }>();
  for (const e of [...log].sort((a, b) => a.ts - b.ts)) {
    if (e.kind === "probed") continue;
    const cur = byKey.get(e.key) ?? {};
    if (e.kind === "opened") byKey.set(e.key, { opened: e });
    else if (cur.opened) byKey.set(e.key, { opened: cur.opened, closed: e });
  }
  const out: AddressedFinding[] = [];
  for (const [key, { opened, closed }] of byKey) {
    if (!opened) continue;
    let status: AddressedStatus = "open";
    if (closed) {
      const asked = log.some((e) => e.kind === "probed" && e.ruleId === opened.ruleId && e.ts >= opened.ts && e.ts <= closed.ts);
      status = asked ? "prompted" : phaseIndex(closed.phaseAt) < phaseIndex(opened.phaseRequired) ? "proactive" : "self-corrected";
    }
    out.push({ key, ruleId: opened.ruleId, statement: opened.statement, status });
  }
  return out;
}

/** Added requirements for a student who finishes early (spec EC-8.8). Generic on purpose: no problem-specific answers leak. */
export const ESCALATIONS = [
  "New requirement: the product team now wants daily active counts by region, without slowing the main request path. What changes?",
  "New requirement: the service must now work across two regions, with users routed to the nearest one. What changes?",
  "New requirement: compliance wants an immutable audit trail of every change, kept for seven years. What changes?",
] as const;
export const escalationFor = (problemId: string) => ESCALATIONS[[...problemId].reduce((a, c) => a + c.charCodeAt(0), 0) % ESCALATIONS.length];

/** Round timings, in ms (spec 6.3 and EC-8.8). */
export const ESTIMATE_NUDGE_MS = 90_000;
export const EARLY_FINISH_MS = 8 * 60_000;

import { describe, expect, it } from "vitest";
import { RULE_IDS, emptyDesign, evaluateRules, type Design } from "../src/index";

interface N { id: string; type: string; label?: string; replicas?: number }
function d(nodes: N[], edges: Array<[string, string, boolean?]> = [], sections: Partial<Design["sections"]> = {}): Design {
  const x = emptyDesign();
  x.nodes = nodes.map((n) => ({ id: n.id, type: n.type, label: n.label ?? n.id, replicas: n.replicas }));
  x.edges = edges.map(([from, to, async], i) => ({ id: `e${i}`, from, to, async }));
  x.sections = { ...x.sections, ...sections };
  return x;
}
const C = { id: "c", type: "client" };
const GW = { id: "g", type: "api_gateway", label: "gw" };
const SVC = { id: "s", type: "app_service", label: "svc" };
const DB = (extra: Partial<N> = {}) => ({ id: "db", type: "sql_db", label: "pg", ...extra });
const LLM = { id: "m", type: "llm", label: "hosted model" };
const VDB = { id: "v", type: "vector_db", label: "vectors" };
const fires = (x: Design, id: string, text = "") => evaluateRules(x, { phase: "failures", problemText: text }).some((f) => f.ruleId === id);

/** One design that must fire the rule and one that must not. A rule with no positive case here cannot ship. */
const CASES: Record<string, { yes: [Design, string?]; no: [Design, string?] }> = {
  no_capacity_estimate: { yes: [d([C]), ""], no: [d([C], [], { estimation: "10M users x 2 req/day = 230 QPS peak" })] },
  arithmetic_wrong: { yes: [d([], [], { estimation: "10M x 500 bytes = 50 GB" })], no: [d([], [], { estimation: "10M x 500 bytes = 5 GB" })] },
  no_read_write_ratio: { yes: [d([C])], no: [d([C], [], { notes: "100:1 read to write" })] },
  unlabelled_components: { yes: [d([{ id: "a", type: "app_service", label: "box1" }])], no: [d([{ id: "a", type: "app_service", label: "Auth service" }])] },
  disconnected_component: { yes: [d([C, SVC, { id: "z", type: "worker", label: "lonely" }], [["c", "s"]])], no: [d([C, SVC], [["c", "s"]])] },
  cache_no_invalidation: { yes: [d([SVC, { id: "k", type: "cache", label: "redis" }], [["s", "k"]])], no: [d([SVC, { id: "k", type: "cache", label: "redis" }], [["s", "k"]], { notes: "TTL 60s" })] },
  nosql_tradeoff: { yes: [d([{ id: "n", type: "nosql_db", label: "mongo" }])], no: [d([{ id: "n", type: "nosql_db", label: "mongo" }], [], { tradeoffs: "gave up joins" })] },
  sync_chain_depth: { yes: [d([C, GW, SVC, { id: "b", type: "app_service", label: "b" }, { id: "x", type: "app_service", label: "x" }, DB()], [["c", "g"], ["g", "s"], ["s", "b"], ["b", "x"], ["x", "db"]])], no: [d([C, SVC, DB()], [["c", "s"], ["s", "db"]])] },
  no_cdn_for_static: { yes: [d([C, SVC], [["c", "s"]]), "photo sharing"], no: [d([C, SVC], [["c", "s"]]), "rate limiter"] },
  no_load_balancer: { yes: [d([C, { ...SVC, replicas: 3 }], [["c", "s"]])], no: [d([C, { id: "l", type: "load_balancer" }, { ...SVC, replicas: 3 }], [["c", "l"], ["l", "s"]])] },
  db_no_replica: { yes: [d([C, DB()], [["c", "db"]])], no: [d([C, DB({ replicas: 2 })], [["c", "db"]])] },
  unbounded_queue: { yes: [d([SVC, { id: "q", type: "message_queue" }, { id: "w", type: "worker" }], [["s", "q", true], ["q", "w"]])], no: [d([SVC, { id: "q", type: "message_queue" }, { id: "w", type: "worker", replicas: 4 }], [["s", "q", true], ["q", "w"]])] },
  no_rate_limit: { yes: [d([C, GW], [["c", "g"]])], no: [d([C, GW, { id: "r", type: "rate_limiter" }], [["c", "g"]])] },
  no_partition_key: { yes: [d([DB({ label: "pg sharded" })])], no: [d([DB({ label: "pg sharded by user_id" })])] },
  single_store_large_data: { yes: [d([C, DB()], [["c", "db"]], { estimation: "total 3 TB" })], no: [d([C, DB()], [["c", "db"]], { estimation: "total 3 GB" })] },
  consistency_unstated: { yes: [d([SVC, DB(), { id: "d2", type: "sql_db" }], [["s", "db"], ["s", "d2"]])], no: [d([SVC, DB(), { id: "d2", type: "sql_db" }], [["s", "db"], ["s", "d2"]], { notes: "eventual consistency" })] },
  spof: { yes: [d([C, { id: "l", type: "load_balancer" }, DB({ replicas: 2 })], [["c", "l"], ["l", "db"]])], no: [d([C, { id: "l", type: "load_balancer", replicas: 2 }, DB({ replicas: 2 })], [["c", "l"], ["l", "db"]])] },
  no_monitoring: { yes: [d([SVC])], no: [d([SVC, { id: "m", type: "metrics_monitoring" }])] },
  no_requirements_written: { yes: [d([C])], no: [d([C], [], { requirements: "Create and resolve short links; 100M/day" })] },
  no_api_defined: { yes: [d([C])], no: [d([C], [], { api: "POST /v1/links {url} -> {code}" })] },
  no_data_model: { yes: [d([C])], no: [d([C], [], { dataModel: "links(code PK, url, created_at)" })] },
  client_to_db_direct: { yes: [d([C, DB()], [["c", "db"]])], no: [d([C, SVC, DB()], [["c", "s"], ["s", "db"]])] },
  no_auth_mentioned: { yes: [d([C, GW], [["c", "g"]])], no: [d([C, GW], [["c", "g"]], { notes: "JWT bearer tokens" })] },
  no_id_strategy: { yes: [d([C]), "Design a URL shortener"], no: [d([C, { id: "i", type: "id_generator" }]), "Design a URL shortener"] },
  fanout_unstated: { yes: [d([C]), "news feed with followers"], no: [d([C], [], { notes: "fan-out on write" }), "news feed with followers"] },
  search_without_index: { yes: [d([C]), "search over documents"], no: [d([C, { id: "x", type: "search_index" }]), "search over documents"] },
  media_without_blob_store: { yes: [d([C]), "video upload"], no: [d([C, { id: "o", type: "object_store" }]), "video upload"] },
  cdn_without_origin: { yes: [d([C, { id: "n", type: "cdn" }], [["c", "n"]])], no: [d([C, { id: "n", type: "cdn" }, { id: "o", type: "object_store" }], [["c", "n"], ["n", "o"]])] },
  cache_is_only_store: { yes: [d([SVC, { id: "k", type: "cache" }], [["s", "k"]])], no: [d([SVC, { id: "k", type: "cache" }, DB()], [["s", "k"], ["s", "db"]])] },
  no_tradeoffs_stated: { yes: [d([C])], no: [d([C], [], { tradeoffs: "chose Redis instead of Memcached for persistence" })] },
  hot_key_unaddressed: { yes: [d([DB({ label: "pg sharded by user_id" })])], no: [d([DB({ label: "pg sharded by user_id" })], [], { notes: "hot keys get salted" })] },
  websocket_single_node: { yes: [d([{ id: "w", type: "websocket_gateway" }])], no: [d([{ id: "w", type: "websocket_gateway", replicas: 3 }])] },
  unbounded_growth: { yes: [d([DB({ replicas: 2 })], [], { estimation: "10 TB in 5 years" })], no: [d([DB({ replicas: 2 })], [], { estimation: "10 TB in 5 years", notes: "archive after 90 days" })] },
  queue_no_retry_story: { yes: [d([SVC, { id: "q", type: "message_queue" }], [["s", "q", true]])], no: [d([SVC, { id: "q", type: "message_queue" }], [["s", "q", true]], { notes: "retry with backoff, then DLQ" })] },
  no_idempotency: { yes: [d([SVC, { id: "q", type: "message_queue" }], [["s", "q", true]])], no: [d([SVC, { id: "q", type: "message_queue" }], [["s", "q", true]], { notes: "consumers are idempotent" })] },
  external_no_fallback: { yes: [d([SVC, { id: "x", type: "external_service", label: "payments" }], [["s", "x"]])], no: [d([SVC, { id: "x", type: "external_service", label: "payments" }], [["s", "x"]], { notes: "3s timeout then fallback" })] },
  lb_no_health_checks: { yes: [d([{ id: "l", type: "load_balancer" }])], no: [d([{ id: "l", type: "load_balancer" }], [], { notes: "health checks every 5s" })] },
  llm_no_guardrail: { yes: [d([C, SVC, LLM], [["c", "s"], ["s", "m"]])], no: [d([C, SVC, LLM, { id: "gr", type: "guardrails" }], [["c", "s"], ["s", "m"]])] },
  llm_no_fallback: { yes: [d([SVC, LLM], [["s", "m"]])], no: [d([SVC, LLM], [["s", "m"]], { notes: "3s timeout, then fall back to a second model" })] },
  llm_no_evaluation: { yes: [d([SVC, LLM], [["s", "m"]])], no: [d([SVC, LLM], [["s", "m"]], { notes: "200 saved questions are evaluated before each release" })] },
  llm_no_cost_control: { yes: [d([SVC, LLM], [["s", "m"]])], no: [d([SVC, LLM], [["s", "m"]], { notes: "cache repeated answers and use a cheaper model for easy turns" })] },
  vectors_no_embedder: { yes: [d([SVC, VDB], [["s", "v"]])], no: [d([SVC, VDB, { id: "em", type: "embedding_model" }], [["s", "v"]])] },
  retrieval_no_access_control: { yes: [d([SVC, VDB], [["s", "v"]]), "only pages they are allowed to read"], no: [d([SVC, VDB], [["s", "v"]], { notes: "search is filtered by the user's groups" }), "only pages they are allowed to read"] },
  agent_action_unchecked: { yes: [d([SVC, LLM], [["s", "m"]]), "the agent gives refunds"], no: [d([SVC, LLM], [["s", "m"]], { notes: "refunds over 20 dollars need human approval" }), "the agent gives refunds"] },
  no_backup_plan: { yes: [d([DB()])], no: [d([DB()], [], { notes: "nightly snapshot to another region" })] },
};

describe("rule catalogue: every rule has a case that fires and one that does not", () => {
  it("covers every rule", () => {
    expect(Object.keys(CASES).sort()).toEqual([...RULE_IDS].sort());
    expect(RULE_IDS.length).toBeGreaterThanOrEqual(35);
  });
  for (const [id, c] of Object.entries(CASES)) {
    it(`${id}: fires on the bad design`, () => expect(fires(c.yes[0], id, c.yes[1]), id).toBe(true));
    it(`${id}: stays quiet on the good design`, () => expect(fires(c.no[0], id, c.no[1]), id).toBe(false));
  }
});

import { describe, expect, it } from "vitest";
import {
  PHASES,
  RULE_IDS,
  emptyDesign,
  evaluateRules,
  failureTargets,
  phaseIndex,
  planProbes,
  type Design,
  type Phase,
} from "../src/index";

interface N {
  id: string;
  type: string;
  label?: string;
  replicas?: number;
}
function design(nodes: N[], edges: Array<[string, string, boolean?]>, sections: Partial<Design["sections"]> = {}): Design {
  const d = emptyDesign();
  d.nodes = nodes.map((n) => ({ id: n.id, type: n.type, label: n.label ?? n.id, replicas: n.replicas }));
  d.edges = edges.map(([from, to, async], i) => ({ id: `e${i}`, from, to, async }));
  d.sections = { ...d.sections, ...sections };
  return d;
}
const ids = (d: Design, phase: Phase, problemText?: string) => evaluateRules(d, { phase, problemText }).map((f) => f.ruleId);

/** A deliberately poor design: every phase-gated rule has something to say. */
const BAD = design(
  [
    { id: "c", type: "client" },
    { id: "a", type: "app_service", label: "Service", replicas: 3 },
    { id: "db", type: "sql_db", label: "Postgres sharded" },
    { id: "ca", type: "cache", label: "Redis" },
    { id: "q", type: "message_queue", label: "Kafka" },
    { id: "w", type: "worker", label: "Worker" },
    { id: "nq", type: "nosql_db", label: "Mongo" },
    { id: "x", type: "app_service", label: "box1" },
  ],
  [
    ["c", "a"],
    ["a", "db"],
    ["a", "ca"],
    ["a", "q", true],
    ["q", "w"],
    ["a", "nq"],
  ],
  { estimation: "10M x 500 bytes = 50 GB per day, 2 TB overall" },
);

describe("phase gating (AC-8.2)", () => {
  it("no rule fires before its phase, at any phase, on a design that violates everything", () => {
    for (const phase of PHASES) {
      for (const f of evaluateRules(BAD, { phase, problemText: "photo and video sharing" })) {
        expect(phaseIndex(f.phaseRequired), `${f.ruleId} fired during ${phase}`).toBeLessThanOrEqual(phaseIndex(phase));
      }
    }
  });

  it("an empty board at the start of the round produces nothing", () => {
    expect(evaluateRules(emptyDesign(), { phase: "clarify" })).toEqual([]);
  });

  it("a client and one box at minute 3 is not judged for rate limiting or failures", () => {
    const early = design([{ id: "c", type: "client" }, { id: "s", type: "app_service" }], [["c", "s"]]);
    const got = ids(early, "estimate");
    expect(got).not.toContain("no_rate_limit");
    expect(got).not.toContain("spof");
    expect(got).not.toContain("db_no_replica");
  });

  it("the missing-estimate rule waits until the estimate phase is over", () => {
    const d = design([{ id: "c", type: "client" }], []);
    expect(ids(d, "estimate")).not.toContain("no_capacity_estimate");
    expect(ids(d, "design")).toContain("no_capacity_estimate");
  });
});

describe("rules, positive and negative", () => {
  const twoDb = (extra: Partial<Design["sections"]> = {}) =>
    design([{ id: "c", type: "client" }, { id: "l", type: "load_balancer" }, { id: "a", type: "app_service", replicas: 2 }, { id: "d1", type: "sql_db" }, { id: "d2", type: "sql_db" }], [["c", "l"], ["l", "a"], ["a", "d1"], ["a", "d2"]], extra);

  it("db_no_replica: single database flagged, replicated one not", () => {
    const single = design([{ id: "c", type: "client" }, { id: "d", type: "sql_db" }], [["c", "d"]]);
    expect(ids(single, "scale")).toContain("db_no_replica");
    expect(ids(twoDb(), "scale")).not.toContain("db_no_replica");
    expect(ids(design([{ id: "d", type: "sql_db", replicas: 3 }], []), "scale")).not.toContain("db_no_replica");
  });

  it("cache_no_invalidation: silent until the student mentions it", () => {
    const base = design([{ id: "c", type: "client" }, { id: "s", type: "app_service" }, { id: "k", type: "cache" }], [["c", "s"], ["s", "k"]]);
    expect(ids(base, "design")).toContain("cache_no_invalidation");
    expect(ids({ ...base, sections: { ...base.sections, tradeoffs: "Cache entries expire with a 60s TTL" } }, "design")).not.toContain("cache_no_invalidation");
    expect(ids(design([{ id: "s", type: "app_service" }], []), "design")).not.toContain("cache_no_invalidation");
  });

  it("unbounded_queue: needs scaled consumers or a stated bound", () => {
    const q = (workerReplicas: number, notes = "") =>
      design([{ id: "s", type: "app_service" }, { id: "q", type: "message_queue" }, { id: "w", type: "worker", replicas: workerReplicas }], [["s", "q", true], ["q", "w"]], { notes });
    expect(ids(q(1), "scale")).toContain("unbounded_queue");
    expect(ids(q(4), "scale")).not.toContain("unbounded_queue");
    expect(ids(q(1, "workers autoscale on queue depth"), "scale")).not.toContain("unbounded_queue");
  });

  it("no_rate_limit: public entry without a limiter", () => {
    const d = design([{ id: "c", type: "client" }, { id: "g", type: "api_gateway" }], [["c", "g"]]);
    expect(ids(d, "scale")).toContain("no_rate_limit");
    expect(ids({ ...d, nodes: [...d.nodes, { id: "r", type: "rate_limiter", label: "limiter" }] }, "scale")).not.toContain("no_rate_limit");
    expect(ids({ ...d, sections: { ...d.sections, notes: "token bucket per API key" } }, "scale")).not.toContain("no_rate_limit");
  });

  it("spof: a lone gateway on the only path is a blocker; redundancy clears it", () => {
    const chain = (lbReplicas?: number) =>
      design([{ id: "c", type: "client" }, { id: "l", type: "load_balancer", replicas: lbReplicas }, { id: "a", type: "app_service", replicas: 2 }, { id: "d", type: "sql_db", replicas: 2 }], [["c", "l"], ["l", "a"], ["a", "d"]]);
    const hit = evaluateRules(chain(), { phase: "failures" }).filter((f) => f.ruleId === "spof");
    expect(hit.map((f) => f.nodeIds[0])).toEqual(["l"]);
    expect(hit[0].severity).toBe("blocker");
    expect(ids(chain(2), "failures")).not.toContain("spof");
    expect(ids(design([{ id: "a", type: "app_service" }], []), "failures")).not.toContain("spof");
  });

  it("no_partition_key: 'sharded' without a key", () => {
    const withLabel = (label: string) => design([{ id: "d", type: "nosql_db", label }, { id: "d2", type: "nosql_db", label: "other" }], []);
    expect(ids(withLabel("Cassandra (sharded)"), "scale")).toContain("no_partition_key");
    expect(ids(withLabel("Cassandra (sharded by user_id)"), "scale")).not.toContain("no_partition_key");
    expect(ids(withLabel("Cassandra"), "scale")).not.toContain("no_partition_key");
  });

  it("sync_chain_depth: four synchronous hops flagged, async hop breaks the chain", () => {
    const nodes = [{ id: "c", type: "client" }, { id: "g", type: "api_gateway" }, { id: "a", type: "app_service" }, { id: "b", type: "app_service", label: "b" }, { id: "x", type: "app_service", label: "x" }, { id: "d", type: "sql_db" }];
    const edges = (asyncLast: boolean): Array<[string, string, boolean?]> => [["c", "g"], ["g", "a"], ["a", "b"], ["b", "x"], ["x", "d", asyncLast]];
    expect(ids(design(nodes, edges(false)), "design")).toContain("sync_chain_depth");
    expect(ids(design(nodes, edges(true)), "design")).not.toContain("sync_chain_depth");
  });

  it("no_cdn_for_static: only when the problem is about media", () => {
    const d = design([{ id: "c", type: "client" }, { id: "s", type: "app_service" }], [["c", "s"]]);
    expect(ids(d, "design", "Design a photo sharing service")).toContain("no_cdn_for_static");
    expect(ids(d, "design", "Design a rate limiter")).not.toContain("no_cdn_for_static");
    expect(ids({ ...d, nodes: [...d.nodes, { id: "n", type: "cdn", label: "cdn" }] }, "design", "photo sharing")).not.toContain("no_cdn_for_static");
  });

  it("consistency_unstated: replication needs a stated guarantee", () => {
    expect(ids(twoDb(), "scale")).toContain("consistency_unstated");
    expect(ids(twoDb({ tradeoffs: "Reads are eventually consistent" }), "scale")).not.toContain("consistency_unstated");
  });

  it("no_monitoring: observation, cleared by a node or a mention", () => {
    const d = design([{ id: "s", type: "app_service" }], []);
    const f = evaluateRules(d, { phase: "failures" }).find((x) => x.ruleId === "no_monitoring")!;
    expect(f.severity).toBe("observation");
    expect(ids({ ...d, nodes: [...d.nodes, { id: "m", type: "metrics_monitoring", label: "Prometheus" }] }, "failures")).not.toContain("no_monitoring");
    expect(ids({ ...d, sections: { ...d.sections, notes: "alerts on error rate" } }, "failures")).not.toContain("no_monitoring");
  });

  it("generic labels trigger 'what is box1?' (EC-8.5)", () => {
    const d = design([{ id: "a", type: "app_service", label: "box1" }, { id: "b", type: "sql_db", label: "Postgres" }], [["a", "b"]]);
    const f = evaluateRules(d, { phase: "design" }).find((x) => x.ruleId === "unlabelled_components")!;
    expect(f.nodeIds).toEqual(["a"]);
    expect(f.probe).toMatch(/box1/);
  });

  it("arithmetic errors become a gentle probe, not a penalty (EC-8.6)", () => {
    const d = design([], [], { estimation: "10M x 500 bytes = 50 GB" });
    const f = evaluateRules(d, { phase: "estimate" }).find((x) => x.ruleId === "arithmetic_wrong")!;
    expect(f.severity).toBe("minor");
    expect(f.probe).toMatch(/check that with you/i);
  });

  it("single_store_large_data uses the student's own estimate", () => {
    const d = design([{ id: "c", type: "client" }, { id: "d", type: "sql_db" }], [["c", "d"]], { estimation: "5 years of data is 2 TB" });
    expect(ids(d, "scale")).toContain("single_store_large_data");
    expect(ids({ ...d, sections: { ...d.sections, estimation: "5 years of data is 20 GB" } }, "scale")).not.toContain("single_store_large_data");
  });

  it("annotations never count as components", () => {
    const d = design([{ id: "c", type: "client" }, { id: "s", type: "app_service" }], [["c", "s"]]);
    d.nodes.push({ id: "t", type: "text", label: "box1" });
    expect(evaluateRules(d, { phase: "design" }).some((f) => f.nodeIds.includes("t"))).toBe(false);
  });

  it("text written anywhere counts as addressing a finding, including sticky notes", () => {
    const d = design([{ id: "s", type: "app_service" }, { id: "k", type: "cache" }], [["s", "k"]]);
    d.nodes.push({ id: "n", type: "note", label: "cache invalidation: delete key on write" });
    expect(ids(d, "design")).not.toContain("cache_no_invalidation");
  });
});

describe("planProbes", () => {
  it("keeps one finding per component, highest severity first (EC-8.11)", () => {
    const d = design([{ id: "c", type: "client" }, { id: "d", type: "sql_db", label: "pg" }], [["c", "d"]]);
    const findings = evaluateRules(d, { phase: "failures" });
    const onDb = findings.filter((f) => f.nodeIds.includes("d")).map((f) => f.ruleId);
    expect(onDb).toEqual(expect.arrayContaining(["spof", "db_no_replica"]));
    const plan = planProbes(findings, d.nodes.length);
    const probed = plan.probes.filter((f) => f.nodeIds.includes("d"));
    expect(probed.map((f) => f.ruleId)).toEqual(["spof"]);
    expect(plan.secondary.map((f) => f.ruleId)).toContain("db_no_replica");
  });

  it("asks only the three most severe about on a 60-node diagram (EC-8.2)", () => {
    const nodes: N[] = Array.from({ length: 60 }, (_, i) => ({ id: `n${i}`, type: "app_service", label: `box${i}` }));
    const findings = evaluateRules(design(nodes, []), { phase: "failures" });
    expect(findings.length).toBeGreaterThan(3);
    const plan = planProbes(findings, 60);
    expect(plan.probes).toHaveLength(3);
    expect(plan.truncated).toBe(true);
    expect(plan.probes.length + plan.secondary.length).toBe(findings.length);
  });

  it("runs 60 nodes well inside the 40 ms budget", () => {
    const nodes: N[] = Array.from({ length: 60 }, (_, i) => ({ id: `n${i}`, type: i === 0 ? "client" : i % 7 === 0 ? "sql_db" : "app_service", label: `svc${i}` }));
    const edges: Array<[string, string]> = nodes.slice(1).map((n, i) => [nodes[i].id, n.id]);
    const d = design(nodes, edges);
    const t0 = performance.now();
    evaluateRules(d, { phase: "failures" });
    expect(performance.now() - t0).toBeLessThan(40);
  });
});

describe("failureTargets", () => {
  it("prefers the single point of failure, then data stores", () => {
    const d = design([{ id: "c", type: "client" }, { id: "l", type: "load_balancer" }, { id: "a", type: "app_service", replicas: 2 }, { id: "d", type: "sql_db", replicas: 2 }], [["c", "l"], ["l", "a"], ["a", "d"]]);
    expect(failureTargets(d, 2).map((n) => n.id)).toEqual(["l", "d"]);
  });
});

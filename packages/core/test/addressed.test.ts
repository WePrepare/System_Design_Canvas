import { describe, expect, it } from "vitest";
import { classifyAddressed, escalationFor, ESCALATIONS, findingKey, type FindingLogEntry } from "../src/index";

const entry = (kind: "opened" | "closed", ts: number, phaseAt: any, phaseRequired: any = "design", ruleId = "cache_no_invalidation", key = "cache_no_invalidation:k"): FindingLogEntry => ({
  kind, key, ruleId, statement: "Redis has no invalidation story", phaseRequired, phaseAt, ts,
});

describe("classifyAddressed (EC-8.12)", () => {
  it("fixed before its phase began is proactive", () => {
    const r = classifyAddressed([entry("opened", 1, "clarify"), entry("closed", 2, "clarify")]);
    expect(r.map((x) => x.status)).toEqual(["proactive"]);
  });

  it("fixed after the interviewer asked is prompted, even if it was fixed early in the phase", () => {
    const r = classifyAddressed([entry("opened", 1, "design"), { kind: "probed", ruleId: "cache_no_invalidation", ts: 2 }, entry("closed", 3, "design")]);
    expect(r[0].status).toBe("prompted");
  });

  it("fixed at its phase without being asked is self-corrected", () => {
    expect(classifyAddressed([entry("opened", 1, "design"), entry("closed", 2, "design")])[0].status).toBe("self-corrected");
  });

  it("never fixed is open; never opened is not listed", () => {
    expect(classifyAddressed([entry("opened", 1, "design")])[0].status).toBe("open");
    expect(classifyAddressed([])).toEqual([]);
    expect(classifyAddressed([{ kind: "probed", ruleId: "x", ts: 1 }])).toEqual([]);
  });

  it("a finding that reopens after being fixed is judged on its latest cycle", () => {
    const r = classifyAddressed([entry("opened", 1, "clarify"), entry("closed", 2, "clarify"), entry("opened", 3, "design")]);
    expect(r[0].status).toBe("open");
  });

  it("a probe about a different rule does not make a fix 'prompted'", () => {
    const r = classifyAddressed([entry("opened", 1, "clarify"), { kind: "probed", ruleId: "spof", ts: 2 }, entry("closed", 3, "clarify")]);
    expect(r[0].status).toBe("proactive");
  });

  it("keys ignore node order", () => {
    expect(findingKey({ ruleId: "r", nodeIds: ["b", "a"] })).toBe(findingKey({ ruleId: "r", nodeIds: ["a", "b"] }));
  });
});

describe("escalation", () => {
  it("is stable per problem and never problem-specific", () => {
    expect(escalationFor("url-shortener")).toBe(escalationFor("url-shortener"));
    expect(ESCALATIONS).toContain(escalationFor("anything"));
  });
});

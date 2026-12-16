import { describe, expect, it } from "vitest";
import { CASES } from "../eval/designs";
import { runEval } from "../eval/run";

/**
 * AC-8.3: rule-derived probes reach >= 0.80 precision against a reviewer's critique list.
 * The lists in eval/designs.ts were written by an AI assistant. Until a human has checked them this
 * test guards against regressions; it does not prove AC-8.3 on its own.
 */
describe("rule precision on 15 hand-built designs (AC-8.3)", () => {
  const r = runEval();

  it("has five good, five mediocre and five bad designs", () => {
    const n = (q: string) => CASES.filter((c) => c.quality === q).length;
    expect([n("good"), n("mediocre"), n("bad")]).toEqual([5, 5, 5]);
  });

  it("precision is at least 0.80", () => {
    expect(r.precision, JSON.stringify(r.fpByRule)).toBeGreaterThanOrEqual(0.8);
  });

  it("does not miss much of what the reviewer raised (recall >= 0.80)", () => {
    expect(r.recall, JSON.stringify(r.fnByRule)).toBeGreaterThanOrEqual(0.8);
  });

  it("good designs draw at most two findings each, and never a wrong-arithmetic or hop-count complaint", () => {
    for (const row of r.rows.filter((x) => x.quality === "good")) {
      expect(row.fired.length, `${row.id}: ${row.fired}`).toBeLessThanOrEqual(2);
      expect(row.fired).not.toContain("arithmetic_wrong");
      expect(row.fired).not.toContain("sync_chain_depth");
    }
  });

  it("every bad design draws more findings than every good one", () => {
    const most = Math.max(...r.rows.filter((x) => x.quality === "good").map((x) => x.fired.length));
    for (const row of r.rows.filter((x) => x.quality === "bad")) expect(row.fired.length).toBeGreaterThan(most);
  });
});

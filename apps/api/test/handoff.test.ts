import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { HeuristicGrader, emptyDesign, interviewItemOf, type Design } from "@sdc/core";
import { createApp } from "../src/app";
import { loadBank } from "../src/bank";
import { Store } from "../src/db";

const here = fileURLToPath(new URL(".", import.meta.url));
const bank = loadBank(resolve(here, "../../../packages/problems"));
const auth = { Authorization: "Bearer t" };

function makeApp(extra: Record<string, unknown> = {}) {
  const app = createApp({ bank, store: new Store(":memory:"), grader: new HeuristicGrader(), interviewerToken: "t", ...extra });
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await app.request(path, { method, headers: { "content-type": "application/json", ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await res.text();
    try { return { status: res.status, data: JSON.parse(text) as any }; } catch { return { status: res.status, data: text as any }; }
  };
  return { app, call };
}
const node = (id: string, type: string, label: string) => ({ id, type, label, x: 10, y: 10 });
const design = (nodes: any[], edges: any[] = [], notes = ""): Design => ({ nodes, edges, sections: { ...emptyDesign().sections, notes } });

describe("M06 handoff: problem as an interview item", () => {
  it("maps a problem to M06's item shape, ladder rungs from the problem's own follow-ups", () => {
    const p = bank.problems.find((x) => x.id === "url-shortener")!;
    const item = interviewItemOf(p);
    expect(item.stem).toBe(p.statement.prompt);
    expect(item.source).toBe("m08_problem");
    expect(item.label).toBe(p.title);
    expect(item.time_budget_s).toBe(p.estimatedMinutes * 60);
    expect(item.rubric_round_type).toBeNull();
    // one follow-up per tier, the first one the bank lists for that tier
    expect(Object.keys(item.follow_ups).map(Number).sort()).toEqual([1, 2, 3]);
    for (const t of [1, 2, 3]) expect(item.follow_ups[t]).toBe(p.followUps.find((f) => f.tier === t)!.question);
    expect(item.expects[1]).toEqual(p.followUps.find((f) => f.tier === 1)!.expectedPoints);
    expect(item.key_points.length).toBe(p.rubric.length);
    expect(item.key_points.some((k) => k.required)).toBe(true);
    expect(item.hint_ladder).toEqual(p.hints);
  });

  it("serves it to the interviewer only, and 404s an unknown problem", async () => {
    const { call } = makeApp({ interviewRubricRoundType: "system_design" });
    expect((await call("GET", "/api/agent/problems/url-shortener/interview-item")).status).toBe(401);
    const ok = await call("GET", "/api/agent/problems/url-shortener/interview-item", undefined, auth);
    expect(ok.status).toBe(200);
    expect(ok.data.rubric_round_type).toBe("system_design");
    expect((await call("GET", "/api/agent/problems/nope/interview-item", undefined, auth)).status).toBe(404);
  });
});

describe("M06 handoff: what a design round hands back", () => {
  it("needs the interviewer token", async () => {
    const { call } = makeApp();
    const id = (await call("POST", "/api/agent/sessions", { problemId: "url-shortener", mode: "interview" }, auth)).data.session.id;
    expect((await call("GET", `/api/agent/sessions/${id}/handoff`)).status).toBe(401);
  });

  it("returns the design as text, the write-up and how it grew, without scoring unless asked", async () => {
    const { call } = makeApp();
    const made = await call("POST", "/api/agent/sessions", { problemId: "url-shortener", mode: "interview", candidateId: "cand-1" }, auth);
    expect(made.data.embedUrl).toMatch(/\?embed=1$/);
    const id = made.data.session.id as string;
    await call("PUT", `/api/sessions/${id}/design`, design([node("c", "client", "Client")], [], "first thoughts"));
    await call("POST", `/api/sessions/${id}/phase`, { phase: "estimate" });
    await call("PUT", `/api/sessions/${id}/design`, design([node("c", "client", "Client"), node("a", "app_service", "Shortener")], [{ id: "e", from: "c", to: "a" }], "first thoughts"));
    const h = await call("GET", `/api/agent/sessions/${id}/handoff`, undefined, auth);
    expect(h.status).toBe(200);
    expect(h.data.problemId).toBe("url-shortener");
    expect(h.data.components).toBe(2);
    expect(h.data.arrows).toBe(1);
    expect(h.data.designText).toMatch(/Shortener/);
    expect(h.data.sections.notes).toBe("first thoughts");
    expect(h.data.evolution.map((e: any) => e.phase)).toEqual(["clarify"]);
    expect(h.data.evolution[0].changes.join(" ")).toMatch(/Added 1 component: Client/);
    expect(h.data.sinceLastPhase.join(" ")).toMatch(/Added 1 component: Shortener/);
    expect(h.data.evaluation).toBeUndefined();
    const scored = await call("GET", `/api/agent/sessions/${id}/handoff?score=1`, undefined, auth);
    expect(scored.data.evaluation.total).toBeGreaterThanOrEqual(0);
    expect(scored.data.evaluation.max).toBeGreaterThan(0);
    expect(scored.data.evaluation.items.length).toBeGreaterThan(0);
  });

  it("includes a design that is still only in the live-sync document", async () => {
    const { call, app } = makeApp();
    const id = (await call("POST", "/api/agent/sessions", { problemId: "url-shortener", mode: "interview" }, auth)).data.session.id as string;
    await call("PUT", `/api/sessions/${id}/design`, design([node("c", "client", "Client")]));
    expect(app.hub).toBeTruthy();
    expect((await call("GET", `/api/agent/sessions/${id}/handoff`, undefined, auth)).data.components).toBe(1);
  });
});

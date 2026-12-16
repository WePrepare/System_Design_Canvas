import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { HeuristicGrader, type Design } from "@sdc/core";
import { createApp } from "../src/app";
import { loadBank } from "../src/bank";
import { Store } from "../src/db";

const here = fileURLToPath(new URL(".", import.meta.url));
const bank = loadBank(resolve(here, "../../../packages/problems"));
const TOKEN = "test-interviewer-token";
const auth = { Authorization: `Bearer ${TOKEN}` };

function makeApp() {
  const store = new Store(":memory:");
  const app = createApp({ bank, store, grader: new HeuristicGrader(), interviewerToken: TOKEN });
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await app.request(path, { method, headers: { "content-type": "application/json", ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await res.text();
    let data: any = text;
    try {
      data = JSON.parse(text);
    } catch {
      /* plain text */
    }
    return { status: res.status, data, headers: res.headers };
  };
  const start = async (mode = "practice") => (await call("POST", "/api/sessions", { problemId: "url-shortener", mode })).data.id as string;
  return { call, start };
}

/** Client -> LB -> one service -> one database: single points of failure everywhere. */
const thin: Design = {
  nodes: [
    { id: "c", type: "client", label: "Client" },
    { id: "lb", type: "load_balancer", label: "LB" },
    { id: "a", type: "app_service", label: "Shortener" },
    { id: "d", type: "sql_db", label: "Postgres" },
  ],
  edges: [
    { id: "e1", from: "c", to: "lb" },
    { id: "e2", from: "lb", to: "a" },
    { id: "e3", from: "a", to: "d" },
  ],
  sections: { requirements: "", estimation: "", api: "", dataModel: "", tradeoffs: "", notes: "" },
};

describe("phases (FR-8.4)", () => {
  it("starts in clarify and only moves forward", async () => {
    const { call, start } = makeApp();
    const id = await start();
    expect((await call("GET", `/api/sessions/${id}/phase`)).data.phase).toBe("clarify");
    expect((await call("POST", `/api/sessions/${id}/phase`, { phase: "estimate" })).status).toBe(200);
    expect((await call("POST", `/api/sessions/${id}/phase`, { phase: "clarify" })).status).toBe(409);
    expect((await call("POST", `/api/sessions/${id}/phase`, { phase: "estimate" })).status).toBe(409);
    expect((await call("POST", `/api/sessions/${id}/phase`, { phase: "nonsense" })).status).toBe(400);
    const s = (await call("GET", `/api/sessions/${id}`)).data;
    expect(s.phase).toBe("estimate");
    expect(s.phaseTimeline.map((t: any) => t.phase)).toEqual(["clarify", "estimate"]);
  });

  it("the interviewer can set any phase and the student sees it", async () => {
    const { call, start } = makeApp();
    const id = await start("interview");
    expect((await call("POST", `/api/agent/sessions/${id}/phase`, { phase: "scale" })).status).toBe(401);
    expect((await call("POST", `/api/agent/sessions/${id}/phase`, { phase: "scale" }, auth)).status).toBe(200);
    expect((await call("GET", `/api/sessions/${id}`)).data.phase).toBe("scale");
  });
});

describe("findings over HTTP (FR-8.5, FR-8.6)", () => {
  it("need the interviewer token", async () => {
    const { call, start } = makeApp();
    const id = await start();
    expect((await call("GET", `/api/agent/sessions/${id}/findings`)).status).toBe(401);
  });

  it("are gated by the round's current phase (AC-8.2)", async () => {
    const { call, start } = makeApp();
    const id = await start("interview");
    await call("PUT", `/api/sessions/${id}/design`, thin);
    const at = async (phase?: string) => (await call("GET", `/api/agent/sessions/${id}/findings${phase ? `?phase=${phase}` : ""}`, undefined, auth)).data;

    const early = await at();
    expect(early.phase).toBe("clarify");
    expect(early.total).toBe(0);

    const design = await at("design");
    expect(design.probes.map((f: any) => f.ruleId)).not.toContain("spof");

    await call("POST", `/api/agent/sessions/${id}/phase`, { phase: "failures" }, auth);
    const late = await at();
    expect(late.phase).toBe("failures");
    const ruleIds = late.probes.map((f: any) => f.ruleId);
    expect(ruleIds).toContain("spof");
    expect(late.probes[0].severity).toBe("blocker");
    expect(late.failureTargets.length).toBeGreaterThan(0);
    for (const f of late.probes) expect(f.probe.length).toBeGreaterThan(10);
  });

  it("a probe becomes a question pinned to the component and is marked as asked", async () => {
    const { call, start } = makeApp();
    const id = await start("interview");
    await call("PUT", `/api/sessions/${id}/design`, thin);
    await call("POST", `/api/agent/sessions/${id}/phase`, { phase: "failures" }, auth);
    const f = (await call("GET", `/api/agent/sessions/${id}/findings`, undefined, auth)).data.probes[0];
    const r = await call("POST", `/api/agent/sessions/${id}/probe`, { ruleId: f.ruleId, nodeId: f.nodeIds[0] }, auth);
    expect(r.status).toBe(201);
    expect(r.data.question.text).toBe(f.probe);
    expect(r.data.question.nodeId).toBe(f.nodeIds[0]);
    const student = (await call("GET", `/api/sessions/${id}`)).data;
    expect(student.questions.map((q: any) => q.text)).toContain(f.probe);
    const again = (await call("GET", `/api/agent/sessions/${id}/findings`, undefined, auth)).data.probes.find((x: any) => x.ruleId === f.ruleId);
    expect(again.alreadyAsked).toBe(true);
    expect((await call("POST", `/api/agent/sessions/${id}/probe`, { ruleId: "no_such_rule" }, auth)).status).toBe(404);
  });
});

describe("report, export and drill", () => {
  it("the report lists findings only after the first evaluation, never the rubric", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    expect((await call("GET", `/api/sessions/${id}/report`)).status).toBe(403);
    await call("POST", `/api/sessions/${id}/evaluate`);
    const r = (await call("GET", `/api/sessions/${id}/report`)).data;
    expect(r.usedCanvas).toBe(true);
    expect(r.canDrill).toBe(true);
    expect(r.findings.map((f: any) => f.ruleId)).toContain("spof");
    expect(r.findings.length).toBeLessThanOrEqual(5);
    expect(JSON.stringify(r)).not.toContain(bank.byId.get("url-shortener")!.referenceSolution.summary);
    // reading the report is not opening the reference answer
    const events = (await call("GET", `/api/agent/sessions/${id}/events?type=reference_opened`, undefined, auth)).data;
    expect(events).toHaveLength(0);
  });

  it("an empty canvas is noted, not penalised (EC-8.1)", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("POST", `/api/sessions/${id}/evaluate`);
    const r = (await call("GET", `/api/sessions/${id}/report`)).data;
    expect(r.usedCanvas).toBe(false);
    expect(r.canDrill).toBe(false);
  });

  it("exports the student's own design as a JSON download", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    const r = await call("GET", `/api/sessions/${id}/export`);
    expect(r.status).toBe(200);
    expect(r.headers.get("content-disposition")).toContain("url-shortener-design.json");
    expect(r.data.design.nodes).toHaveLength(4);
    expect(r.data).not.toHaveProperty("evaluation");
  });

  it("drill copies the design into a new practice session at the failures phase and leaves the original alone", async () => {
    const { call, start } = makeApp();
    const id = await start("timed");
    await call("PUT", `/api/sessions/${id}/design`, thin);
    const d = await call("POST", `/api/sessions/${id}/drill`);
    expect(d.status).toBe(201);
    expect(d.data.id).not.toBe(id);
    expect(d.data.mode).toBe("practice");
    expect(d.data.phase).toBe("failures");
    expect(d.data.drillOf).toBe(id);
    expect(d.data.design.nodes).toHaveLength(4);
    const q = (await call("GET", `/api/sessions/${d.data.id}/drill`)).data;
    expect(q.of).toBe(id);
    expect(q.targets.length).toBe(2);
    expect(q.targets[0].question).toMatch(/dies|fail|down/i);
    const orig = (await call("GET", `/api/sessions/${id}`)).data;
    expect(orig.phase).toBe("clarify");
    expect(orig.drillOf).toBeNull();
    expect((await call("GET", `/api/sessions/${id}/drill`)).status).toBe(404);
  });

  it("refuses a drill on a design with fewer than two components", async () => {
    const { call, start } = makeApp();
    const id = await start();
    expect((await call("POST", `/api/sessions/${id}/drill`)).status).toBe(409);
  });
});

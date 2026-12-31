import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it } from "vitest";
import { HeuristicGrader, referenceAsDesign, type Design } from "@sdc/core";
import { createApp, MAX_EVALUATIONS_PER_SESSION } from "../src/app";
import { loadBank } from "../src/bank";
import { Store } from "../src/db";
import { AnthropicGrader, DEFAULT_MODEL, type MessagesClient } from "../src/graders";

const here = fileURLToPath(new URL(".", import.meta.url));
const bank = loadBank(resolve(here, "../../../packages/problems"));
const TOKEN = "test-interviewer-token";
const auth = { Authorization: `Bearer ${TOKEN}` };

function makeApp(grader = new HeuristicGrader() as ConstructorParameters<typeof Object>[0]) {
  const store = new Store(":memory:");
  const app = createApp({ bank, store, grader: grader as never, interviewerToken: TOKEN });
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await app.request(path, {
      method,
      headers: { "content-type": "application/json", ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    let data: any = text;
    try { data = JSON.parse(text); } catch { /* plain text */ }
    return { status: res.status, data };
  };
  return { app, store, call };
}

const refDesign = (id: string): Design => referenceAsDesign(bank.byId.get(id)!);

describe("catalogue", () => {
  it("loads 35 problems and reports meta", async () => {
    const { call } = makeApp();
    expect(bank.problems.length).toBe(35);
    const h = await call("GET", "/api/health");
    expect(h.data).toMatchObject({ ok: true, problems: 35, grader: "heuristic" });
    const m = await call("GET", "/api/meta");
    expect(m.data.levels.map((l: any) => l.count)).toEqual([7, 10, 11, 7]);
    expect(m.data.components.length).toBeGreaterThan(20);
    const list = await call("GET", "/api/problems?level=3");
    expect(list.data.length).toBe(11);
    expect(list.data[0]).not.toHaveProperty("referenceSolution");
  });
});

describe("audience separation over HTTP", () => {
  it("student endpoint never leaks answers; interviewer view needs the token", async () => {
    const { call } = makeApp();
    const p = bank.byId.get("url-shortener")!;
    const r = await call("GET", "/api/problems/url-shortener");
    const raw = JSON.stringify(r.data);
    expect(r.status).toBe(200);
    expect(raw).not.toContain(p.referenceSolution.summary);
    expect(raw).not.toContain(p.statement.clarifyingQuestions[0].answer);
    expect(r.data).not.toHaveProperty("rubric");
    expect(r.data).not.toHaveProperty("followUps");

    expect((await call("GET", "/api/problems/url-shortener?audience=interviewer")).status).toBe(401);
    expect((await call("GET", "/api/problems/url-shortener?audience=interviewer", undefined, { Authorization: "Bearer nope" })).status).toBe(401);
    const full = await call("GET", "/api/problems/url-shortener?audience=interviewer", undefined, auth);
    expect(full.status).toBe(200);
    expect(full.data.referenceSolution.summary).toBe(p.referenceSolution.summary);
    expect((await call("GET", "/api/problems/nope")).status).toBe(404);
  });

  it("all agent routes reject missing or wrong tokens", async () => {
    const { call } = makeApp();
    const s = (await call("POST", "/api/sessions", { problemId: "url-shortener" })).data;
    for (const path of ["/api/agent/tools", "/api/agent/sessions", `/api/agent/sessions/${s.id}`, `/api/agent/sessions/${s.id}/design/text`, `/api/agent/sessions/${s.id}/next-followup`, `/api/agent/sessions/${s.id}/score`]) {
      expect((await call("GET", path)).status, path).toBe(401);
    }
    expect((await call("POST", `/api/agent/sessions/${s.id}/annotations`, { text: "hi" })).status).toBe(401);
  });
});

describe("student session flow", () => {
  let ctx: ReturnType<typeof makeApp>;
  let sid: string;
  beforeEach(async () => {
    ctx = makeApp();
    sid = (await ctx.call("POST", "/api/sessions", { problemId: "url-shortener", candidateId: "cand-1" })).data.id;
  });

  it("creates a session with an empty design", async () => {
    const r = await ctx.call("GET", `/api/sessions/${sid}`);
    expect(r.data).toMatchObject({ problemId: "url-shortener", mode: "practice", candidateId: "cand-1", hintsUsed: 0, evaluation: null });
    expect(r.data.design.nodes).toEqual([]);
    expect((await ctx.call("POST", "/api/sessions", { problemId: "nope" })).status).toBe(404);
    expect((await ctx.call("POST", "/api/sessions", { problemId: "pastebin", mode: "weird" })).status).toBe(400);
  });

  it("saves a design, logs what changed, and scores the structure", async () => {
    const d = refDesign("url-shortener");
    const put = await ctx.call("PUT", `/api/sessions/${sid}/design`, d);
    expect(put.status).toBe(200);
    expect(put.data.changes).toBeGreaterThan(5);

    const events = (await ctx.call("GET", `/api/agent/sessions/${sid}/events?type=node_added`, undefined, auth)).data;
    expect(events.map((e: any) => e.payload.label)).toContain("Redis cache cluster");

    const ev = await ctx.call("POST", `/api/sessions/${sid}/evaluate`);
    expect(ev.status).toBe(200);
    expect(ev.data.deterministic.earned).toBe(ev.data.deterministic.max);
    expect(ev.data.llm.mode).toBe("heuristic");
    expect(ev.data.items.length).toBe(bank.byId.get("url-shortener")!.rubric.length);

    const again = (await ctx.call("GET", `/api/sessions/${sid}`)).data;
    expect(again.evaluation.total).toBe(ev.data.total);
    expect(again.evaluationCount).toBe(1);
  });

  it("detects removal of a component in the event log", async () => {
    const d = refDesign("url-shortener");
    await ctx.call("PUT", `/api/sessions/${sid}/design`, d);
    d.nodes = d.nodes.filter((n) => n.type !== "cache");
    d.edges = d.edges.filter((e) => d.nodes.some((n) => n.id === e.from) && d.nodes.some((n) => n.id === e.to));
    await ctx.call("PUT", `/api/sessions/${sid}/design`, d);
    const removed = (await ctx.call("GET", `/api/agent/sessions/${sid}/events?type=node_removed`, undefined, auth)).data;
    expect(removed.length).toBe(1);
    expect(removed[0].payload.componentType).toBe("cache");
  });

  it("rejects invalid designs", async () => {
    const base = refDesign("url-shortener");
    const put = (d: unknown) => ctx.call("PUT", `/api/sessions/${sid}/design`, d);
    expect((await put({ nodes: "x" })).status).toBe(422);
    expect((await put({ ...base, nodes: [{ id: "a", type: "flux_capacitor", label: "X" }], edges: [] })).status).toBe(422);
    // websocket gateways unlock at level 2; this problem is level 1
    const locked = await put({ ...base, nodes: [{ id: "a", type: "websocket_gateway", label: "WS" }], edges: [] });
    expect(locked.status).toBe(422);
    expect(locked.data.error).toMatch(/unlocks at level 2/);
    expect((await put({ ...base, nodes: [{ id: "a", type: "client", label: "C" }], edges: [{ id: "e", from: "a", to: "zzz" }] })).status).toBe(422);
    expect((await put({ ...base, nodes: [{ id: "a", type: "client", label: "C" }], edges: [{ id: "e", from: "a", to: "a" }] })).status).toBe(422);
    expect((await put({ ...base, nodes: [{ id: "a", type: "client", label: "C" }, { id: "a", type: "client", label: "D" }], edges: [] })).status).toBe(422);
  });

  it("reveals clarifying answers on request and remembers them", async () => {
    const p = bank.byId.get("url-shortener")!;
    const r = await ctx.call("POST", `/api/sessions/${sid}/clarify`, { index: 0 });
    expect(r.data.answer).toBe(p.statement.clarifyingQuestions[0].answer);
    expect((await ctx.call("POST", `/api/sessions/${sid}/clarify`, { index: 99 })).status).toBe(400);
    const s = (await ctx.call("GET", `/api/sessions/${sid}`)).data;
    expect(s.clarifications).toEqual([expect.objectContaining({ index: 0, answer: p.statement.clarifyingQuestions[0].answer })]);
  });

  it("serves hints one at a time and charges for them", async () => {
    const p = bank.byId.get("url-shortener")!;
    await ctx.call("PUT", `/api/sessions/${sid}/design`, refDesign("url-shortener"));
    const base = (await ctx.call("POST", `/api/sessions/${sid}/evaluate`)).data.total;
    const h1 = await ctx.call("POST", `/api/sessions/${sid}/hint`);
    expect(h1.data).toMatchObject({ hint: p.hints[0], number: 1, remaining: p.hints.length - 1 });
    await ctx.call("POST", `/api/sessions/${sid}/hint`);
    const after = (await ctx.call("POST", `/api/sessions/${sid}/evaluate`)).data;
    expect(after.hintPenalty).toBe(4);
    expect(after.total).toBeCloseTo(base - 4, 1);
    for (let i = 2; i < p.hints.length; i++) await ctx.call("POST", `/api/sessions/${sid}/hint`);
    expect((await ctx.call("POST", `/api/sessions/${sid}/hint`)).status).toBe(409);
    const s = (await ctx.call("GET", `/api/sessions/${sid}`)).data;
    expect(s.hints.length).toBe(p.hints.length);
  });

  it("disables hints in timed and interview modes", async () => {
    for (const mode of ["timed", "interview"]) {
      const id = (await ctx.call("POST", "/api/sessions", { problemId: "pastebin", mode })).data.id;
      expect((await ctx.call("POST", `/api/sessions/${id}/hint`)).status).toBe(403);
    }
  });

  it("locks the reference answer until the first evaluation", async () => {
    expect((await ctx.call("GET", `/api/sessions/${sid}/review`)).status).toBe(403);
    await ctx.call("POST", `/api/sessions/${sid}/evaluate`);
    const r = await ctx.call("GET", `/api/sessions/${sid}/review`);
    expect(r.status).toBe(200);
    expect(r.data.referenceDesign.nodes.length).toBe(bank.byId.get("url-shortener")!.referenceSolution.components.length);
    expect(r.data.rubric.length).toBeGreaterThan(8);
  });

  it("caps evaluations per session", async () => {
    for (let i = 0; i < MAX_EVALUATIONS_PER_SESSION; i++) {
      expect((await ctx.call("POST", `/api/sessions/${sid}/evaluate`)).status).toBe(200);
    }
    expect((await ctx.call("POST", `/api/sessions/${sid}/evaluate`)).status).toBe(429);
  });

  it("accepts only whitelisted client events", async () => {
    expect((await ctx.call("POST", `/api/sessions/${sid}/events`, { type: "focus_lost" })).status).toBe(200);
    expect((await ctx.call("POST", `/api/sessions/${sid}/events`, { type: "drop_table" })).status).toBe(400);
  });
});

describe("interviewer agent API", () => {
  it("reads the canvas as text, annotates it, sequences follow-ups and scores", async () => {
    const { call } = makeApp();
    const p = bank.byId.get("url-shortener")!;
    const sid = (await call("POST", "/api/sessions", { problemId: p.id, mode: "interview" })).data.id;
    const d = refDesign(p.id);
    await call("PUT", `/api/sessions/${sid}/design`, d);

    const text = await call("GET", `/api/agent/sessions/${sid}/design/text`, undefined, auth);
    expect(text.status).toBe(200);
    expect(text.data).toContain("COMPONENTS ON THE CANVAS");
    expect(text.data).toContain("Redis cache cluster [Cache (Redis/Memcached)");
    expect(text.data).toMatch(/- URL Service -> Redis cache cluster/);

    const cacheNode = d.nodes.find((n) => n.type === "cache")!;
    const ann = await call("POST", `/api/agent/sessions/${sid}/annotations`, { nodeId: cacheNode.id, text: "What if this is cold?", severity: "question" }, auth);
    expect(ann.status).toBe(201);
    expect((await call("POST", `/api/agent/sessions/${sid}/annotations`, { nodeId: "ghost", text: "x" }, auth)).status).toBe(404);
    expect((await call("POST", `/api/agent/sessions/${sid}/annotations`, { text: "" }, auth)).status).toBe(400);
    const seen = (await call("GET", `/api/sessions/${sid}`)).data.annotations;
    expect(seen).toEqual([expect.objectContaining({ nodeId: cacheNode.id, text: "What if this is cold?", severity: "question" })]);

    // follow-ups: lowest tier first, never repeats
    const order: number[] = [];
    for (let i = 0; i < p.followUps.length; i++) {
      const n = (await call("GET", `/api/agent/sessions/${sid}/next-followup`, undefined, auth)).data;
      expect(n.followUp).not.toBeNull();
      order.push(n.followUp.tier);
      await call("POST", `/api/agent/sessions/${sid}/followups`, { index: n.followUp.index }, auth);
    }
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect((await call("GET", `/api/agent/sessions/${sid}/next-followup`, undefined, auth)).data.followUp).toBeNull();

    expect((await call("POST", `/api/agent/sessions/${sid}/followups/0/score`, { score: 2 }, auth)).status).toBe(400);
    await call("POST", `/api/agent/sessions/${sid}/followups/0/score`, { score: 1, notes: "great" }, auth);
    await call("POST", `/api/agent/sessions/${sid}/followups/1/score`, { score: 0.5 }, auth);
    const sc = (await call("GET", `/api/agent/sessions/${sid}/score`, undefined, auth)).data;
    expect(sc.followUps).toEqual({ scored: 2, average: 0.75 });
    expect(sc.design.deterministic.earned).toBe(sc.design.deterministic.max);

    const list = (await call("GET", "/api/agent/sessions", undefined, auth)).data;
    expect(list[0]).toMatchObject({ id: sid, problemId: p.id, mode: "interview" });
    const tools = (await call("GET", "/api/agent/tools", undefined, auth)).data;
    expect(tools.map((t: any) => t.name)).toEqual(expect.arrayContaining(["read_design", "annotate_design", "next_followup", "score_so_far"]));
  });
});

describe("Claude grader", () => {
  function fakeClient(reply: (params: any) => { stop_reason?: string; content: any[] }) {
    const calls: any[] = [];
    const client: MessagesClient = { messages: { create: async (p) => { calls.push(p); return reply(p); } } };
    return { client, calls };
  }

  it("sends a well-formed request and uses the returned grades", async () => {
    const p = bank.byId.get("rate-limiter")!;
    const llmIds = p.rubric.filter((r) => r.check.kind === "llm").map((r) => r.id);
    const { client, calls } = fakeClient(() => ({
      stop_reason: "end_turn",
      content: [{ type: "text", text: JSON.stringify({ grades: llmIds.map((id) => ({ id, score: 1, evidence: "good", missing: [] })) }) }],
    }));
    const { call } = makeApp(new AnthropicGrader(undefined, client) as never);
    const sid = (await call("POST", "/api/sessions", { problemId: p.id })).data.id;
    await call("PUT", `/api/sessions/${sid}/design`, refDesign(p.id));
    const ev = (await call("POST", `/api/sessions/${sid}/evaluate`)).data;

    expect(ev.llm.mode).toBe("llm");
    expect(ev.total).toBe(100);
    expect(calls.length).toBe(1);
    const req = calls[0];
    expect(req.model).toBe(process.env.ANTHROPIC_MODEL || DEFAULT_MODEL);
    expect(req.max_tokens).toBeGreaterThanOrEqual(16000);
    expect(req).not.toHaveProperty("temperature");
    expect(req).not.toHaveProperty("top_p");
    expect(req).not.toHaveProperty("thinking");
    expect(req).not.toHaveProperty("tool_choice");
    expect(req.system).toMatch(/untrusted data/);
    expect(req.messages).toHaveLength(1);
    expect(req.messages[0].content).toContain("<candidate_design>");
  });

  it("falls back to keyword grading on refusal, bad JSON and transport errors", async () => {
    const p = bank.byId.get("rate-limiter")!;
    for (const reply of [
      () => ({ stop_reason: "refusal", content: [] }),
      () => ({ stop_reason: "end_turn", content: [{ type: "text", text: "sorry, no JSON here" }] }),
      () => { throw new Error("503 overloaded"); },
    ]) {
      const { client } = fakeClient(reply as never);
      const { call } = makeApp(new AnthropicGrader(undefined, client) as never);
      const sid = (await call("POST", "/api/sessions", { problemId: p.id })).data.id;
      const ev = await call("POST", `/api/sessions/${sid}/evaluate`);
      expect(ev.status).toBe(200);
      expect(ev.data.llm.mode).toBe("heuristic");
      expect(ev.data.llm.note).toMatch(/unavailable/);
    }
  });
});

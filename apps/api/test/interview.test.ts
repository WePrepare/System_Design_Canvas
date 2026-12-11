import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { HeuristicGrader, referenceAsDesign } from "@sdc/core";
import { createApp } from "../src/app";
import { loadBank } from "../src/bank";
import { Store } from "../src/db";

const here = fileURLToPath(new URL(".", import.meta.url));
const bank = loadBank(resolve(here, "../../../packages/problems"));
const TOKEN = "test-token";
const auth = { Authorization: `Bearer ${TOKEN}` };

function setup() {
  const store = new Store(":memory:");
  const app = createApp({ bank, store, grader: new HeuristicGrader(), interviewerToken: TOKEN });
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await app.request(path, { method, headers: { "content-type": "application/json", ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await res.text();
    let data: any = text;
    try { data = JSON.parse(text); } catch { /* plain text */ }
    return { status: res.status, data };
  };
  return { call };
}

describe("beginner clues", () => {
  it("every level-1 problem has at least 3 progressive clues for each of the 7 steps", () => {
    const l1 = bank.problems.filter((p) => p.difficulty === 1);
    expect(l1).toHaveLength(7);
    for (const p of l1) {
      for (const k of ["components", "requirements", "estimation", "api", "dataModel", "tradeoffs", "notes"]) {
        expect((p.clues as any)?.[k]?.length, `${p.id}.${k}`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("the student view only reveals how many clues exist, never their text", async () => {
    const { call } = setup();
    const p = bank.byId.get("url-shortener")!;
    const r = await call("GET", "/api/problems/url-shortener");
    expect(r.data.clueCounts).toMatchObject({ components: 3, estimation: 3 });
    const raw = JSON.stringify(r.data);
    for (const list of Object.values(p.clues!)) for (const c of list) expect(raw).not.toContain(c);
  });

  it("serves clues one at a time per step, remembers them, and stops at the end", async () => {
    const { call } = setup();
    const p = bank.byId.get("url-shortener")!;
    const sid = (await call("POST", "/api/sessions", { problemId: p.id })).data.id;

    const c1 = await call("POST", `/api/sessions/${sid}/clue`, { key: "estimation" });
    expect(c1.data).toMatchObject({ key: "estimation", number: 1, total: 3, clue: p.clues!.estimation![0], free: true });
    const c2 = await call("POST", `/api/sessions/${sid}/clue`, { key: "estimation" });
    expect(c2.data.clue).toBe(p.clues!.estimation![1]);
    await call("POST", `/api/sessions/${sid}/clue`, { key: "api" });

    const s = (await call("GET", `/api/sessions/${sid}`)).data;
    expect(s.clues.estimation).toEqual(p.clues!.estimation!.slice(0, 2));
    expect(s.clues.api).toEqual([p.clues!.api![0]]);
    expect(s.clues.components).toBeUndefined();

    await call("POST", `/api/sessions/${sid}/clue`, { key: "estimation" });
    expect((await call("POST", `/api/sessions/${sid}/clue`, { key: "estimation" })).status).toBe(409);
    expect((await call("POST", `/api/sessions/${sid}/clue`, { key: "nope" })).status).toBe(400);

    // the interviewer can see how many clues were used
    const used = (await call("GET", `/api/agent/sessions/${sid}/events?type=clue_used`, undefined, auth)).data;
    expect(used).toHaveLength(4);
  });

  it("is off in timed and interview modes, and for problems without clues", async () => {
    const { call } = setup();
    for (const mode of ["timed", "interview"]) {
      const sid = (await call("POST", "/api/sessions", { problemId: "url-shortener", mode })).data.id;
      expect((await call("POST", `/api/sessions/${sid}/clue`, { key: "api" })).status).toBe(403);
    }
    const l2 = (await call("POST", "/api/sessions", { problemId: "news-feed" })).data.id;
    expect((await call("POST", `/api/sessions/${l2}/clue`, { key: "api" })).status).toBe(400);
  });
});

describe("live interview: questions and answers", () => {
  it("creating an interview session needs the interviewer token and returns the links", async () => {
    const { call } = setup();
    expect((await call("POST", "/api/agent/sessions", { problemId: "pastebin" })).status).toBe(401);
    const r = await call("POST", "/api/agent/sessions", { problemId: "pastebin", candidateId: "sam" }, auth);
    expect(r.status).toBe(201);
    expect(r.data.session).toMatchObject({ problemId: "pastebin", mode: "interview" });
    expect(r.data.candidateUrl).toMatch(/#\/s\/[0-9a-f-]{36}$/);
    expect(r.data.embedUrl).toMatch(/\?embed=1$/);
    expect(r.data.interviewerUrl).toMatch(/#\/interviewer\//);
    expect((await call("POST", "/api/agent/sessions", { problemId: "nope" }, auth)).status).toBe(404);
  });

  it("pushes a question to the candidate, collects the answer, and lets the agent poll for it", async () => {
    const { call } = setup();
    const p = bank.byId.get("rate-limiter")!;
    const sid = (await call("POST", "/api/agent/sessions", { problemId: p.id }, auth)).data.session.id;
    await call("PUT", `/api/sessions/${sid}/design`, referenceAsDesign(p));
    const node = referenceAsDesign(p).nodes.find((n) => n.type === "cache")!;

    // only the interviewer can ask
    expect((await call("POST", `/api/agent/sessions/${sid}/questions`, { text: "hi" })).status).toBe(401);

    // a prepared follow-up, and a free-text question pinned to a component
    const q1 = await call("POST", `/api/agent/sessions/${sid}/questions`, { followUpIndex: 2 }, auth);
    expect(q1.status).toBe(201);
    expect(q1.data.text).toBe(p.followUps[2].question);
    const q2 = await call("POST", `/api/agent/sessions/${sid}/questions`, { text: "Why Redis here?", nodeId: node.id }, auth);
    expect(q2.data.nodeId).toBe(node.id);

    // the candidate sees the questions, but never the expected points or follow-up index
    const seen = (await call("GET", `/api/sessions/${sid}`)).data;
    expect(seen.questions.map((q: any) => q.text)).toEqual([p.followUps[2].question, "Why Redis here?"]);
    const raw = JSON.stringify(seen.questions);
    for (const pt of p.followUps[2].expectedPoints) expect(raw).not.toContain(pt);
    expect(seen.questions[0]).not.toHaveProperty("followUpIndex");

    // answer, twice (a candidate can elaborate)
    const a = await call("POST", `/api/sessions/${sid}/questions/${q1.data.id}/answers`, { text: "Fail open, use a local fallback limit." });
    expect(a.status).toBe(201);
    await call("POST", `/api/sessions/${sid}/questions/${q1.data.id}/answers`, { text: "And alert on it." });

    // the agent polls only for what is new
    const all = (await call("GET", `/api/agent/sessions/${sid}/answers`, undefined, auth)).data;
    expect(all).toHaveLength(2);
    expect(all[0]).toMatchObject({ question: p.followUps[2].question, followUpIndex: 2, text: "Fail open, use a local fallback limit." });
    const fresh = (await call("GET", `/api/agent/sessions/${sid}/answers?after=${all[0].id}`, undefined, auth)).data;
    expect(fresh.map((x: any) => x.text)).toEqual(["And alert on it."]);

    // asking a prepared follow-up marks it asked, so next-followup moves on
    const next = (await call("GET", `/api/agent/sessions/${sid}/next-followup`, undefined, auth)).data;
    expect(next.followUp.index).not.toBe(2);
    expect(next.askedCount).toBe(1);

    // and it all shows up in the activity log
    const types = (await call("GET", `/api/agent/sessions/${sid}/events`, undefined, auth)).data.map((e: any) => e.type);
    expect(types).toEqual(expect.arrayContaining(["question_asked", "followup_asked", "answer_submitted"]));
  });

  it("validates input and keeps sessions isolated", async () => {
    const { call } = setup();
    const a = (await call("POST", "/api/agent/sessions", { problemId: "pastebin" }, auth)).data.session.id;
    const b = (await call("POST", "/api/agent/sessions", { problemId: "pastebin" }, auth)).data.session.id;
    const q = (await call("POST", `/api/agent/sessions/${a}/questions`, { text: "Walk me through a write." }, auth)).data;

    expect((await call("POST", `/api/agent/sessions/${a}/questions`, { text: "" }, auth)).status).toBe(400);
    expect((await call("POST", `/api/agent/sessions/${a}/questions`, { followUpIndex: 99 }, auth)).status).toBe(400);
    expect((await call("POST", `/api/agent/sessions/${a}/questions`, { text: "x", nodeId: "ghost" }, auth)).status).toBe(404);

    expect((await call("POST", `/api/sessions/${a}/questions/${q.id}/answers`, { text: "" })).status).toBe(400);
    expect((await call("POST", `/api/sessions/${a}/questions/${q.id}/answers`, { text: "x".repeat(4001) })).status).toBe(400);
    expect((await call("POST", `/api/sessions/${a}/questions/9999/answers`, { text: "hi" })).status).toBe(404);
    // session B cannot answer session A's question
    expect((await call("POST", `/api/sessions/${b}/questions/${q.id}/answers`, { text: "hi" })).status).toBe(404);
    expect((await call("GET", `/api/agent/sessions/${b}/questions`, undefined, auth)).data).toEqual([]);
  });
});

describe("drawing elements and arrow options", () => {
  it("accepts text, note and frame elements and styled arrows without changing the score", async () => {
    const { call } = setup();
    const p = bank.byId.get("url-shortener")!;
    const sid = (await call("POST", "/api/sessions", { problemId: p.id })).data.id;
    const plain = referenceAsDesign(p);
    await call("PUT", `/api/sessions/${sid}/design`, plain);
    const base = (await call("POST", `/api/sessions/${sid}/evaluate`)).data;

    const styled = referenceAsDesign(p);
    styled.nodes.push(
      { id: "t1", type: "text", label: "Read path is the hot path", x: 300, y: 500, w: 220, h: 40 },
      { id: "n1", type: "note", label: "TODO: pick TTL", x: 600, y: 500, color: "amber" },
      { id: "f1", type: "frame", label: "Region A", x: 400, y: 200, w: 900, h: 300 },
    );
    styled.edges.push({ id: "e-note", from: "t1", to: styled.nodes[0].id }); // arrow from a text box to a component
    styled.edges[0] = { ...styled.edges[0], arrow: "both", line: "dotted", route: "elbow", width: 3, color: "teal" };
    const put = await call("PUT", `/api/sessions/${sid}/design`, styled);
    expect(put.status).toBe(200);
    const after = (await call("POST", `/api/sessions/${sid}/evaluate`)).data;
    expect(after.deterministic.earned).toBe(base.deterministic.earned); // annotations never count as components

    const text = (await call("GET", `/api/agent/sessions/${sid}/design/text`, undefined, auth)).data as string;
    expect(text).toContain('GROUPS DRAWN AROUND COMPONENTS');
    expect(text).toContain('"Region A" contains:');
    expect(text).toContain("TEXT NOTES PLACED ON THE CANVAS");
    expect(text).toContain("Read path is the hot path");
    expect(text).toContain("<->"); // two-headed arrow
    expect(text).not.toMatch(/- Read path is the hot path \[/); // not listed as a component
  });

  it("rejects invalid arrow, line, route and size values", async () => {
    const { call } = setup();
    const sid = (await call("POST", "/api/sessions", { problemId: "pastebin" })).data.id;
    const base = { nodes: [{ id: "a", type: "client", label: "A" }, { id: "b", type: "app_service", label: "B" }], sections: {} };
    const put = (edge: object) => call("PUT", `/api/sessions/${sid}/design`, { ...base, edges: [{ id: "e", from: "a", to: "b", ...edge }] });
    expect((await put({ arrow: "end", line: "dashed", route: "curve", width: 2, color: "red" })).status).toBe(200);
    for (const bad of [{ arrow: "up" }, { line: "wavy" }, { route: "zigzag" }, { width: 0 }, { width: 9 }, { color: "magenta" }]) {
      expect((await put(bad)).status, JSON.stringify(bad)).toBe(422);
    }
    const node = (n: object) => call("PUT", `/api/sessions/${sid}/design`, { ...base, nodes: [{ id: "a", type: "client", label: "A", ...n }], edges: [] });
    expect((await node({ w: 200, h: 80 })).status).toBe(200);
    expect((await node({ w: 5 })).status).toBe(422);
    expect((await node({ color: "pink" })).status).toBe(422);
  });
});

describe("a candidate cannot grade their own interview", () => {
  it("refuses evaluate and review in interview mode only", async () => {
    const { call } = setup();
    const sid = (await call("POST", "/api/agent/sessions", { problemId: "pastebin" }, auth)).data.session.id;
    expect((await call("POST", `/api/sessions/${sid}/evaluate`)).status).toBe(403);
    expect((await call("GET", `/api/sessions/${sid}/review`)).status).toBe(403);

    const practice = (await call("POST", "/api/sessions", { problemId: "pastebin" })).data.id;
    expect((await call("POST", `/api/sessions/${practice}/evaluate`)).status).toBe(200);
    expect((await call("GET", `/api/sessions/${practice}/review`)).status).toBe(200);
  });

  it("grades what was said without changing the saved design", async () => {
    const { call } = setup();
    const p = bank.byId.get("pastebin")!;
    const sid = (await call("POST", "/api/agent/sessions", { problemId: p.id }, auth)).data.session.id;
    const said = p.rubric.flatMap((r) => (r.check.kind === "llm" ? r.check.expectedPoints : [])).join(". ");

    const quiet = (await call("GET", `/api/agent/sessions/${sid}/score`, undefined, auth)).data;
    const spoken = (await call("POST", `/api/agent/sessions/${sid}/score`, { transcript: said }, auth)).data;
    expect(spoken.design.total).toBeGreaterThan(quiet.design.total);
    expect((await call("GET", `/api/sessions/${sid}`)).data.design.sections.notes).toBe("");
    expect((await call("POST", `/api/agent/sessions/${sid}/score`, { transcript: said })).status).toBe(401);
  });
});

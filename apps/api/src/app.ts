import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { existsSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { Hono, type Context } from "hono";
import { cors } from "hono/cors";
import { serveStatic } from "@hono/node-server/serve-static";
import {
  DesignSchema,
  designToText,
  evaluate,
  interviewerView,
  referenceAsDesign,
  reviewView,
  studentView,
  summary,
  type Design,
  type LlmGrader,
  type Problem,
} from "@sdc/core";
import { LEVEL_NAMES, type Bank } from "./bank";
import type { SessionMode, SessionRow, Store } from "./db";
import { diffDesign } from "./diff";

export interface AppOptions {
  bank: Bank;
  store: Store;
  grader: LlmGrader;
  interviewerToken: string;
  /** Absolute path to the built web app (apps/web/dist). Served if it exists. */
  webDist?: string | null;
  corsOrigins?: string[];
  /** Public base URL used when minting candidate/interviewer links (default: the request's origin). */
  publicUrl?: string;
}

export const MAX_EVALUATIONS_PER_SESSION = 30;
const MAX_GRADED_NOTES = 20_000;
const MODES: SessionMode[] = ["practice", "timed", "interview"];

class HttpError extends Error {
  constructor(
    public status: 400 | 401 | 403 | 404 | 409 | 422 | 429,
    message: string,
  ) {
    super(message);
  }
}

const digest = (s: string) => createHash("sha256").update(s).digest();

export function createApp(opts: AppOptions) {
  const { bank, store, grader } = opts;
  const app = new Hono();

  if (opts.corsOrigins?.length) {
    app.use("/api/*", cors({ origin: opts.corsOrigins, allowHeaders: ["Content-Type", "Authorization"], allowMethods: ["GET", "POST", "PUT", "OPTIONS"] }));
  }

  app.onError((err, c) => {
    if (err instanceof HttpError) return c.json({ error: err.message }, err.status);
    console.error(err);
    return c.json({ error: "internal error" }, 500);
  });

  /* ---------- helpers ---------- */

  const isInterviewer = (c: Context): boolean => {
    const m = /^Bearer (.+)$/.exec(c.req.header("authorization") ?? "");
    return !!m && timingSafeEqual(digest(m[1]), digest(opts.interviewerToken));
  };
  const requireInterviewer = (c: Context) => {
    if (!isInterviewer(c)) throw new HttpError(401, "interviewer token required (Authorization: Bearer ...)");
  };

  const problemOr404 = (id: string): Problem => {
    const p = bank.byId.get(id);
    if (!p) throw new HttpError(404, `unknown problem '${id}'`);
    return p;
  };
  const sessionOr404 = (id: string): { s: SessionRow; p: Problem } => {
    const s = store.getSession(id);
    if (!s) throw new HttpError(404, "session not found");
    return { s, p: problemOr404(s.problemId) };
  };
  /** An interview is graded by the interviewer: a candidate who could grade it themselves would then
   *  unlock the reference answer while still being asked about it. */
  const refuseInInterview = (s: SessionRow) => {
    if (s.mode === "interview") throw new HttpError(403, "your interviewer grades this session; scoring and the reference are not available here");
  };
  const json = async (c: Context): Promise<unknown> => {
    try {
      return await c.req.json();
    } catch {
      throw new HttpError(400, "request body must be JSON");
    }
  };

  function checkDesign(design: Design, p: Problem) {
    const ids = new Set<string>();
    for (const n of design.nodes) {
      if (ids.has(n.id)) throw new HttpError(422, `duplicate node id '${n.id}'`);
      ids.add(n.id);
      const def = bank.componentByType.get(n.type);
      if (!def) throw new HttpError(422, `unknown component type '${n.type}'`);
      if (def.unlockLevel > p.difficulty) {
        throw new HttpError(422, `${def.label} unlocks at level ${def.unlockLevel}; this problem is level ${p.difficulty}`);
      }
    }
    const eids = new Set<string>();
    for (const e of design.edges) {
      if (eids.has(e.id)) throw new HttpError(422, `duplicate edge id '${e.id}'`);
      eids.add(e.id);
      if (!ids.has(e.from) || !ids.has(e.to)) throw new HttpError(422, `edge '${e.id}' references a missing node`);
      if (e.from === e.to) throw new HttpError(422, `edge '${e.id}' connects a node to itself`);
    }
  }

  function publicSession(s: SessionRow, p: Problem) {
    const revealed = new Set<number>();
    for (const ev of store.listEvents(s.id, 0, 5000, "clarify_revealed")) revealed.add((ev.payload as { index: number }).index);
    return {
      id: s.id,
      problemId: s.problemId,
      mode: s.mode,
      candidateId: s.candidateId,
      createdAt: s.createdAt,
      updatedAt: s.updatedAt,
      design: s.design,
      hintsUsed: s.hintsUsed,
      hints: p.hints.slice(0, s.hintsUsed),
      clarifications: [...revealed]
        .sort((a, b) => a - b)
        .map((i) => ({ index: i, question: p.statement.clarifyingQuestions[i].question, answer: p.statement.clarifyingQuestions[i].answer })),
      evaluation: s.evaluation,
      evaluationCount: s.evaluationCount,
      annotations: store.listAnnotations(s.id),
      // what the interviewer has asked (never the follow-up index or expected points)
      questions: store.listQuestions(s.id).map((q) => ({ id: q.id, ts: q.ts, text: q.text, nodeId: q.nodeId, answers: q.answers })),
      clues: revealedClues(s, p),
      limits: { maxEvaluations: MAX_EVALUATIONS_PER_SESSION },
    };
  }

  /** Clues already revealed in this session, per step (rebuilt from the event log). */
  function revealedClues(s: SessionRow, p: Problem): Record<string, string[]> {
    const shown: Record<string, number> = {};
    for (const ev of store.listEvents(s.id, 0, 5000, "clue_used")) {
      const pl = ev.payload as { key: string; number: number };
      shown[pl.key] = Math.max(shown[pl.key] ?? 0, pl.number);
    }
    return Object.fromEntries(
      Object.entries(shown).map(([k, n]) => [k, ((p.clues as Record<string, string[]> | undefined)?.[k] ?? []).slice(0, n)]),
    );
  }

  async function runEvaluation(s: SessionRow, p: Problem) {
    return evaluate(p, s.design, {
      grader,
      hintsUsed: s.hintsUsed,
      label: bank.label,
      onGraderError: (e) => console.warn(`[grader] ${grader.name ?? grader.mode} failed, used keyword grading: ${e.message}`),
    });
  }

  /* ---------- public: catalogue ---------- */

  app.get("/api/health", (c) =>
    c.json({ ok: true, problems: bank.problems.length, grader: grader.mode, graderName: grader.name ?? grader.mode, version: "0.1.0" }),
  );

  app.get("/api/meta", (c) =>
    c.json({
      levels: [1, 2, 3, 4].map((l) => ({ level: l, name: LEVEL_NAMES[l], count: bank.problems.filter((p) => p.difficulty === l).length })),
      components: bank.components,
      concepts: bank.concepts,
      grader: grader.mode,
      modes: MODES,
    }),
  );

  app.get("/api/problems", (c) => {
    const lvl = Number(c.req.query("level"));
    const list = bank.problems.filter((p) => !lvl || p.difficulty === lvl).map(summary);
    return c.json(list);
  });

  app.get("/api/problems/:id", (c) => {
    const p = problemOr404(c.req.param("id"));
    if (c.req.query("audience") === "interviewer") {
      requireInterviewer(c);
      return c.json(interviewerView(p));
    }
    return c.json(studentView(p));
  });

  /* ---------- student session flow ---------- */

  app.post("/api/sessions", async (c) => {
    const body = (await json(c)) as { problemId?: string; mode?: string; candidateId?: string };
    const p = problemOr404(String(body.problemId ?? ""));
    const mode = (body.mode ?? "practice") as SessionMode;
    if (!MODES.includes(mode)) throw new HttpError(400, `mode must be one of ${MODES.join(", ")}`);
    const candidate = body.candidateId ? String(body.candidateId).slice(0, 120) : null;
    const s = store.createSession(randomUUID(), p.id, mode, candidate);
    return c.json(publicSession(s, p), 201);
  });

  app.get("/api/sessions/:id", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    return c.json(publicSession(s, p));
  });

  app.put("/api/sessions/:id/design", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const parsed = DesignSchema.safeParse(await json(c));
    if (!parsed.success) {
      const i = parsed.error.issues[0];
      throw new HttpError(422, `invalid design: ${i.path.join(".") || "<root>"} ${i.message}`);
    }
    checkDesign(parsed.data, p);
    const events = diffDesign(s.design, parsed.data, bank.label);
    store.saveDesign(s.id, parsed.data);
    for (const e of events) store.addEvent(s.id, e.type, e.payload);
    return c.json({ ok: true, updatedAt: new Date().toISOString(), changes: events.length });
  });

  const CLIENT_EVENTS = new Set(["tab_changed", "focus_lost", "focus_gained", "timer_expired", "reference_opened"]);
  app.post("/api/sessions/:id/events", async (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { type?: string; payload?: unknown };
    if (!b.type || !CLIENT_EVENTS.has(b.type)) throw new HttpError(400, `event type must be one of ${[...CLIENT_EVENTS].join(", ")}`);
    const payload = JSON.stringify(b.payload ?? {}).length < 2000 ? b.payload ?? {} : {};
    store.addEvent(s.id, b.type, payload);
    return c.json({ ok: true });
  });

  app.post("/api/sessions/:id/clarify", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { index?: number };
    const i = Number(b.index);
    const q = p.statement.clarifyingQuestions[i];
    if (!Number.isInteger(i) || !q) throw new HttpError(400, "unknown clarifying question index");
    store.addEvent(s.id, "clarify_revealed", { index: i, question: q.question });
    return c.json({ index: i, question: q.question, answer: q.answer });
  });

  app.post("/api/sessions/:id/hint", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    if (s.mode !== "practice") throw new HttpError(403, `hints are disabled in ${s.mode} mode`);
    if (s.hintsUsed >= p.hints.length) throw new HttpError(409, "no more hints for this problem");
    const used = store.incrementHints(s.id);
    store.addEvent(s.id, "hint_used", { number: used });
    return c.json({ hint: p.hints[used - 1], number: used, remaining: p.hints.length - used });
  });

  app.post("/api/sessions/:id/clue", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    if (s.mode !== "practice") throw new HttpError(403, `clues are disabled in ${s.mode} mode`);
    const b = (await json(c)) as { key?: string };
    const list = (p.clues as Record<string, string[]> | undefined)?.[String(b.key)];
    if (!list) throw new HttpError(400, "this problem has no clues for that step");
    const shown = revealedClues(s, p)[String(b.key)]?.length ?? 0;
    if (shown >= list.length) throw new HttpError(409, "no more clues for this step");
    store.addEvent(s.id, "clue_used", { key: b.key, number: shown + 1 });
    return c.json({ key: b.key, number: shown + 1, total: list.length, clue: list[shown], free: p.difficulty === 1 });
  });

  app.post("/api/sessions/:id/questions/:qid/answers", async (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    const q = store.getQuestion(s.id, Number(c.req.param("qid")));
    if (!q) throw new HttpError(404, "question not found");
    const b = (await json(c)) as { text?: string };
    const text = String(b.text ?? "").trim();
    if (!text || text.length > 4000) throw new HttpError(400, "answer text is required (max 4000 chars)");
    if (q.answers.length >= 20) throw new HttpError(429, "too many answers to this question");
    const a = store.addAnswer(s.id, q.id, text);
    store.addEvent(s.id, "answer_submitted", { questionId: q.id, chars: text.length });
    return c.json(a, 201);
  });

  app.post("/api/sessions/:id/evaluate", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    refuseInInterview(s);
    if (s.evaluationCount >= MAX_EVALUATIONS_PER_SESSION) {
      throw new HttpError(429, `evaluation limit (${MAX_EVALUATIONS_PER_SESSION}) reached for this session`);
    }
    const ev = await runEvaluation(s, p);
    store.saveEvaluation(s.id, ev);
    store.addEvent(s.id, "evaluated", { total: ev.total, mode: ev.llm.mode });
    return c.json(ev);
  });

  app.get("/api/sessions/:id/review", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    refuseInInterview(s);
    if (!s.evaluation) throw new HttpError(403, "evaluate your design first; the reference answer unlocks after your first submission");
    store.addEvent(s.id, "reference_opened", {});
    return c.json({ ...reviewView(p), referenceDesign: referenceAsDesign(p) });
  });

  /* ---------- interviewer / agent API (bearer token) ---------- */

  app.use("/api/agent/*", async (c, next) => {
    requireInterviewer(c);
    await next();
  });

  app.get("/api/agent/tools", (c) => c.json(AGENT_TOOLS));

  app.get("/api/agent/problems/:id", (c) => c.json(interviewerView(problemOr404(c.req.param("id")))));

  app.get("/api/agent/sessions", (c) =>
    c.json(
      store.listSessions(200).map((s) => ({
        id: s.id,
        problemId: s.problemId,
        mode: s.mode,
        candidateId: s.candidateId,
        updatedAt: s.updatedAt,
        nodes: s.design.nodes.length,
        score: s.evaluation?.total ?? null,
      })),
    ),
  );

  app.get("/api/agent/sessions/:id", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    return c.json({ ...publicSession(s, p), problem: { id: p.id, title: p.title, difficulty: p.difficulty } });
  });

  app.get("/api/agent/sessions/:id/design/text", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    return c.text(designToText(s.design, bank.label));
  });

  app.get("/api/agent/sessions/:id/events", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    const after = Number(c.req.query("after") ?? 0) || 0;
    const limit = Math.min(1000, Number(c.req.query("limit") ?? 200) || 200);
    return c.json(store.listEvents(s.id, after, limit, c.req.query("type") || undefined));
  });

  app.post("/api/agent/sessions/:id/annotations", async (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { nodeId?: string; text?: string; severity?: string };
    const text = String(b.text ?? "").trim();
    if (!text || text.length > 1000) throw new HttpError(400, "text is required (max 1000 chars)");
    const severity = (["info", "question", "warning"].includes(String(b.severity)) ? b.severity : "info") as "info" | "question" | "warning";
    let nodeId: string | null = null;
    if (b.nodeId) {
      if (!s.design.nodes.some((n) => n.id === b.nodeId)) throw new HttpError(404, `node '${b.nodeId}' is not on the canvas`);
      nodeId = b.nodeId;
    }
    const a = store.addAnnotation(s.id, nodeId, text, severity);
    store.addEvent(s.id, "annotation_added", { id: a.id, nodeId, severity });
    return c.json(a, 201);
  });

  app.post("/api/agent/sessions", async (c) => {
    const b = (await json(c)) as { problemId?: string; candidateId?: string; mode?: string };
    const p = problemOr404(String(b.problemId ?? ""));
    const mode = (b.mode ?? "interview") as SessionMode;
    if (!MODES.includes(mode)) throw new HttpError(400, `mode must be one of ${MODES.join(", ")}`);
    const s = store.createSession(randomUUID(), p.id, mode, b.candidateId ? String(b.candidateId).slice(0, 120) : null);
    const base = (opts.publicUrl ?? new URL(c.req.url).origin).replace(/\/$/, "");
    return c.json(
      { session: { id: s.id, problemId: p.id, mode: s.mode }, candidateUrl: `${base}/#/s/${s.id}`, embedUrl: `${base}/#/s/${s.id}?embed=1`, interviewerUrl: `${base}/#/interviewer/${s.id}` },
      201,
    );
  });

  app.post("/api/agent/sessions/:id/questions", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { text?: string; followUpIndex?: number; nodeId?: string };
    let followUpIndex: number | null = null;
    let text = String(b.text ?? "").trim();
    if (b.followUpIndex !== undefined && b.followUpIndex !== null) {
      const f = p.followUps[Number(b.followUpIndex)];
      if (!f) throw new HttpError(400, "unknown follow-up index");
      followUpIndex = Number(b.followUpIndex);
      if (!text) text = f.question;
    }
    if (!text || text.length > 1500) throw new HttpError(400, "question text is required (max 1500 chars)");
    let nodeId: string | null = null;
    if (b.nodeId) {
      if (!s.design.nodes.some((n) => n.id === b.nodeId)) throw new HttpError(404, `node '${b.nodeId}' is not on the canvas`);
      nodeId = b.nodeId;
    }
    const q = store.addQuestion(s.id, text, followUpIndex, nodeId);
    store.addEvent(s.id, "question_asked", { id: q.id, followUpIndex, nodeId });
    if (followUpIndex !== null) store.addEvent(s.id, "followup_asked", { index: followUpIndex, tier: p.followUps[followUpIndex].tier, question: text });
    return c.json(q, 201);
  });

  app.get("/api/agent/sessions/:id/questions", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    return c.json(store.listQuestions(s.id));
  });

  app.get("/api/agent/sessions/:id/answers", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    return c.json(store.listNewAnswers(s.id, Number(c.req.query("after") ?? 0) || 0));
  });

  app.get("/api/agent/sessions/:id/next-followup", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const asked = new Set(store.listEvents(s.id, 0, 5000, "followup_asked").map((e) => (e.payload as { index: number }).index));
    const next = p.followUps
      .map((f, index) => ({ ...f, index }))
      .filter((f) => !asked.has(f.index))
      .sort((a, b) => a.tier - b.tier || a.index - b.index)[0];
    return c.json({ followUp: next ?? null, askedCount: asked.size, total: p.followUps.length });
  });

  app.post("/api/agent/sessions/:id/followups", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { index?: number };
    const f = p.followUps[Number(b.index)];
    if (!f) throw new HttpError(400, "unknown follow-up index");
    store.addEvent(s.id, "followup_asked", { index: Number(b.index), tier: f.tier, question: f.question });
    return c.json({ ok: true });
  });

  app.post("/api/agent/sessions/:id/followups/:index/score", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const index = Number(c.req.param("index"));
    if (!p.followUps[index]) throw new HttpError(400, "unknown follow-up index");
    const b = (await json(c)) as { score?: number; notes?: string };
    const score = Number(b.score);
    if (!(score >= 0 && score <= 1)) throw new HttpError(400, "score must be between 0 and 1");
    store.addEvent(s.id, "followup_scored", { index, score, notes: String(b.notes ?? "").slice(0, 1000) });
    return c.json({ ok: true });
  });

  async function scoreReport(s: SessionRow, p: Problem) {
    const ev = await runEvaluation(s, p);
    const latest = new Map<number, number>();
    for (const e of store.listEvents(s.id, 0, 5000, "followup_scored")) {
      const pl = e.payload as { index: number; score: number };
      latest.set(pl.index, pl.score);
    }
    const scores = [...latest.values()];
    return {
      design: ev,
      followUps: { scored: scores.length, average: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null },
    };
  }

  app.get("/api/agent/sessions/:id/score", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    return c.json(await scoreReport(s, p));
  });

  // The same grade, counting what the candidate said aloud. The transcript joins the written notes for
  // this one grading; the saved design is not touched.
  app.post("/api/agent/sessions/:id/score", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { transcript?: unknown };
    const said = typeof b.transcript === "string" ? b.transcript.trim() : "";
    if (!said) return c.json(await scoreReport(s, p));
    const notes = [s.design.sections.notes?.trim(), `Said during the interview:\n${said}`].filter(Boolean).join("\n\n");
    const design = { ...s.design, sections: { ...s.design.sections, notes: notes.slice(0, MAX_GRADED_NOTES) } };
    return c.json(await scoreReport({ ...s, design }, p));
  });

  /* ---------- static web app ---------- */

  app.all("/api/*", (c) => c.json({ error: "not found" }, 404));

  if (opts.webDist && existsSync(join(opts.webDist, "index.html"))) {
    const rel = relative(process.cwd(), resolve(opts.webDist)) || ".";
    app.use("/*", serveStatic({ root: rel }));
    app.get("*", serveStatic({ root: rel, path: "index.html" }));
  } else {
    app.get("/", (c) =>
      c.text("System Design Canvas API is running. Build the web app (npm run build) to serve it here, or run `npm run dev`.\n"),
    );
  }

  return app;
}

/** Tool definitions an LLM interviewer agent can be given; each maps to one endpoint above. */
export const AGENT_TOOLS = [
  {
    name: "get_problem",
    description: "Fetch the full problem including reference solution, rubric, clarifying-question answers, tiered follow-ups and red flags.",
    method: "GET",
    path: "/api/agent/problems/{problemId}",
    input_schema: { type: "object", properties: { problemId: { type: "string" } }, required: ["problemId"] },
  },
  {
    name: "read_design",
    description: "Read the candidate's current canvas as plain text (components, connections, written answers).",
    method: "GET",
    path: "/api/agent/sessions/{sessionId}/design/text",
    input_schema: { type: "object", properties: { sessionId: { type: "string" } }, required: ["sessionId"] },
  },
  {
    name: "read_events",
    description: "Read the candidate's activity log (components added/removed, edges, notes, hints, follow-ups) after an event id.",
    method: "GET",
    path: "/api/agent/sessions/{sessionId}/events?after={afterId}&type={type}",
    input_schema: {
      type: "object",
      properties: { sessionId: { type: "string" }, afterId: { type: "integer" }, type: { type: "string" } },
      required: ["sessionId"],
    },
  },
  {
    name: "annotate_design",
    description: "Highlight a component on the candidate's canvas with a note or question (appears live for the candidate).",
    method: "POST",
    path: "/api/agent/sessions/{sessionId}/annotations",
    input_schema: {
      type: "object",
      properties: {
        sessionId: { type: "string" },
        nodeId: { type: "string" },
        text: { type: "string" },
        severity: { type: "string", enum: ["info", "question", "warning"] },
      },
      required: ["sessionId", "text"],
    },
  },
  {
    name: "next_followup",
    description: "Get the next un-asked follow-up question (escalating tiers 1 to 3) with the points a good answer should contain.",
    method: "GET",
    path: "/api/agent/sessions/{sessionId}/next-followup",
    input_schema: { type: "object", properties: { sessionId: { type: "string" } }, required: ["sessionId"] },
  },
  {
    name: "mark_followup_asked",
    description: "Record that a follow-up was asked so it is not repeated.",
    method: "POST",
    path: "/api/agent/sessions/{sessionId}/followups",
    input_schema: { type: "object", properties: { sessionId: { type: "string" }, index: { type: "integer" } }, required: ["sessionId", "index"] },
  },
  {
    name: "ask_question",
    description:
      "Push a question to the candidate's screen (shown in their Interview tab with an answer box). Pass followUpIndex to ask one of the prepared follow-ups, or free text, optionally pinned to a component with nodeId.",
    method: "POST",
    path: "/api/agent/sessions/{sessionId}/questions",
    input_schema: {
      type: "object",
      properties: { sessionId: { type: "string" }, text: { type: "string" }, followUpIndex: { type: "integer" }, nodeId: { type: "string" } },
      required: ["sessionId"],
    },
  },
  {
    name: "read_answers",
    description: "Read the candidate's typed answers to the questions you asked; poll with after=<last answer id>.",
    method: "GET",
    path: "/api/agent/sessions/{sessionId}/answers?after={afterId}",
    input_schema: { type: "object", properties: { sessionId: { type: "string" }, afterId: { type: "integer" } }, required: ["sessionId"] },
  },
  {
    name: "create_interview_session",
    description: "Create an interview session for a problem; returns the candidate link, an embeddable link and the interviewer console link.",
    method: "POST",
    path: "/api/agent/sessions",
    input_schema: { type: "object", properties: { problemId: { type: "string" }, candidateId: { type: "string" } }, required: ["problemId"] },
  },
  {
    name: "score_followup",
    description: "Record a 0 to 1 score and notes for the candidate's answer to a follow-up.",
    method: "POST",
    path: "/api/agent/sessions/{sessionId}/followups/{index}/score",
    input_schema: {
      type: "object",
      properties: { sessionId: { type: "string" }, index: { type: "integer" }, score: { type: "number" }, notes: { type: "string" } },
      required: ["sessionId", "index", "score"],
    },
  },
  {
    name: "score_so_far",
    description: "Evaluate the current design against the rubric (not persisted) and summarize follow-up scores.",
    method: "GET",
    path: "/api/agent/sessions/{sessionId}/score",
    input_schema: { type: "object", properties: { sessionId: { type: "string" } }, required: ["sessionId"] },
  },
] as const;

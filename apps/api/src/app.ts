import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { existsSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { Hono, type Context } from "hono";
import { cors } from "hono/cors";
import { serveStatic } from "@hono/node-server/serve-static";
import {
  DesignSchema,
  PHASES,
  PHASE_INFO,
  EARLY_FINISH_MS,
  buildVisionPrompt,
  confirmationLevel,
  designF1,
  parseVisionResponse,
  followUpProbe,
  phraseProbe,
  type ProbeContext,
  type TextWriter,
  ESTIMATE_NUDGE_MS,
  classifyAddressed,
  designToText,
  isAnnotation,
  escalationFor,
  evaluate,
  evaluateRules,
  failureTargets,
  findingKey,
  interviewerView,
  interviewItemOf,
  compareDesigns,
  describeChange,
  phaseIndex,
  parseQuantities,
  planProbes,
  problemTextOf,
  type FindingLogEntry,
  type DesignFinding,
  type Phase,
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
import { SyncHub } from "./sync";
import { sniffImage, type VisionReader } from "./vision";

export interface AppOptions {
  bank: Bank;
  store: Store;
  grader: LlmGrader;
  /** Puts probes in natural words and follows up on replies. Null or absent: rule wording only. */
  probeWriter?: TextWriter | null;
  /** Reads photos of diagrams into drafts. Null or absent: the photo path says so and the canvas stays the way in. */
  visionReader?: VisionReader | null;
  interviewerToken: string;
  /** The rubric round type M06 should score a design round under, once its scorer has one. Absent: recorded, not scored. */
  interviewRubricRoundType?: string | null;
  /** Absolute path to the built web app (apps/web/dist). Served if it exists. */
  webDist?: string | null;
  corsOrigins?: string[];
  /** Public base URL used when minting candidate/interviewer links (default: the request's origin). */
  publicUrl?: string;
  /** Clock for round timings (milliseconds). Tests replace it. */
  now?: () => number;
}

export const MAX_EVALUATIONS_PER_SESSION = 30;
const MODES: SessionMode[] = ["practice", "timed", "interview"];

class HttpError extends Error {
  constructor(
    public status: 400 | 401 | 403 | 404 | 409 | 413 | 422 | 429 | 502 | 503,
    message: string,
  ) {
    super(message);
  }
}

const digest = (s: string) => createHash("sha256").update(s).digest();

export function createApp(opts: AppOptions) {
  const { bank, store, grader } = opts;
  const app = new Hono();
  const nowMs = () => (opts.now ? opts.now() : Date.now());

  if (opts.corsOrigins?.length) {
    app.use("/api/*", cors({ origin: opts.corsOrigins, allowHeaders: ["Content-Type", "Authorization"], allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"] }));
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

  /* ---------- phases (spec FR-8.4): derived from the event log, so no schema change ---------- */

  function phaseTimeline(s: SessionRow): Array<{ phase: Phase; enteredAt: string }> {
    const tl: Array<{ phase: Phase; enteredAt: string }> = [{ phase: "clarify", enteredAt: s.createdAt }];
    for (const ev of store.listEvents(s.id, 0, 5000, "phase_changed")) {
      const ph = (ev.payload as { phase?: string }).phase as Phase;
      if (PHASES.includes(ph)) tl.push({ phase: ph, enteredAt: ev.ts });
    }
    return tl;
  }
  const currentPhase = (s: SessionRow): Phase => phaseTimeline(s).at(-1)!.phase;

  /** Set when this session was started from another one's design to practise only the failures phase. */
  function drillOf(s: SessionRow): string | null {
    const ev = store.listEvents(s.id, 0, 5, "drill_started")[0];
    return ev ? ((ev.payload as { of?: string }).of ?? null) : null;
  }

  /* ---------- round mechanics: nudges, scale event, escalation, proactive tracking ---------- */

  const hasNudge = (s: SessionRow, kind: string) => store.listEvents(s.id, 0, 5000, "nudge").some((e) => (e.payload as { kind?: string }).kind === kind);
  const addNudge = (s: SessionRow, kind: string, text: string) => {
    if (!hasNudge(s, kind)) store.addEvent(s.id, "nudge", { kind, text });
  };
  const nudgesOf = (s: SessionRow) =>
    store.listEvents(s.id, 0, 5000, "nudge").map((e) => ({ id: e.id, ts: e.ts, kind: (e.payload as { kind: string }).kind, text: (e.payload as { text: string }).text }));

  /** What the round says on entering a phase (spec 6.3). The estimate phase waits on a timer instead, see ensureNudges. */
  function onPhaseEntered(s: SessionRow, p: Problem, phase: Phase) {
    if (drillOf(s)) return;
    const fresh = store.getSession(s.id)!;
    if (phase === "scale") addNudge(fresh, "scale_event", "Scale event: traffic just grew tenfold. Which part of your design breaks first, and what do you change?");
    if (phase === "failures") {
      const names = failureTargets(fresh.design, 2).map((n) => n.label || n.type.replace(/_/g, " "));
      if (names.length) addNudge(fresh, "failure_targets", `Failures: say what happens when each of these dies: ${names.join(" and ")}.`);
    }
  }

  /** Time-based nudges. Called when the student's session is read, so it needs no scheduler. */
  function ensureNudges(s: SessionRow) {
    if (drillOf(s)) return;
    const tl = phaseTimeline(s);
    const cur = tl.at(-1)!;
    if (cur.phase === "estimate" && nowMs() - Date.parse(cur.enteredAt) >= ESTIMATE_NUDGE_MS && parseQuantities(s.design.sections.estimation).length === 0) {
      addNudge(s, "estimate_quantities", "You are in the estimate phase and no numbers are written yet. Roughly how many requests per second, and how much storage? Put the arithmetic in the Write-up tab.");
    }
  }

  /** Log findings as they appear and disappear, so "fixed before being asked" can be told from "fixed when asked" (EC-8.12). */
  function trackFindings(s: SessionRow, p: Problem, next: Design) {
    if (drillOf(s)) return;
    const real = (d: Design) => d.nodes.some((n) => n.type !== "text" && n.type !== "note" && n.type !== "frame");
    if (!real(next)) return;
    const text = problemTextOf(p);
    const key = (f: { ruleId: string; nodeIds: string[] }) => findingKey(f);
    const before = new Map(evaluateRules(s.design, { phase: "failures", problemText: text }).map((f) => [key(f), f]));
    const after = new Map(evaluateRules(next, { phase: "failures", problemText: text }).map((f) => [key(f), f]));
    const at = currentPhase(s);
    const payload = (k: string, f: DesignFinding) => ({ key: k, ruleId: f.ruleId, statement: f.statement, phaseRequired: f.phaseRequired, phaseAt: at });
    // before the first component there is nothing to compare against: the empty board is not "open findings"
    const hadReal = real(s.design);
    for (const [k, f] of after) if (!before.has(k) || !hadReal) store.addEvent(s.id, "finding_opened", payload(k, f));
    if (hadReal) for (const [k, f] of before) if (!after.has(k)) store.addEvent(s.id, "finding_closed", payload(k, f));
  }

  /* ---------- LLM probe phrasing and follow-up (FR-8.7) ---------- */

  const MAX_FOLLOWUPS_PER_SESSION = 6;
  const WRITER_TIMEOUT_MS = 8000;
  const writer: TextWriter | null = opts.probeWriter
    ? {
        name: opts.probeWriter.name,
        write: (sys, user) =>
          Promise.race([
            opts.probeWriter!.write(sys, user),
            new Promise<string>((_, rej) => setTimeout(() => rej(new Error(`no reply in ${WRITER_TIMEOUT_MS / 1000}s`)), WRITER_TIMEOUT_MS).unref?.()),
          ]),
      }
    : null;
  const warnWriter = (e: Error) => console.warn(`[probe] ${opts.probeWriter?.name} failed, used rule wording: ${e.message}`);

  function probeContext(s: SessionRow, p: Problem, f: { statement: string; probe: string; nodeIds: string[] }): ProbeContext {
    const label = (id: string) => s.design.nodes.find((n) => n.id === id)?.label || id;
    return {
      problemTitle: p.title,
      problemSummary: p.statement.prompt,
      statement: f.statement,
      ruleProbe: f.probe,
      components: f.nodeIds.map(label),
      designText: designToText(s.design, bank.label),
    };
  }

  /** The probe a question came from, if it came from one: the rule finding is rebuilt from the design as it is now. */
  function probeOfQuestion(s: SessionRow, qid: number) {
    return store.listEvents(s.id, 0, 5000, "probe_asked").find((e) => (e.payload as { questionId?: number }).questionId === qid);
  }

  function addressedFor(s: SessionRow) {
    const log: FindingLogEntry[] = [];
    for (const e of store.listEvents(s.id, 0, 5000)) {
      const ts = Date.parse(e.ts);
      const pl = e.payload as Record<string, never>;
      if (e.type === "finding_opened") log.push({ kind: "opened", ts, ...(pl as object) } as FindingLogEntry);
      else if (e.type === "finding_closed") log.push({ kind: "closed", ts, ...(pl as object) } as FindingLogEntry);
      else if (e.type === "probe_asked") log.push({ kind: "probed", ruleId: String((pl as { ruleId?: string }).ruleId), ts });
    }
    return classifyAddressed(log);
  }

  function findingsFor(s: SessionRow, p: Problem, phase: Phase) {
    const findings = evaluateRules(s.design, { phase, problemText: problemTextOf(p) });
    return { findings, plan: planProbes(findings, s.design.nodes.length) };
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
      phase: currentPhase(s),
      phaseTimeline: phaseTimeline(s),
      drillOf: drillOf(s),
      nudges: nudgesOf(s),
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
    hub.flush(c.req.param("id"));
    const { s, p } = sessionOr404(c.req.param("id"));
    ensureNudges(s);
    return c.json(publicSession(s, p));
  });

  const removeSession = (id: string) => {
    hub.drop(id);
    return store.deleteSession(id);
  };

  /** A student removes a practice they started: the design, answers, scores and history, for good. */
  app.delete("/api/sessions/:id", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    if (s.mode === "interview") throw new HttpError(403, "this belongs to an interview; delete it where the interview is kept");
    removeSession(s.id);
    return c.json({ ok: true });
  });

  /** The one way a design is saved, whether it came over REST or from the live-sync document. */
  function saveDesignFor(s: SessionRow, p: Problem, design: Design): number {
    checkDesign(design, p);
    const events = diffDesign(s.design, design, bank.label);
    trackFindings(s, p, design);
    store.saveDesign(s.id, design);
    for (const e of events) store.addEvent(s.id, e.type, e.payload);
    return events.length;
  }

  /** Live sync (FR-8.11). The hub is attached to the HTTP server by server.ts. */
  const hub = new SyncHub(
    {
      load: (id) => {
        const s = store.getSession(id);
        return s ? { design: s.design, state: store.loadYState(id) } : null;
      },
      persist: (id, design) => {
        const s = store.getSession(id)!;
        saveDesignFor(s, problemOr404(s.problemId), design);
      },
      saveState: (id, state) => store.saveYState(id, state),
    },
    { allowedOrigins: opts.corsOrigins, log: (m) => console.warn(m) },
  );

  app.put("/api/sessions/:id/design", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    hub.flush(s.id);
    const parsed = DesignSchema.safeParse(await json(c));
    if (!parsed.success) {
      const i = parsed.error.issues[0];
      throw new HttpError(422, `invalid design: ${i.path.join(".") || "<root>"} ${i.message}`);
    }
    const changes = saveDesignFor(store.getSession(s.id)!, p, parsed.data);
    hub.applyRest(s.id, parsed.data);
    return c.json({ ok: true, updatedAt: new Date().toISOString(), changes });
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
    const { s, p } = sessionOr404(c.req.param("id"));
    const q = store.getQuestion(s.id, Number(c.req.param("qid")));
    if (!q) throw new HttpError(404, "question not found");
    const b = (await json(c)) as { text?: string };
    const text = String(b.text ?? "").trim();
    if (!text || text.length > 4000) throw new HttpError(400, "answer text is required (max 4000 chars)");
    if (q.answers.length >= 20) throw new HttpError(429, "too many answers to this question");
    const a = store.addAnswer(s.id, q.id, text);
    store.addEvent(s.id, "answer_submitted", { questionId: q.id, chars: text.length });

    // One follow-up at most per probe, a few per session: the model reads the reply and either stops or digs in.
    let followUp: ReturnType<typeof store.addQuestion> | null = null;
    const origin = writer ? probeOfQuestion(s, q.id) : undefined;
    if (writer && origin) {
      const op = origin.payload as { ruleId: string; nodeIds: string[]; depth?: number };
      const used = store.listEvents(s.id, 0, 5000, "probe_followup").length;
      if ((op.depth ?? 0) === 0 && q.answers.length === 0 && used < MAX_FOLLOWUPS_PER_SESSION) {
        const finding = findingsFor(s, p, "failures").findings.find((f) => f.ruleId === op.ruleId);
        const ctx = probeContext(s, p, finding ?? { statement: `A question about ${op.ruleId.replace(/_/g, " ")}`, probe: q.text, nodeIds: op.nodeIds });
        const next = await followUpProbe(writer, ctx, { question: q.text, answer: text }, warnWriter);
        if (next) {
          followUp = store.addQuestion(s.id, next, null, q.nodeId);
          store.addEvent(s.id, "probe_asked", { ruleId: op.ruleId, nodeIds: op.nodeIds, questionId: followUp.id, llm: true, depth: 1 });
          store.addEvent(s.id, "probe_followup", { fromQuestionId: q.id, questionId: followUp.id });
        }
      }
    }
    return c.json({ ...a, followUp }, 201);
  });

  app.post("/api/sessions/:id/evaluate", async (c) => {
    hub.flush(c.req.param("id"));
    const { s, p } = sessionOr404(c.req.param("id"));
    if (s.evaluationCount >= MAX_EVALUATIONS_PER_SESSION) {
      throw new HttpError(429, `evaluation limit (${MAX_EVALUATIONS_PER_SESSION}) reached for this session`);
    }
    const firstTime = s.evaluationCount === 0;
    const ev = await runEvaluation(s, p);
    store.saveEvaluation(s.id, ev);
    // EC-8.8: finished within eight minutes, so the round adds a requirement instead of ending
    if (firstTime && !drillOf(s) && nowMs() - Date.parse(s.createdAt) < EARLY_FINISH_MS) addNudge(s, "escalation", escalationFor(p.id));
    store.addEvent(s.id, "evaluated", { total: ev.total, mode: ev.llm.mode });
    return c.json(ev);
  });

  app.get("/api/sessions/:id/review", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    if (!s.evaluation) throw new HttpError(403, "evaluate your design first; the reference answer unlocks after your first submission");
    store.addEvent(s.id, "reference_opened", {});
    return c.json({ ...reviewView(p), referenceDesign: referenceAsDesign(p) });
  });

  /**
   * "Your design, reviewed" (spec 2.5). Judges the finished design, so every phase's rules are in play.
   * Separate from /review: reading it does not count as opening the reference answer.
   */
  app.get("/api/sessions/:id/report", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    if (!s.evaluation) throw new HttpError(403, "evaluate your design first");
    const { findings, plan } = findingsFor(s, p, "failures");
    const real = s.design.nodes.filter((n) => n.type !== "text" && n.type !== "note" && n.type !== "frame");
    return c.json({
      findings: plan.probes,
      alsoNoticed: plan.secondary,
      total: findings.length,
      // EC-8.1: designing out loud is fine. Noted, never penalised.
      usedCanvas: real.length > 0,
      canDrill: real.length >= 2,
      // EC-8.12: fixing something before anyone asked is the senior behaviour, so say so
      addressed: addressedFor(s).filter((a) => a.status !== "open"),
    });
  });

  /* ---------- photo to design (FR-8.8). The draft is kept apart from the session's design: only confirm writes it. ---------- */

  const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
  const MAX_PHOTOS_PER_SESSION = 5;
  const VISION_TIMEOUT_MS = 60_000;

  const paletteFor = () => bank.components.filter((c) => c.category !== "annotation" || c.type === "note");
  const draftView = (d: NonNullable<ReturnType<typeof store.getVisionDraft>>) => ({
    draftId: d.id,
    status: d.status,
    design: d.draft.design,
    confidence: d.draft.confidence,
    confirmation: confirmationLevel(d.draft.confidence),
    issues: d.draft.issues,
    uncertainNodeIds: d.draft.uncertainNodeIds,
  });

  app.get("/api/meta/vision", (c) => c.json({ available: !!opts.visionReader, maxBytes: MAX_PHOTO_BYTES }));

  app.post("/api/sessions/:id/vision", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    if (!opts.visionReader) throw new HttpError(503, "Reading photos is not set up on this server. Draw the design on the canvas instead.");
    if (Number(c.req.header("content-length") ?? 0) > MAX_PHOTO_BYTES * 1.5) throw new HttpError(413, "that photo is too large (5 MB at most)");
    if (store.countVisionDrafts(s.id) >= MAX_PHOTOS_PER_SESSION) throw new HttpError(429, `photo limit (${MAX_PHOTOS_PER_SESSION}) reached for this session`);
    const b = (await json(c)) as { image?: string };
    const b64 = String(b.image ?? "").replace(/^data:[^;]+;base64,/, "");
    if (!b64 || !/^[A-Za-z0-9+/=\s]+$/.test(b64)) throw new HttpError(400, "image must be base64 data");
    const bytes = Buffer.from(b64, "base64");
    if (bytes.length > MAX_PHOTO_BYTES) throw new HttpError(413, "that photo is too large (5 MB at most)");
    const mediaType = sniffImage(bytes);
    if (!mediaType) throw new HttpError(400, "that is not a PNG, JPEG or WebP image");

    let raw: string;
    try {
      raw = await Promise.race([
        opts.visionReader.read({ mediaType, base64: bytes.toString("base64") }, buildVisionPrompt(paletteFor(), p.title)),
        new Promise<string>((_, rej) => setTimeout(() => rej(new Error("no reply in time")), VISION_TIMEOUT_MS).unref?.()),
      ]);
    } catch (e) {
      console.warn(`[vision] ${opts.visionReader.name} failed: ${(e as Error).message}`);
      throw new HttpError(502, "Couldn't read the photo. Draw it on the canvas instead.");
    }
    let parsed;
    try {
      parsed = parseVisionResponse(raw, paletteFor(), p.difficulty);
    } catch (e) {
      console.warn(`[vision] unusable reply: ${(e as Error).message}`);
      throw new HttpError(502, "Couldn't read the photo. Draw it on the canvas instead.");
    }
    const row = store.addVisionDraft(s.id, parsed);
    store.addEvent(s.id, "vision_uploaded", { draftId: row.id, confidence: parsed.confidence, nodes: parsed.design.nodes.length, edges: parsed.design.edges.length });
    return c.json(draftView(row), 201);
  });

  app.get("/api/sessions/:id/vision/:draftId", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    const d = store.getVisionDraft(s.id, Number(c.req.param("draftId")));
    if (!d) throw new HttpError(404, "draft not found");
    return c.json(draftView(d));
  });

  /** The only way a photo becomes a design: the student sends back the graph they checked and corrected (AC-8.1). */
  app.post("/api/sessions/:id/vision/:draftId/confirm", async (c) => {
    hub.flush(c.req.param("id"));
    const { s, p } = sessionOr404(c.req.param("id"));
    const d = store.getVisionDraft(s.id, Number(c.req.param("draftId")));
    if (!d) throw new HttpError(404, "draft not found");
    if (d.status !== "pending") throw new HttpError(409, `this draft was already ${d.status}`);
    const b = (await json(c)) as { design?: unknown };
    if (!b.design) throw new HttpError(400, "send the design you checked: { design }");
    const parsed = DesignSchema.safeParse(b.design);
    if (!parsed.success) {
      const i = parsed.error.issues[0];
      throw new HttpError(422, `invalid design: ${i.path.join(".") || "<root>"} ${i.message}`);
    }
    if (!parsed.data.nodes.some((n) => n.type !== "text" && n.type !== "note" && n.type !== "frame")) throw new HttpError(422, "add at least one component before confirming");
    // keep the write-up they already have; a photo replaces the drawing only
    const next: Design = { ...parsed.data, sections: s.design.sections };
    saveDesignFor(s, p, next);
    hub.applyRest(s.id, next);
    store.setVisionStatus(d.id, "confirmed");
    const fix = designF1(d.draft.design, next);
    store.addEvent(s.id, "vision_confirmed", {
      draftId: d.id,
      confidence: d.draft.confidence,
      draftNodes: d.draft.design.nodes.length,
      finalNodes: next.nodes.length,
      // how much the student had to change: the closer to 1, the better the reader did
      agreementWithDraft: Number(fix.overall.toFixed(3)),
    });
    return c.json({ ok: true, agreementWithDraft: fix.overall });
  });

  app.post("/api/sessions/:id/vision/:draftId/discard", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    const d = store.getVisionDraft(s.id, Number(c.req.param("draftId")));
    if (!d) throw new HttpError(404, "draft not found");
    if (d.status === "pending") {
      store.setVisionStatus(d.id, "discarded");
      store.addEvent(s.id, "vision_discarded", { draftId: d.id });
    }
    return c.json({ ok: true });
  });

  /** The design as it stood at the end of each phase. */
  app.get("/api/sessions/:id/snapshots", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    return c.json(store.listSnapshots(s.id).map((x) => ({ ...x, nodes: x.design.nodes.length })));
  });

  app.get("/api/sessions/:id/phase", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    return c.json({ phase: currentPhase(s), timeline: phaseTimeline(s), info: PHASE_INFO });
  });

  /** A student may move forward, never back: the phases are a process, not a menu (spec 6.3). */
  app.post("/api/sessions/:id/phase", async (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { phase?: string };
    const next = String(b.phase) as Phase;
    if (!PHASES.includes(next)) throw new HttpError(400, `phase must be one of ${PHASES.join(", ")}`);
    const now = currentPhase(s);
    if (phaseIndex(next) <= phaseIndex(now)) throw new HttpError(409, `already in the ${now} phase; phases only move forward`);
    hub.flush(s.id);
    if (!drillOf(s)) store.addSnapshot(s.id, now, store.getSession(s.id)!.design);
    store.addEvent(s.id, "phase_changed", { phase: next, from: now });
    onPhaseEntered(s, problemOr404(s.problemId), next);
    return c.json({ phase: next, timeline: phaseTimeline(store.getSession(s.id)!) });
  });

  /** The student's own design, to keep (spec FR-8.13). PNG is drawn in the browser from the same data. */
  app.get("/api/sessions/:id/export", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    c.header("Content-Disposition", `attachment; filename="${p.id}-design.json"`);
    return c.json({ problem: { id: p.id, title: p.title }, exportedAt: new Date().toISOString(), phases: phaseTimeline(s), design: s.design });
  });

  /**
   * Failure-mode drill (spec FR-8.12): the same design, replayed with only the failures phase.
   * Starts a fresh practice session so the original round and its score are untouched.
   */
  app.post("/api/sessions/:id/drill", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    if (s.design.nodes.filter((n) => n.type !== "text" && n.type !== "note" && n.type !== "frame").length < 2) {
      throw new HttpError(409, "draw at least two components before running a failure drill");
    }
    const d = store.createSession(randomUUID(), p.id, "practice", s.candidateId);
    store.saveDesign(d.id, s.design);
    store.addEvent(d.id, "drill_started", { of: s.id });
    store.addEvent(d.id, "phase_changed", { phase: "failures", from: "clarify" });
    return c.json(publicSession(store.getSession(d.id)!, p), 201);
  });

  /** What a drill asks: the components most exposed to failure, each with one question. */
  app.get("/api/sessions/:id/drill", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    if (!drillOf(s)) throw new HttpError(404, "this session is not a failure drill");
    const { findings } = findingsFor(s, bank.byId.get(s.problemId)!, "failures");
    const targets = failureTargets(s.design, 2).map((n) => {
      const f = findings.find((x) => x.nodeIds.includes(n.id) && x.ruleId === "spof");
      return { nodeId: n.id, label: n.label || n.type, question: f?.probe ?? `Suppose ${n.label || n.type} dies right now. What do users see, and how do you recover?` };
    });
    return c.json({ of: drillOf(s), targets });
  });

  /* ---------- interviewer / agent API (bearer token) ---------- */

  app.use("/api/agent/*", async (c, next) => {
    requireInterviewer(c);
    await next();
  });

  app.get("/api/agent/tools", (c) => c.json(AGENT_TOOLS));

  app.get("/api/agent/problems/:id", (c) => c.json(interviewerView(problemOr404(c.req.param("id")))));

  /** The problem as the Mock Interview Engine's own question shape (M06 `Item`), so M06 needs no knowledge of ours. */
  app.get("/api/agent/problems/:id/interview-item", (c) =>
    c.json(interviewItemOf(problemOr404(c.req.param("id")), { rubricRoundType: opts.interviewRubricRoundType ?? null })),
  );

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

  /** Settings' "Delete everything", this module's part. The host system (M06) opened these rooms, so it asks. */
  app.delete("/api/agent/candidates/:candidateId", (c) => {
    const ids = store.sessionIdsOf(c.req.param("candidateId"));
    return c.json({ module: "M08", deleted: { sessions: ids.filter(removeSession).length } });
  });

  app.get("/api/agent/sessions/:id", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    return c.json({ ...publicSession(s, p), problem: { id: p.id, title: p.title, difficulty: p.difficulty } });
  });

  /**
   * Everything the Mock Interview Engine needs from a finished or running design round, in one call: the
   * design as text, the write-up, how it grew phase by phase, and (with `?score=1`) the evaluation. Scoring
   * may call the grader, so it is opt-in.
   */
  app.get("/api/agent/sessions/:id/handoff", async (c) => {
    hub.flush(c.req.param("id"));
    const { s, p } = sessionOr404(c.req.param("id"));
    const snaps = store.listSnapshots(s.id);
    let prev: Design | null = null;
    const evolution = snaps.map((x) => {
      const changes = describeChange(compareDesigns(prev, x.design));
      prev = x.design;
      return { phase: x.phase, at: x.ts, components: x.design.nodes.filter((n) => !isAnnotation(n.type)).length, changes };
    });
    const body: Record<string, unknown> = {
      sessionId: s.id,
      problemId: p.id,
      phase: currentPhase(s),
      components: s.design.nodes.filter((n) => !isAnnotation(n.type)).length,
      arrows: s.design.edges.length,
      designText: designToText(s.design, bank.label),
      sections: s.design.sections,
      evolution,
      sinceLastPhase: describeChange(compareDesigns(prev, s.design)),
    };
    if (c.req.query("score") === "1") body.evaluation = await runEvaluation(s, p);
    return c.json(body);
  });

  app.get("/api/agent/sessions/:id/design/text", (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    return c.text(designToText(s.design, bank.label));
  });

  /** Rule output for the current phase (spec 6.5). `?phase=` previews a later phase. */
  app.get("/api/agent/sessions/:id/findings", (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const asked = c.req.query("phase");
    if (asked && !PHASES.includes(asked as Phase)) throw new HttpError(400, `phase must be one of ${PHASES.join(", ")}`);
    const phase = (asked as Phase | undefined) ?? currentPhase(s);
    const { findings, plan } = findingsFor(s, p, phase);
    const askedBefore = new Set(store.listQuestions(s.id).map((q) => q.text));
    return c.json({
      phase,
      total: findings.length,
      probes: plan.probes.map((f) => ({ ...f, alreadyAsked: askedBefore.has(f.probe) })),
      secondary: plan.secondary,
      truncated: plan.truncated,
      failureTargets: phase === "failures" ? failureTargets(s.design, 2).map((n) => ({ nodeId: n.id, label: n.label })) : [],
    });
  });

  /** Ask the student a rule-generated probe. The wording is fixed by the rule, so it is always specific and correct. */
  app.post("/api/agent/sessions/:id/probe", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { ruleId?: string; nodeId?: string };
    const { findings } = findingsFor(s, p, currentPhase(s));
    const f = findings.find((x) => x.ruleId === b.ruleId && (!b.nodeId || x.nodeIds.includes(b.nodeId)));
    if (!f) throw new HttpError(404, "no such finding at the current phase");
    const phrased = await phraseProbe(writer, probeContext(s, p, f), warnWriter);
    const q = store.addQuestion(s.id, phrased.text, null, f.nodeIds[0] ?? null);
    store.addEvent(s.id, "probe_asked", { ruleId: f.ruleId, nodeIds: f.nodeIds, questionId: q.id, llm: phrased.llm, depth: 0 });
    return c.json({ question: q, finding: f as DesignFinding, phrasedBy: phrased.llm ? writer?.name ?? "llm" : "rule" }, 201);
  });

  app.post("/api/agent/sessions/:id/phase", async (c) => {
    const { s } = sessionOr404(c.req.param("id"));
    const b = (await json(c)) as { phase?: string };
    const next = String(b.phase) as Phase;
    if (!PHASES.includes(next)) throw new HttpError(400, `phase must be one of ${PHASES.join(", ")}`);
    const now = currentPhase(s);
    if (next === now) throw new HttpError(409, `already in the ${now} phase`);
    hub.flush(s.id);
    if (!drillOf(s)) store.addSnapshot(s.id, now, store.getSession(s.id)!.design);
    store.addEvent(s.id, "phase_changed", { phase: next, from: now, by: "interviewer" });
    onPhaseEntered(s, problemOr404(s.problemId), next);
    return c.json({ phase: next, timeline: phaseTimeline(store.getSession(s.id)!) });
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

  app.get("/api/agent/sessions/:id/score", async (c) => {
    const { s, p } = sessionOr404(c.req.param("id"));
    const ev = await runEvaluation(s, p);
    const latest = new Map<number, number>();
    for (const e of store.listEvents(s.id, 0, 5000, "followup_scored")) {
      const pl = e.payload as { index: number; score: number };
      latest.set(pl.index, pl.score);
    }
    const scores = [...latest.values()];
    return c.json({
      design: ev,
      followUps: { scored: scores.length, average: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null },
    });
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

  return Object.assign(app, { hub });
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
    name: "get_findings",
    description:
      "Deterministic design findings for the round's current phase (or ?phase=): at most one per component, most severe first, each with a ready-to-ask probe. Rules cannot fire before their phase.",
    method: "GET",
    path: "/api/agent/sessions/{sessionId}/findings?phase={phase}",
    input_schema: { type: "object", properties: { sessionId: { type: "string" }, phase: { type: "string", enum: ["clarify", "estimate", "design", "scale", "failures"] } }, required: ["sessionId"] },
  },
  {
    name: "ask_probe",
    description: "Push one finding's probe to the candidate as a question, pinned to its component. Use get_findings first.",
    method: "POST",
    path: "/api/agent/sessions/{sessionId}/probe",
    input_schema: { type: "object", properties: { sessionId: { type: "string" }, ruleId: { type: "string" }, nodeId: { type: "string" } }, required: ["sessionId", "ruleId"] },
  },
  {
    name: "set_phase",
    description: "Move the round to a phase: clarify, estimate, design, scale or failures.",
    method: "POST",
    path: "/api/agent/sessions/{sessionId}/phase",
    input_schema: { type: "object", properties: { sessionId: { type: "string" }, phase: { type: "string", enum: ["clarify", "estimate", "design", "scale", "failures"] } }, required: ["sessionId", "phase"] },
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

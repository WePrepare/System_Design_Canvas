import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { emptyDesign, type Design, type Evaluation } from "@sdc/core";

export type SessionMode = "practice" | "timed" | "interview";

export interface SessionRow {
  id: string;
  problemId: string;
  mode: SessionMode;
  candidateId: string | null;
  createdAt: string;
  updatedAt: string;
  design: Design;
  hintsUsed: number;
  evaluationCount: number;
  evaluation: Evaluation | null;
}

export interface EventRow {
  id: number;
  sessionId: string;
  ts: string;
  type: string;
  payload: unknown;
}

export interface AnswerRow {
  id: number;
  questionId: number;
  ts: string;
  text: string;
}

export interface QuestionRow {
  id: number;
  sessionId: string;
  ts: string;
  text: string;
  followUpIndex: number | null;
  nodeId: string | null;
  answers: AnswerRow[];
}

export interface AnnotationRow {
  id: number;
  sessionId: string;
  ts: string;
  nodeId: string | null;
  text: string;
  severity: "info" | "question" | "warning";
}

type Raw = Record<string, unknown>;

export interface VisionDraftRow {
  id: number;
  sessionId: string;
  ts: string;
  status: "pending" | "confirmed" | "discarded";
  draft: { design: Design; confidence: number; issues: string[]; uncertainNodeIds: string[] };
}

export class Store {
  readonly db: DatabaseSync;

  constructor(path: string) {
    if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
    this.db = new DatabaseSync(path);
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA foreign_keys = ON;
      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        problem_id TEXT NOT NULL,
        mode TEXT NOT NULL,
        candidate_id TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        design_json TEXT NOT NULL,
        hints_used INTEGER NOT NULL DEFAULT 0,
        evaluation_count INTEGER NOT NULL DEFAULT 0,
        evaluation_json TEXT
      );
      CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
        ts TEXT NOT NULL,
        type TEXT NOT NULL,
        payload_json TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_events_session ON events(session_id, id);
      CREATE TABLE IF NOT EXISTS annotations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
        ts TEXT NOT NULL,
        node_id TEXT,
        text TEXT NOT NULL,
        severity TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_annotations_session ON annotations(session_id, id);
      CREATE TABLE IF NOT EXISTS questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
        ts TEXT NOT NULL,
        text TEXT NOT NULL,
        follow_up_index INTEGER,
        node_id TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_questions_session ON questions(session_id, id);
      CREATE TABLE IF NOT EXISTS answers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
        session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
        ts TEXT NOT NULL,
        text TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_answers_session ON answers(session_id, id);
      CREATE TABLE IF NOT EXISTS ydocs (
        session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,
        state BLOB NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
        ts TEXT NOT NULL,
        phase TEXT NOT NULL,
        design_json TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_snapshots_session ON snapshots(session_id, id);
      CREATE TABLE IF NOT EXISTS vision_drafts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
        ts TEXT NOT NULL,
        status TEXT NOT NULL,
        confidence REAL NOT NULL,
        draft_json TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_vision_session ON vision_drafts(session_id, id);
    `);
  }

  close() {
    this.db.close();
  }

  private toSession(r: Raw): SessionRow {
    return {
      id: r.id as string,
      problemId: r.problem_id as string,
      mode: r.mode as SessionMode,
      candidateId: (r.candidate_id as string | null) ?? null,
      createdAt: r.created_at as string,
      updatedAt: r.updated_at as string,
      design: JSON.parse(r.design_json as string) as Design,
      hintsUsed: r.hints_used as number,
      evaluationCount: r.evaluation_count as number,
      evaluation: r.evaluation_json ? (JSON.parse(r.evaluation_json as string) as Evaluation) : null,
    };
  }

  createSession(id: string, problemId: string, mode: SessionMode, candidateId: string | null): SessionRow {
    const now = new Date().toISOString();
    this.db
      .prepare(
        "INSERT INTO sessions (id, problem_id, mode, candidate_id, created_at, updated_at, design_json) VALUES (?,?,?,?,?,?,?)",
      )
      .run(id, problemId, mode, candidateId, now, now, JSON.stringify(emptyDesign()));
    this.addEvent(id, "session_started", { problemId, mode, candidateId });
    return this.getSession(id)!;
  }

  getSession(id: string): SessionRow | null {
    const r = this.db.prepare("SELECT * FROM sessions WHERE id = ?").get(id) as Raw | undefined;
    return r ? this.toSession(r) : null;
  }

  /** Remove a session with everything recorded in it (the other tables follow it out). */
  deleteSession(id: string): boolean {
    return Number(this.db.prepare("DELETE FROM sessions WHERE id = ?").run(id).changes) > 0;
  }

  /** The sessions opened for one student, failure drills on them included. */
  sessionIdsOf(candidateId: string): string[] {
    return (this.db.prepare("SELECT id FROM sessions WHERE candidate_id = ?").all(candidateId) as Array<{ id: string }>).map((r) => r.id);
  }

  listSessions(limit = 100): SessionRow[] {
    return (this.db.prepare("SELECT * FROM sessions ORDER BY updated_at DESC LIMIT ?").all(limit) as Raw[]).map((r) =>
      this.toSession(r),
    );
  }

  saveDesign(id: string, design: Design) {
    this.db
      .prepare("UPDATE sessions SET design_json = ?, updated_at = ? WHERE id = ?")
      .run(JSON.stringify(design), new Date().toISOString(), id);
  }

  /** The live-sync document of a session, so its edit history survives a restart. */
  loadYState(id: string): Uint8Array | null {
    const r = this.db.prepare("SELECT state FROM ydocs WHERE session_id = ?").get(id) as { state: Uint8Array } | undefined;
    return r ? new Uint8Array(r.state) : null;
  }
  saveYState(id: string, state: Uint8Array) {
    this.db
      .prepare("INSERT INTO ydocs (session_id, state, updated_at) VALUES (?,?,?) ON CONFLICT(session_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at")
      .run(id, state, new Date().toISOString());
  }

  /** The design as it stood when a phase ended. */
  addSnapshot(id: string, phase: string, design: Design) {
    this.db.prepare("INSERT INTO snapshots (session_id, ts, phase, design_json) VALUES (?,?,?,?)").run(id, new Date().toISOString(), phase, JSON.stringify(design));
  }
  listSnapshots(id: string): Array<{ id: number; ts: string; phase: string; design: Design }> {
    return (this.db.prepare("SELECT * FROM snapshots WHERE session_id = ? ORDER BY id").all(id) as Array<Record<string, unknown>>).map((r) => ({
      id: r.id as number,
      ts: r.ts as string,
      phase: r.phase as string,
      design: JSON.parse(r.design_json as string) as Design,
    }));
  }

  /** A design read from a photo. It stays here, apart from the session's design, until the student confirms it. */
  addVisionDraft(sessionId: string, draft: VisionDraftRow["draft"]): VisionDraftRow {
    const ts = new Date().toISOString();
    const r = this.db
      .prepare("INSERT INTO vision_drafts (session_id, ts, status, confidence, draft_json) VALUES (?,?,?,?,?)")
      .run(sessionId, ts, "pending", draft.confidence, JSON.stringify(draft));
    return { id: Number(r.lastInsertRowid), sessionId, ts, status: "pending", draft };
  }
  getVisionDraft(sessionId: string, id: number): VisionDraftRow | null {
    const r = this.db.prepare("SELECT * FROM vision_drafts WHERE session_id = ? AND id = ?").get(sessionId, id) as Record<string, unknown> | undefined;
    return r ? { id: r.id as number, sessionId, ts: r.ts as string, status: r.status as VisionDraftRow["status"], draft: JSON.parse(r.draft_json as string) } : null;
  }
  countVisionDrafts(sessionId: string): number {
    return (this.db.prepare("SELECT COUNT(*) AS n FROM vision_drafts WHERE session_id = ?").get(sessionId) as { n: number }).n;
  }
  setVisionStatus(id: number, status: "confirmed" | "discarded") {
    this.db.prepare("UPDATE vision_drafts SET status = ? WHERE id = ?").run(status, id);
  }
  /** Pending drafts that nothing has confirmed. Used to tell the student, never to score. */
  pendingVisionDrafts(sessionId: string): number {
    return (this.db.prepare("SELECT COUNT(*) AS n FROM vision_drafts WHERE session_id = ? AND status = 'pending'").get(sessionId) as { n: number }).n;
  }

  incrementHints(id: string): number {
    this.db.prepare("UPDATE sessions SET hints_used = hints_used + 1, updated_at = ? WHERE id = ?").run(new Date().toISOString(), id);
    return this.getSession(id)!.hintsUsed;
  }

  saveEvaluation(id: string, ev: Evaluation) {
    this.db
      .prepare("UPDATE sessions SET evaluation_json = ?, evaluation_count = evaluation_count + 1, updated_at = ? WHERE id = ?")
      .run(JSON.stringify(ev), new Date().toISOString(), id);
  }

  addEvent(sessionId: string, type: string, payload: unknown = {}): number {
    const r = this.db
      .prepare("INSERT INTO events (session_id, ts, type, payload_json) VALUES (?,?,?,?)")
      .run(sessionId, new Date().toISOString(), type, JSON.stringify(payload));
    return Number(r.lastInsertRowid);
  }

  listEvents(sessionId: string, afterId = 0, limit = 500, type?: string): EventRow[] {
    const rows = (
      type
        ? this.db.prepare("SELECT * FROM events WHERE session_id = ? AND id > ? AND type = ? ORDER BY id LIMIT ?").all(sessionId, afterId, type, limit)
        : this.db.prepare("SELECT * FROM events WHERE session_id = ? AND id > ? ORDER BY id LIMIT ?").all(sessionId, afterId, limit)
    ) as Raw[];
    return rows.map((r) => ({
      id: r.id as number,
      sessionId: r.session_id as string,
      ts: r.ts as string,
      type: r.type as string,
      payload: JSON.parse(r.payload_json as string),
    }));
  }

  addAnnotation(sessionId: string, nodeId: string | null, text: string, severity: AnnotationRow["severity"]): AnnotationRow {
    const ts = new Date().toISOString();
    const r = this.db
      .prepare("INSERT INTO annotations (session_id, ts, node_id, text, severity) VALUES (?,?,?,?,?)")
      .run(sessionId, ts, nodeId, text, severity);
    return { id: Number(r.lastInsertRowid), sessionId, ts, nodeId, text, severity };
  }

  listAnnotations(sessionId: string, afterId = 0): AnnotationRow[] {
    return (
      this.db.prepare("SELECT * FROM annotations WHERE session_id = ? AND id > ? ORDER BY id").all(sessionId, afterId) as Raw[]
    ).map((r) => ({
      id: r.id as number,
      sessionId: r.session_id as string,
      ts: r.ts as string,
      nodeId: (r.node_id as string | null) ?? null,
      text: r.text as string,
      severity: r.severity as AnnotationRow["severity"],
    }));
  }

  /* ---- interview questions (asked by the interviewer, answered by the candidate) ---- */

  addQuestion(sessionId: string, text: string, followUpIndex: number | null, nodeId: string | null): QuestionRow {
    const ts = new Date().toISOString();
    const r = this.db
      .prepare("INSERT INTO questions (session_id, ts, text, follow_up_index, node_id) VALUES (?,?,?,?,?)")
      .run(sessionId, ts, text, followUpIndex, nodeId);
    return { id: Number(r.lastInsertRowid), sessionId, ts, text, followUpIndex, nodeId, answers: [] };
  }

  getQuestion(sessionId: string, questionId: number): QuestionRow | null {
    return this.listQuestions(sessionId).find((q) => q.id === questionId) ?? null;
  }

  listQuestions(sessionId: string): QuestionRow[] {
    const qs = this.db.prepare("SELECT * FROM questions WHERE session_id = ? ORDER BY id").all(sessionId) as Raw[];
    const as = this.db.prepare("SELECT * FROM answers WHERE session_id = ? ORDER BY id").all(sessionId) as Raw[];
    return qs.map((q) => ({
      id: q.id as number,
      sessionId: q.session_id as string,
      ts: q.ts as string,
      text: q.text as string,
      followUpIndex: (q.follow_up_index as number | null) ?? null,
      nodeId: (q.node_id as string | null) ?? null,
      answers: as
        .filter((a) => a.question_id === q.id)
        .map((a) => ({ id: a.id as number, questionId: a.question_id as number, ts: a.ts as string, text: a.text as string })),
    }));
  }

  addAnswer(sessionId: string, questionId: number, text: string): AnswerRow {
    const ts = new Date().toISOString();
    const r = this.db.prepare("INSERT INTO answers (question_id, session_id, ts, text) VALUES (?,?,?,?)").run(questionId, sessionId, ts, text);
    this.db.prepare("UPDATE sessions SET updated_at = ? WHERE id = ?").run(ts, sessionId);
    return { id: Number(r.lastInsertRowid), questionId, ts, text };
  }

  /** Answers newer than `afterId`, with the question they respond to (for polling agents). */
  listNewAnswers(sessionId: string, afterId = 0): Array<AnswerRow & { question: string; followUpIndex: number | null }> {
    const qs = new Map(this.listQuestions(sessionId).map((q) => [q.id, q]));
    return (this.db.prepare("SELECT * FROM answers WHERE session_id = ? AND id > ? ORDER BY id").all(sessionId, afterId) as Raw[]).map((a) => ({
      id: a.id as number,
      questionId: a.question_id as number,
      ts: a.ts as string,
      text: a.text as string,
      question: qs.get(a.question_id as number)?.text ?? "",
      followUpIndex: qs.get(a.question_id as number)?.followUpIndex ?? null,
    }));
  }
}

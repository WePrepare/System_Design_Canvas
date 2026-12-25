import type { Design, Evaluation, ProblemSummary, StudentProblemView } from "@sdc/core";

export interface ComponentDef {
  type: string;
  label: string;
  unlockLevel: number;
  category: string;
}
export interface Meta {
  levels: Array<{ level: number; name: string; count: number }>;
  components: ComponentDef[];
  grader: "llm" | "heuristic";
  modes: string[];
}
export interface Annotation {
  id: number;
  nodeId: string | null;
  text: string;
  severity: "info" | "question" | "warning";
  ts: string;
}
export interface Answer {
  id: number;
  questionId?: number;
  ts: string;
  text: string;
}
export interface Question {
  id: number;
  ts: string;
  text: string;
  nodeId: string | null;
  answers: Answer[];
}
/** What the interviewer sees: the same plus which prepared follow-up it came from. */
export interface InterviewerQuestion extends Question {
  followUpIndex: number | null;
}
export interface SessionPublic {
  id: string;
  problemId: string;
  mode: "practice" | "timed" | "interview";
  candidateId: string | null;
  createdAt: string;
  updatedAt: string;
  design: Design;
  hintsUsed: number;
  hints: string[];
  clarifications: Array<{ index: number; question: string; answer: string }>;
  evaluation: Evaluation | null;
  evaluationCount: number;
  annotations: Annotation[];
  questions: Question[];
  clues: Record<string, string[]>;
  limits: { maxEvaluations: number };
  phase: Phase;
  phaseTimeline: Array<{ phase: Phase; enteredAt: string }>;
  /** Prompts the round has raised on its own: no numbers yet, the scale event, the early-finish requirement. */
  nudges: Nudge[];
  /** Set when this session is a failure drill started from another session's design. */
  drillOf: string | null;
}
export interface Nudge {
  id: number;
  ts: string;
  kind: "estimate_quantities" | "scale_event" | "failure_targets" | "escalation" | string;
  text: string;
}
export type Phase = "clarify" | "estimate" | "design" | "scale" | "failures";
export interface Finding {
  ruleId: string;
  severity: "blocker" | "significant" | "minor" | "observation";
  nodeIds: string[];
  statement: string;
  probe: string;
  phaseRequired: Phase;
}
export interface SnapshotView {
  id: number;
  ts: string;
  phase: string;
  design: Design;
  nodes: number;
}
export interface VisionDraftView {
  draftId: number;
  status: "pending" | "confirmed" | "discarded";
  design: Design;
  confidence: number;
  confirmation: "normal" | "check" | "strong";
  issues: string[];
  uncertainNodeIds: string[];
}
export interface DesignReport {
  findings: Finding[];
  alsoNoticed: Finding[];
  total: number;
  usedCanvas: boolean;
  canDrill: boolean;
  /** Gaps the student closed, and whether that was before or after being asked. */
  addressed: Array<{ key: string; ruleId: string; statement: string; status: "proactive" | "prompted" | "self-corrected" }>;
}
export interface DrillInfo {
  of: string;
  targets: Array<{ nodeId: string; label: string; question: string }>;
}
export interface AgentFindings {
  phase: Phase;
  total: number;
  probes: Array<Finding & { alreadyAsked: boolean }>;
  secondary: Finding[];
  truncated: boolean;
  failureTargets: Array<{ nodeId: string; label: string }>;
}
export interface Review {
  summary: string;
  referenceSolution: {
    components: Array<{ id: string; type: string; label: string; purpose: string; replicas?: number }>;
    apiDesign: Array<{ method: string; path: string; request?: string; response?: string; description: string }>;
    dataModel: Array<{ entity: string; store: string; fields: string[]; keysAndIndexes?: string; rationale?: string }>;
    keyDecisions: Array<{ decision: string; chosen: string; alternatives: string[]; tradeoff: string }>;
    bottlenecks: string[];
    failureModes: Array<{ failure: string; impact: string; mitigation: string }>;
    scalingPath: string[];
  };
  scale: { assumptions: Record<string, number>; estimates: Array<{ name: string; formula: string; value: number; unit: string; explanation: string }> };
  commonMistakes: string[];
  rubric: Array<{ id: string; category: string; weight: number; description: string; expectedPoints?: string[] }>;
  referenceDesign: Design;
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method,
    headers: body === undefined ? undefined : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `${res.status} ${res.statusText}`);
  return data as T;
}

export const api = {
  meta: () => request<Meta>("GET", "/api/meta"),
  problems: () => request<ProblemSummary[]>("GET", "/api/problems"),
  problem: (id: string) => request<StudentProblemView>("GET", `/api/problems/${id}`),
  createSession: (problemId: string, mode: string, candidateId?: string) =>
    request<SessionPublic>("POST", "/api/sessions", { problemId, mode, candidateId }),
  session: (id: string) => request<SessionPublic>("GET", `/api/sessions/${id}`),
  removeSession: (id: string) => request<{ ok: true }>("DELETE", `/api/sessions/${id}`),
  saveDesign: (id: string, d: Design) => request<{ ok: true }>("PUT", `/api/sessions/${id}/design`, d),
  clarify: (id: string, index: number) =>
    request<{ index: number; question: string; answer: string }>("POST", `/api/sessions/${id}/clarify`, { index }),
  hint: (id: string) => request<{ hint: string; number: number; remaining: number }>("POST", `/api/sessions/${id}/hint`),
  evaluate: (id: string) => request<Evaluation>("POST", `/api/sessions/${id}/evaluate`),
  review: (id: string) => request<Review>("GET", `/api/sessions/${id}/review`),
  clue: (id: string, key: string) =>
    request<{ key: string; number: number; total: number; clue: string; free: boolean }>("POST", `/api/sessions/${id}/clue`, { key }),
  answer: (id: string, questionId: number, text: string) => request<Answer>("POST", `/api/sessions/${id}/questions/${questionId}/answers`, { text }),
  snapshots: (id: string) => request<SnapshotView[]>("GET", `/api/sessions/${id}/snapshots`),
  visionAvailable: () => request<{ available: boolean }>("GET", "/api/meta/vision"),
  readPhoto: (id: string, image: string) => request<VisionDraftView>("POST", `/api/sessions/${id}/vision`, { image }),
  confirmPhoto: (id: string, draftId: number, design: Design) => request<{ ok: true; agreementWithDraft: number }>("POST", `/api/sessions/${id}/vision/${draftId}/confirm`, { design }),
  discardPhoto: (id: string, draftId: number) => request<{ ok: true }>("POST", `/api/sessions/${id}/vision/${draftId}/discard`),
  report: (id: string) => request<DesignReport>("GET", `/api/sessions/${id}/report`),
  setPhase: (id: string, phase: Phase) => request<{ phase: Phase }>("POST", `/api/sessions/${id}/phase`, { phase }),
  drill: (id: string) => request<SessionPublic>("POST", `/api/sessions/${id}/drill`),
  drillInfo: (id: string) => request<DrillInfo>("GET", `/api/sessions/${id}/drill`),
  exportJson: async (id: string) => {
    const res = await fetch(`/api/sessions/${id}/export`);
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return res.blob();
  },
  event: (id: string, type: string, payload?: unknown) => request("POST", `/api/sessions/${id}/events`, { type, payload }).catch(() => {}),
};


/* ------------------------------------------------------------------ interviewer (bearer token) */

const TOKEN_KEY = "sdc-interviewer-token";
export const getToken = (): string => {
  try {
    return sessionStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
};
export const setToken = (t: string) => {
  try {
    sessionStorage.setItem(TOKEN_KEY, t);
  } catch {
    /* private mode: the token stays in memory for this page only */
  }
};

async function agentRequest<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method,
    headers: { authorization: `Bearer ${getToken()}`, ...(body === undefined ? {} : { "content-type": "application/json" }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error((data as { error?: string }).error ?? `${res.status} ${res.statusText}`), { status: res.status });
  return data as T;
}

export interface AgentSession extends SessionPublic {
  problem: { id: string; title: string; difficulty: number };
}
export interface AgentEvent {
  id: number;
  ts: string;
  type: string;
  payload: Record<string, unknown>;
}
export interface InterviewProblem {
  id: string;
  title: string;
  difficulty: number;
  statement: { prompt: string };
  referenceSolution: { summary: string };
  followUps: Array<{ tier: number; question: string; expectedPoints: string[] }>;
  redFlags: string[];
  statementClarifications?: unknown;
}

export interface AgentSessionRow {
  id: string;
  problemId: string;
  mode: string;
  candidateId: string | null;
  updatedAt: string;
  nodes: number;
  score: number | null;
}

export const agent = {
  /** Resolves when the token is valid, rejects with status 401 otherwise. */
  sessions: () => agentRequest<AgentSessionRow[]>("GET", "/api/agent/sessions"),
  create: (problemId: string, candidateId?: string) =>
    agentRequest<{ session: { id: string }; candidateUrl: string; embedUrl: string; interviewerUrl: string }>("POST", "/api/agent/sessions", { problemId, candidateId }),
  session: (id: string) => agentRequest<AgentSession>("GET", `/api/agent/sessions/${id}`),
  problem: (id: string) => agentRequest<InterviewProblem>("GET", `/api/agent/problems/${id}`),
  events: (id: string, after = 0) => agentRequest<AgentEvent[]>("GET", `/api/agent/sessions/${id}/events?after=${after}&limit=500`),
  questions: (id: string) => agentRequest<InterviewerQuestion[]>("GET", `/api/agent/sessions/${id}/questions`),
  ask: (id: string, body: { text?: string; followUpIndex?: number; nodeId?: string }) =>
    agentRequest<InterviewerQuestion>("POST", `/api/agent/sessions/${id}/questions`, body),
  annotate: (id: string, body: { nodeId?: string; text: string; severity: "info" | "question" | "warning" }) =>
    agentRequest("POST", `/api/agent/sessions/${id}/annotations`, body),
  scoreFollowUp: (id: string, index: number, score: number, notes?: string) =>
    agentRequest("POST", `/api/agent/sessions/${id}/followups/${index}/score`, { score, notes }),
  findings: (id: string, phase?: Phase) => agentRequest<AgentFindings>("GET", `/api/agent/sessions/${id}/findings${phase ? `?phase=${phase}` : ""}`),
  probe: (id: string, ruleId: string, nodeId?: string) => agentRequest("POST", `/api/agent/sessions/${id}/probe`, { ruleId, nodeId }),
  setPhase: (id: string, phase: Phase) => agentRequest<{ phase: Phase }>("POST", `/api/agent/sessions/${id}/phase`, { phase }),
  score: (id: string) =>
    agentRequest<{ design: Evaluation; followUps: { scored: number; average: number | null } }>("GET", `/api/agent/sessions/${id}/score`),
};

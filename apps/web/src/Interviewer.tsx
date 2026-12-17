import { useCallback, useEffect, useRef, useState } from "react";
import { ReactFlowProvider } from "@xyflow/react";
import type { ProblemSummary } from "@sdc/core";
import { agent, api, getToken, setToken, type AgentEvent, type AgentSession, type AgentSessionRow, type InterviewProblem, type InterviewerQuestion } from "./api";
import { Canvas } from "./Canvas";
import { HistoryDialog } from "./History";
import { FindingsPane, PhaseIndicator } from "./Phase";
import { useStore } from "./store";
import { fmtClock, useNow, useTheme } from "./util";

/* ------------------------------------------------------------------ token gate */

function TokenGate({ onOk }: { onOk: () => void }) {
  const [value, setValue] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit() {
    setBusy(true);
    setErr(null);
    setToken(value.trim());
    try {
      await agent.sessions();
      onOk();
    } catch (e) {
      setErr((e as { status?: number }).status === 401 ? "That key is not valid. It is the INTERVIEWER_TOKEN in the server's .env file." : (e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="center-msg gate">
      <h2>Interviewer access</h2>
      <p className="muted">Enter the interviewer key from your server's <span className="mono">.env</span> file (INTERVIEWER_TOKEN). It stays in this browser tab only.</p>
      <input
        type="password"
        autoComplete="off"
        placeholder="Interviewer key"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && value && void submit()}
      />
      <button type="button" className="btn" disabled={!value || busy} onClick={() => void submit()}>
        {busy ? "Checking…" : "Unlock"}
      </button>
      {err && <p className="error">{err}</p>}
      <a href="#/">Back to problems</a>
    </div>
  );
}

function useGate() {
  const [ok, setOk] = useState(false);
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (!getToken()) return setChecked(true);
    agent
      .sessions()
      .then(() => setOk(true))
      .catch(() => undefined)
      .finally(() => setChecked(true));
  }, []);
  // stable identities: callers put these in effect dependencies
  const unlock = useCallback(() => setOk(true), []);
  const lock = useCallback(() => setOk(false), []);
  return { ok, checked, unlock, lock };
}

const copy = (text: string) => navigator.clipboard?.writeText(text).catch(() => undefined);

/* ------------------------------------------------------------------ launcher: start an interview */

export function InterviewLauncher() {
  const gate = useGate();
  const [problems, setProblems] = useState<ProblemSummary[]>([]);
  const [level, setLevel] = useState(2);
  const [pid, setPid] = useState("");
  const [candidate, setCandidate] = useState("");
  const [created, setCreated] = useState<{ candidateUrl: string; embedUrl: string; interviewerUrl: string } | null>(null);
  const [recent, setRecent] = useState<AgentSessionRow[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [theme, cycleTheme] = useTheme();

  useEffect(() => {
    void api.problems().then(setProblems);
  }, []);
  useEffect(() => {
    if (gate.ok) void agent.sessions().then((r) => setRecent(r.filter((s) => s.mode === "interview").slice(0, 8))).catch(() => undefined);
  }, [gate.ok, created]);

  if (!gate.checked) return <div className="center-msg muted">Loading…</div>;
  if (!gate.ok) return <TokenGate onOk={gate.unlock} />;

  const list = problems.filter((p) => p.difficulty === level);
  async function create() {
    setBusy(true);
    setErr(null);
    try {
      const r = await agent.create(pid, candidate.trim() || undefined);
      setCreated(r);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="home launcher">
      <header className="hhead">
        <div>
          <h1>Start an interview</h1>
          <p className="muted">Pick a problem, send the candidate their link, then run the interview from the live console: watch their canvas, push questions to their screen and read their answers.</p>
        </div>
        <button type="button" className="themebtn" onClick={cycleTheme}>Theme: {theme}</button>
      </header>

      {!created ? (
        <div className="box launch-card">
          <div className="levels">
            {[1, 2, 3, 4].map((l) => (
              <button key={l} type="button" className="lvlbtn" aria-pressed={level === l} onClick={() => (setLevel(l), setPid(""))}>
                L{l} {["Foundations", "Intermediate", "Advanced", "Expert"][l - 1]}
              </button>
            ))}
          </div>
          <div className="cards compact">
            {list.map((p) => (
              <button key={p.id} type="button" className={`card${pid === p.id ? " picked" : ""}`} onClick={() => setPid(p.id)}>
                <h3>{p.title.replace(/^Design (a |an )?/, "")}</h3>
                <span className="muted small">~{p.estimatedMinutes} min</span>
              </button>
            ))}
          </div>
          <label className="field">
            Candidate name or ID (optional)
            <input type="text" value={candidate} maxLength={120} onChange={(e) => setCandidate(e.target.value)} />
          </label>
          <div className="row">
            <button type="button" className="btn" disabled={!pid || busy} onClick={() => void create()}>
              {busy ? "Creating…" : "Create interview"}
            </button>
          </div>
          {err && <p className="error">{err}</p>}
        </div>
      ) : (
        <div className="box launch-card" data-created>
          <h2>Interview ready</h2>
          {[
            ["Send this to the candidate", created.candidateUrl],
            ["Or embed the canvas in your interview page (iframe)", created.embedUrl],
          ].map(([label, url]) => (
            <div key={label} className="linkrow">
              <span className="muted small">{label}</span>
              <div className="row">
                <input readOnly value={url} onFocus={(e) => e.currentTarget.select()} />
                <button type="button" className="btn ghost" onClick={() => void copy(url)}>Copy</button>
              </div>
            </div>
          ))}
          <div className="row">
            <a className="btn" href={created.interviewerUrl.replace(/^https?:\/\/[^#]*/, "")}>Open interviewer console</a>
            <button type="button" className="btn ghost" onClick={() => setCreated(null)}>Create another</button>
          </div>
        </div>
      )}

      {recent.length > 0 && (
        <section>
          <h3>Recent interviews</h3>
          <div className="plist">
            {recent.map((s) => (
              <a key={s.id} className="prob" href={`#/interviewer/${s.id}`}>
                {s.candidateId ?? "candidate"} · {s.problemId} · {new Date(s.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </a>
            ))}
          </div>
        </section>
      )}
      <a href="#/">Back to problems</a>
    </div>
  );
}

/* ------------------------------------------------------------------ console */

const humanize = (e: AgentEvent): string | null => {
  const p = e.payload as Record<string, string | number | boolean | undefined>;
  switch (e.type) {
    case "session_started": return "Session started";
    case "node_added": return `Added ${p.label} (${p.componentLabel})`;
    case "node_removed": return `Removed ${p.label}`;
    case "node_renamed": return `Renamed ${p.from} to ${p.to}`;
    case "replicas_changed": return `${p.label}: replicas ${p.from} to ${p.to}`;
    case "edge_added": return `Connected ${p.from} to ${p.to}${p.async ? " (async)" : ""}`;
    case "edge_removed": return `Removed arrow ${p.from} to ${p.to}`;
    case "edge_async_toggled": return `Marked ${p.from} to ${p.to} ${p.async ? "async" : "sync"}`;
    case "section_edited": return `Wrote in ${p.section} (${Number(p.delta) >= 0 ? "+" : ""}${p.delta} chars)`;
    case "clarify_revealed": return "Asked a clarifying question";
    case "hint_used": return `Used hint ${p.number}`;
    case "clue_used": return `Used a clue (${p.key})`;
    case "evaluated": return `Submitted for scoring: ${p.total}/100`;
    case "answer_submitted": return `Answered a question (${p.chars} chars)`;
    case "focus_lost": return "Left the tab";
    case "focus_gained": return "Came back to the tab";
    default: return null;
  }
};

type ConsoleTab = "ask" | "findings" | "answers" | "candidate" | "score" | "reference";

export function InterviewerConsole({ id }: { id: string }) {
  const gate = useGate();
  const [session, setSession] = useState<AgentSession | null>(null);
  const [problem, setProblem] = useState<InterviewProblem | null>(null);
  const [questions, setQuestions] = useState<InterviewerQuestion[]>([]);
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [tab, setTab] = useState<ConsoleTab>("ask");
  const [err, setErr] = useState<string | null>(null);
  const [lastOk, setLastOk] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);
  const lastEvent = useRef(0);
  const now = useNow();
  const [theme, cycleTheme] = useTheme();
  const meta = useStore((s) => s.meta);

  useEffect(() => {
    void useStore.getState().loadMeta();
  }, []);

  const lock = gate.lock;
  const tick = useCallback(async () => {
    try {
      const [s, q, ev] = await Promise.all([agent.session(id), agent.questions(id), agent.events(id, lastEvent.current)]);
      setSession(s);
      setQuestions(q);
      if (ev.length) {
        lastEvent.current = ev[ev.length - 1].id;
        setEvents((p) => [...p, ...ev].slice(-500));
      }
      useStore.setState({ design: s.design, annotations: s.annotations, readOnly: true, viewReference: false });
      setErr(null);
      setLastOk(Date.now());
    } catch (e) {
      if ((e as { status?: number }).status === 401) lock();
      else setErr((e as Error).message);
    }
  }, [id, lock]);

  useEffect(() => {
    if (!gate.ok) return;
    lastEvent.current = 0;
    setEvents([]);
    void tick();
    const t = setInterval(() => void tick(), 2000);
    return () => clearInterval(t);
  }, [gate.ok, tick]);

  useEffect(() => {
    if (session && !problem) void agent.problem(session.problemId).then(setProblem).catch((e: Error) => setErr(e.message));
  }, [session, problem]);

  if (!gate.checked) return <div className="center-msg muted">Loading…</div>;
  if (!gate.ok) return <TokenGate onOk={gate.unlock} />;
  if (!session || !meta) return <div className="center-msg muted">{err ?? "Loading…"}</div>;

  const waiting = questions.filter((q) => q.answers.length === 0).length;
  const stale = lastOk && now - lastOk > 7000;
  const candidateUrl = `${location.origin}/#/s/${id}`;

  return (
    <div className="workspace console">
      <header className="wbar">
        <a className="back" href="#/interview" title="All interviews">←</a>
        <div className="wtitle">
          <b>{session.problem.title}</b>
          <span className="chip">L{session.problem.difficulty}</span>
          <span className="chip">{session.candidateId ?? "candidate"}</span>
        </div>
        <PhaseIndicator phase={session.phase} readOnly />
        <span className="timer" title="Time since the session started">{fmtClock((now - Date.parse(session.createdAt)) / 1000)}</span>
        <span className={`savestate ${stale ? "error" : "saved"}`}>{stale ? "Connection lost, retrying…" : "Live"}</span>
        <button type="button" className="btn ghost" onClick={() => void copy(candidateUrl)}>Copy candidate link</button>
        <button type="button" className="themebtn" onClick={() => setHistoryOpen(true)} title="The design at the end of each phase">History</button>
        <button type="button" className="themebtn" onClick={cycleTheme}>Theme: {theme}</button>
      </header>
      {historyOpen && <HistoryDialog id={id} current={session.design} startedAt={session.createdAt} onClose={() => setHistoryOpen(false)} />}

      <ReactFlowProvider>
        <main className="wmain nopalette">
          <section className="stage">
            <div className="box toolbar">
              <b>Candidate's canvas (live, read only)</b>
              <span className="muted small count">{session.design.nodes.length} items · {session.design.edges.length} arrows · click a component to ask about it</span>
            </div>
            <Canvas design={session.design} readOnly />
            <SelectedBar session={session} onDone={() => void tick()} />
          </section>
          <aside className="box side">
            <div className="tabs" role="tablist">
              {([["ask", "Ask"], ["findings", "Findings"], ["answers", "Answers"], ["candidate", "Candidate"], ["score", "Score"], ["reference", "Reference"]] as Array<[ConsoleTab, string]>).map(([k, label]) => (
                <button key={k} type="button" role="tab" className="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
                  {label}
                  {k === "answers" && waiting > 0 && <span className="badge amber" title="Waiting for the candidate">{waiting}</span>}
                </button>
              ))}
            </div>
            <div className="pane">
              {tab === "ask" && <AskPane id={id} session={session} problem={problem} questions={questions} onDone={() => void tick()} />}
              {tab === "findings" && <FindingsPane id={id} phase={session.phase} onDone={() => void tick()} />}
              {tab === "answers" && <AnswersPane id={id} questions={questions} problem={problem} />}
              {tab === "candidate" && <CandidatePane session={session} events={events} now={now} />}
              {tab === "score" && <ScorePane id={id} />}
              {tab === "reference" && <ReferencePane problem={problem} />}
            </div>
          </aside>
        </main>
      </ReactFlowProvider>
    </div>
  );
}

/** Note on, or question about, the component the interviewer has clicked. */
function SelectedBar({ session, onDone }: { session: AgentSession; onDone: () => void }) {
  const sel = useStore((s) => s.selNodes);
  const node = sel.length === 1 ? session.design.nodes.find((n) => n.id === sel[0]) : null;
  const [text, setText] = useState("");
  const [err, setErr] = useState<string | null>(null);
  if (!node) return <div className="box inspector muted">Click a component on the candidate's canvas to ask about it or leave a note on it.</div>;
  async function send(kind: "question" | "note") {
    if (!text.trim()) return;
    setErr(null);
    try {
      if (kind === "question") await agent.ask(session.id, { text: text.trim(), nodeId: node!.id });
      else await agent.annotate(session.id, { nodeId: node!.id, text: text.trim(), severity: "info" });
      setText("");
      onDone();
    } catch (e) {
      setErr((e as Error).message);
    }
  }
  return (
    <div className="box inspector" data-selected-bar>
      <span className="eyebrow">{node.label}</span>
      <label className="grow">
        Ask or note
        <input type="text" value={text} maxLength={500} placeholder="e.g. What happens here when it fails?" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && void send("question")} />
      </label>
      <button type="button" className="btn" disabled={!text.trim()} onClick={() => void send("question")}>Ask about this</button>
      <button type="button" className="btn ghost" disabled={!text.trim()} onClick={() => void send("note")}>Leave a note</button>
      {err && <span className="error small">{err}</span>}
    </div>
  );
}

function AskPane({ id, session, problem, questions, onDone }: { id: string; session: AgentSession; problem: InterviewProblem | null; questions: InterviewerQuestion[]; onDone: () => void }) {
  const [text, setText] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<number | "free" | null>(null);
  const sel = useStore((s) => s.selNodes);
  const pinned = sel.length === 1 ? session.design.nodes.find((n) => n.id === sel[0]) : null;
  const asked = new Set(questions.map((q) => q.followUpIndex).filter((x): x is number => x !== null));

  async function ask(body: { text?: string; followUpIndex?: number; nodeId?: string }, key: number | "free") {
    setBusy(key);
    setErr(null);
    try {
      await agent.ask(id, body);
      if (key === "free") setText("");
      onDone();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(null);
    }
  }
  const tiers: Record<number, string> = { 1: "Tier 1 · Clarify", 2: "Tier 2 · Challenge", 3: "Tier 3 · Stress" };

  return (
    <div className="pane-body">
      <div>
        <h2>Ask the candidate</h2>
        <p className="muted small">Questions appear instantly in the candidate's Interview tab, with a box to type their answer.</p>
      </div>
      <div className="askbox">
        <textarea rows={3} placeholder="Type your own question…" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="row">
          <button type="button" className="btn" disabled={!text.trim() || busy === "free"} onClick={() => void ask({ text: text.trim(), nodeId: pinned?.id }, "free")}>
            {busy === "free" ? "Sending…" : pinned ? `Ask about ${pinned.label}` : "Send question"}
          </button>
        </div>
      </div>
      <div>
        <h3>Prepared follow-ups</h3>
        {!problem && <p className="muted">Loading…</p>}
        {problem && [1, 2, 3].map((t) => (
          <div key={t} className="tier">
            <div className="eyebrow">{tiers[t]}</div>
            {problem.followUps.map((f, i) => ({ f, i })).filter(({ f }) => f.tier === t).map(({ f, i }) => (
              <div key={i} className={`fu${asked.has(i) ? " asked" : ""}`}>
                <div>{f.question}</div>
                <details>
                  <summary>What a good answer covers</summary>
                  <ul>{f.expectedPoints.map((p) => <li key={p}>{p}</li>)}</ul>
                </details>
                <button type="button" className="btn ghost" disabled={asked.has(i) || busy === i} onClick={() => void ask({ followUpIndex: i, nodeId: pinned?.id }, i)}>
                  {asked.has(i) ? "Asked" : busy === i ? "Sending…" : pinned ? `Ask (about ${pinned.label})` : "Ask"}
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
      {err && <p className="error">{err}</p>}
    </div>
  );
}

function AnswersPane({ id, questions, problem }: { id: string; questions: InterviewerQuestion[]; problem: InterviewProblem | null }) {
  const [given, setGiven] = useState<Record<number, number>>({});
  const [err, setErr] = useState<string | null>(null);
  async function rate(q: InterviewerQuestion, score: number) {
    if (q.followUpIndex === null) return;
    setErr(null);
    try {
      await agent.scoreFollowUp(id, q.followUpIndex, score);
      setGiven((g) => ({ ...g, [q.id]: score }));
    } catch (e) {
      setErr((e as Error).message);
    }
  }
  return (
    <div className="pane-body">
      <h2>Questions and answers</h2>
      {questions.length === 0 && <div className="note">Nothing asked yet. Use the Ask tab.</div>}
      {[...questions].reverse().map((q) => {
        const fu = q.followUpIndex !== null ? problem?.followUps[q.followUpIndex] : null;
        return (
          <div key={q.id} className={`iq${q.answers.length ? " answered" : ""}`} data-question={q.id}>
            <div className="iq-q">
              <span className="chip">{new Date(q.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span> {q.text}
              {fu && <span className="chip">tier {fu.tier}</span>}
            </div>
            {q.answers.length === 0 && <div className="muted small">Waiting for the candidate…</div>}
            {q.answers.map((a) => (
              <div key={a.id} className="iq-a">
                <span className="eyebrow">Candidate</span>
                {a.text}
              </div>
            ))}
            {fu && q.answers.length > 0 && (
              <>
                <details>
                  <summary>What a good answer covers</summary>
                  <ul>{fu.expectedPoints.map((p) => <li key={p}>{p}</li>)}</ul>
                </details>
                <div className="rate" role="group" aria-label="Score this answer">
                  <span className="muted small">Score:</span>
                  {[0, 0.25, 0.5, 0.75, 1].map((v) => (
                    <button key={v} type="button" className={`tbtn${given[q.id] === v ? " on" : ""}`} aria-pressed={given[q.id] === v} onClick={() => void rate(q, v)}>
                      {v}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        );
      })}
      {err && <p className="error">{err}</p>}
    </div>
  );
}

function CandidatePane({ session, events, now }: { session: AgentSession; events: AgentEvent[]; now: number }) {
  const idle = Math.max(0, Math.round((now - Date.parse(session.updatedAt)) / 1000));
  const rows = [...events].reverse().map((e) => ({ e, text: humanize(e) })).filter((r): r is { e: AgentEvent; text: string } => r.text !== null);
  const used = (t: string) => events.filter((e) => e.type === t).length;
  return (
    <div className="pane-body">
      <h2>Candidate activity</h2>
      <div className="split stats">
        <div><div className="eyebrow">Last activity</div><b>{idle < 5 ? "just now" : `${fmtClock(idle)} ago`}</b></div>
        <div><div className="eyebrow">Clarifying questions</div><b>{session.clarifications.length}</b></div>
        <div><div className="eyebrow">Hints / clues</div><b>{session.hintsUsed} / {used("clue_used")}</b></div>
        <div><div className="eyebrow">Interviewer notes</div><b>{session.annotations.length}</b></div>
      </div>
      {session.clarifications.length > 0 && (
        <div>
          <h3>What they asked you</h3>
          <ul>{session.clarifications.map((c) => <li key={c.index}>{c.question}</li>)}</ul>
        </div>
      )}
      <div>
        <h3>Timeline</h3>
        <div className="timeline">
          {rows.length === 0 && <span className="muted">No activity yet.</span>}
          {rows.slice(0, 80).map(({ e, text }) => (
            <div key={e.id} className="tl-row"><span className="mono small muted">{new Date(e.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span> {text}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScorePane({ id }: { id: string }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof agent.score>> | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function load() {
    setBusy(true);
    setErr(null);
    try {
      setData(await agent.score(id));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void load();
  }, [id]);
  const d = data?.design;
  return (
    <div className="pane-body">
      <div className="score-actions">
        <button type="button" className="btn" disabled={busy} onClick={() => void load()}>{busy ? "Scoring…" : "Refresh score"}</button>
        <span className="muted small">Scores the current canvas and written answers against the rubric.</span>
      </div>
      {err && <p className="error">{err}</p>}
      {d && (
        <>
          <div className="total"><span className="big">{d.total}</span><span className="muted">/ 100 design</span></div>
          <div className="split">
            <div><div className="eyebrow">Diagram</div><b>{d.deterministic.earned}/{d.deterministic.max}</b></div>
            <div><div className="eyebrow">Written</div><b>{d.llm.earned}/{d.llm.max}</b> <span className="chip">{d.llm.mode === "llm" ? "AI graded" : "keyword estimate"}</span></div>
          </div>
          <div className="split">
            <div><div className="eyebrow">Follow-ups scored</div><b>{data.followUps.scored}</b></div>
            <div><div className="eyebrow">Follow-up average</div><b>{data.followUps.average === null ? "none yet" : data.followUps.average.toFixed(2)}</b></div>
          </div>
          <p className="summary">{d.summary}</p>
          <div className="items">
            {d.items.map((i) => (
              <div key={i.id} className="item">
                <span className={`chip ${i.earned >= i.weight ? "pass" : i.earned > 0 ? "part" : "miss"}`}>{i.earned >= i.weight ? "full" : i.earned > 0 ? "partial" : "miss"}</span>
                <div>{i.description}<div className="muted small">{i.kind === "deterministic" ? "diagram" : "written"}</div></div>
                <span className="mono small">{i.earned}/{i.weight}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ReferencePane({ problem }: { problem: InterviewProblem | null }) {
  if (!problem) return <div className="pane-body muted">Loading…</div>;
  return (
    <div className="pane-body">
      <h2>{problem.title}</h2>
      <p>{problem.statement.prompt}</p>
      <div><h3>Reference design</h3><p>{problem.referenceSolution.summary}</p></div>
      <div><h3>Red flags</h3><ul>{problem.redFlags.map((r) => <li key={r}>{r}</li>)}</ul></div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { DesignReportView } from "./Phase";
import { evalFormula, type SectionKey } from "@sdc/core";
import { api } from "./api";
import { useStore } from "./store";
import { expandSuffixes, fmtNumber, fmtUnit } from "./util";

const catName = (c: string) => c.replace(/-/g, " ");

/** Progressive clues for one step of the exercise (beginner problems). Each click reveals the next, stronger clue. */
function ClueBox({ stepKey }: { stepKey: string }) {
  const problem = useStore((s) => s.problem)!;
  const session = useStore((s) => s.session)!;
  const revealClue = useStore((s) => s.revealClue);
  const total = problem.clueCounts[stepKey] ?? 0;
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  if (!total || session.mode !== "practice") return null;
  const shown = session.clues[stepKey] ?? [];
  const labels = ["Nudge", "Stronger clue", "Almost the answer"];
  return (
    <div className="clues" data-step={stepKey}>
      {shown.map((c, i) => (
        <div key={i} className={`clue clue-${i}`}>
          <span className="clue-tag">{labels[i] ?? `Clue ${i + 1}`}</span>
          {c}
        </div>
      ))}
      {shown.length < total && (
        <button
          type="button"
          className="clue-btn"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setErr(null);
            try {
              await revealClue(stepKey);
            } catch (e) {
              setErr((e as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          {shown.length === 0 ? "Need a clue?" : "Another clue"} <span className="muted">({shown.length}/{total}, free)</span>
        </button>
      )}
      {err && <span className="error small">{err}</span>}
    </div>
  );
}

/* ------------------------------------------------------------------ Brief */

export function BriefPanel() {
  const problem = useStore((s) => s.problem)!;
  const session = useStore((s) => s.session)!;
  const annotations = useStore((s) => s.annotations);
  const [busy, setBusy] = useState<number | "hint" | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const revealed = new Map(session.clarifications.map((c) => [c.index, c.answer]));
  const st = problem.statement;

  async function ask(index: number) {
    if (revealed.has(index)) return;
    setBusy(index);
    setErr(null);
    try {
      const r = await api.clarify(session.id, index);
      useStore.setState((s) => ({ session: { ...s.session!, clarifications: [...s.session!.clarifications, r] } }));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(null);
    }
  }
  async function hint() {
    setBusy("hint");
    setErr(null);
    try {
      const r = await api.hint(session.id);
      useStore.setState((s) => ({ session: { ...s.session!, hints: [...s.session!.hints, r.hint], hintsUsed: r.number } }));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="pane-body">
      {annotations.length > 0 && (
        <div className="notes-from-interviewer">
          <h3>From your interviewer</h3>
          {annotations.map((a) => (
            <div key={a.id} className={`ann ${a.severity}`}>
              {a.text}
            </div>
          ))}
        </div>
      )}
      <div>
        <div className="eyebrow">
          Level {problem.difficulty} · about {problem.estimatedMinutes} min
        </div>
        <h2>{problem.title}</h2>
      </div>
      <p>{st.prompt}</p>
      {problem.clueCounts.components && session.mode === "practice" && (
        <div>
          <h3>Which components do I need?</h3>
          <ClueBox stepKey="components" />
        </div>
      )}
      <div>
        <h3>Functional requirements</h3>
        <ul>{st.functionalRequirements.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
      <div>
        <h3>Non-functional requirements</h3>
        <ul>{st.nonFunctionalRequirements.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
      {st.outOfScope.length > 0 && (
        <div>
          <h3>Out of scope</h3>
          <ul>{st.outOfScope.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      )}
      <div>
        <h3>Ask the interviewer</h3>
        <p className="muted small">Real interviews hide key numbers until you ask. Click a question to hear the answer, then use it in your estimate.</p>
        <div className="qa">
          {st.clarifyingQuestions.map((q) => (
            <button key={q.index} type="button" className="q" onClick={() => void ask(q.index)} disabled={busy === q.index}>
              {q.question}
              {revealed.has(q.index) && <span className="a">{revealed.get(q.index)}</span>}
            </button>
          ))}
        </div>
      </div>
      {session.mode === "practice" && (
        <div>
          <h3>Hints</h3>
          {session.hints.length === 0 ? (
            <p className="muted small">No hints used. Each hint costs 2 points (up to 6) when you submit.</p>
          ) : (
            <ol className="hints">{session.hints.map((h) => <li key={h}>{h}</li>)}</ol>
          )}
          {session.hintsUsed < problem.hintCount && (
            <button type="button" className="btn ghost" onClick={() => void hint()} disabled={busy === "hint"}>
              Show hint {session.hintsUsed + 1} of {problem.hintCount} (−2 pts)
            </button>
          )}
        </div>
      )}
      {err && <p className="error">{err}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ Write-up */

const SECTIONS: Array<{ key: SectionKey; title: string; hint: string }> = [
  { key: "requirements", title: "Requirements & scope", hint: "Functional and non-functional requirements you will design for, plus what you are leaving out and why." },
  { key: "estimation", title: "Capacity estimation", hint: "Show the arithmetic: QPS, storage, bandwidth, memory. State each assumption, then say what the numbers imply for your design." },
  { key: "api", title: "API design", hint: "Main endpoints or RPCs, request/response shape, status codes, pagination, idempotency." },
  { key: "dataModel", title: "Data model", hint: "Entities, keys, indexes, which store holds what, and why that store." },
  { key: "tradeoffs", title: "Trade-offs & decisions", hint: "For each important choice: what you chose, what you rejected, and what you give up." },
  { key: "notes", title: "Failures, bottlenecks, scaling", hint: "What breaks first, how you recover, and how the design grows 10x." },
];

function Calculator() {
  const [expr, setExpr] = useState("100M / 86400");
  let out = "";
  let bad = false;
  try {
    out = fmtNumber(evalFormula(expandSuffixes(expr)));
  } catch (e) {
    bad = true;
    out = (e as Error).message;
  }
  return (
    <div className="calc">
      <label>
        Calculator <span className="muted small">(K, M, B, T suffixes; + − * / ** ( ))</span>
        <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} spellCheck={false} />
      </label>
      <output className={bad ? "bad" : ""}>= {out}</output>
    </div>
  );
}

export function WritePanel({ readOnly }: { readOnly: boolean }) {
  const sections = useStore((s) => s.design.sections);
  const setSection = useStore((s) => s.setSection);
  return (
    <div className="pane-body">
      <p className="muted small">Your written answers are graded alongside the diagram. Short, specific beats long and vague.</p>
      <Calculator />
      {SECTIONS.map((s) => (
        <div key={s.key} className="section">
          <label htmlFor={`sec-${s.key}`} className="sec-head">
            <span className="sec-title">{s.title}</span>
            <span className="muted small">{s.hint}</span>
          </label>
          <ClueBox stepKey={s.key} />
          <textarea
            id={`sec-${s.key}`}
            value={sections[s.key]}
            disabled={readOnly}
            rows={s.key === "estimation" ? 7 : 5}
            onChange={(e) => setSection(s.key, e.target.value)}
            spellCheck
          />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ Score */

export function ScorePanel() {
  const ev = useStore((s) => s.evaluation);
  const evaluating = useStore((s) => s.evaluating);
  const evalError = useStore((s) => s.evalError);
  const session = useStore((s) => s.session)!;
  const evaluate = useStore((s) => s.evaluate);
  const setTab = useStore((s) => s.setTab);
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="pane-body">
      <div className="score-actions">
        <button type="button" className="btn" onClick={() => void evaluate()} disabled={evaluating}>
          {evaluating ? "Grading…" : ev ? "Re-evaluate" : "Evaluate my design"}
        </button>
        <span className="muted small">
          {session.evaluationCount}/{session.limits.maxEvaluations} used
        </span>
      </div>
      {evalError && <p className="error">{evalError}</p>}
      {!ev && !evaluating && (
        <p className="muted">
          Evaluating checks your diagram against the rubric and grades your written answers. Your reference answer unlocks after the first evaluation.
        </p>
      )}
      {ev && (
        <>
          <div className="total">
            <span className="big">{ev.total}</span>
            <span className="muted">/ 100</span>
            {ev.hintPenalty > 0 && <span className="chip">−{ev.hintPenalty} for hints</span>}
          </div>
          <div className="meter">
            <i style={{ width: `${Math.min(100, ev.total)}%` }} />
          </div>
          <p className="summary">{ev.summary}</p>
          <div className="split">
            <div>
              <div className="eyebrow">Diagram</div>
              <b>
                {ev.deterministic.earned}/{ev.deterministic.max}
              </b>
            </div>
            <div>
              <div className="eyebrow">Written answers</div>
              <b>
                {ev.llm.earned}/{ev.llm.max}
              </b>
              <span className="chip">{ev.llm.mode === "llm" ? "AI graded" : "keyword estimate"}</span>
            </div>
          </div>
          {ev.llm.note && <p className="note">{ev.llm.note}</p>}
          <div className="cats">
            {Object.entries(ev.byCategory).map(([k, v]) => (
              <div key={k} className="cat">
                <span>{catName(k)}</span>
                <div className="meter sm">
                  <i style={{ width: `${v.max ? (v.earned / v.max) * 100 : 0}%` }} />
                </div>
                <span className="mono small">
                  {v.earned}/{v.max}
                </span>
              </div>
            ))}
          </div>
          <div className="items">
            {ev.items.map((i) => {
              const full = i.earned >= i.weight;
              return (
                <div key={i.id} className="item">
                  <span className={`chip ${i.kind === "deterministic" ? (i.passed ? "pass" : "miss") : full ? "pass" : i.earned > 0 ? "part" : "miss"}`}>
                    {i.kind === "deterministic" ? (i.passed ? "pass" : "miss") : full ? "full" : i.earned > 0 ? "partial" : "miss"}
                  </span>
                  <div>
                    <div>{i.description}</div>
                    <div className="muted small">
                      {catName(i.category)} · {i.kind === "deterministic" ? "diagram" : "written"}
                    </div>
                    {i.kind === "llm" && (i.evidence || i.missing.length > 0) && (
                      <>
                        <button type="button" className="link" onClick={() => setOpen(open === i.id ? null : i.id)}>
                          {open === i.id ? "Hide details" : "Details"}
                        </button>
                        {open === i.id && (
                          <div className="detail">
                            {i.evidence && <p>{i.evidence}</p>}
                            {i.missing.length > 0 && (
                              <>
                                <b className="small">Not yet covered</b>
                                <ul>{i.missing.map((m) => <li key={m}>{m}</li>)}</ul>
                              </>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  <span className="mono small">
                    {i.earned}/{i.weight}
                  </span>
                </div>
              );
            })}
          </div>
          <DesignReportView />
          <button type="button" className="btn ghost" onClick={() => setTab("review")}>
            See the reference answer
          </button>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ Review */

export function ReviewPanel() {
  const review = useStore((s) => s.review);
  const ev = useStore((s) => s.evaluation);
  const loadReview = useStore((s) => s.loadReview);
  const viewReference = useStore((s) => s.viewReference);
  const toggle = useStore((s) => s.toggleReference);
  const loadMine = useStore((s) => s.loadReferenceAsMine);
  const readOnly = useStore((s) => s.readOnly);
  const [err, setErr] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    if (ev && !review) loadReview().catch((e: Error) => setErr(e.message));
  }, [ev, review, loadReview]);

  if (!ev) {
    return (
      <div className="pane-body">
        <p className="muted">The reference answer unlocks after you evaluate your design once. Try it first, then compare.</p>
      </div>
    );
  }
  if (err) return <div className="pane-body"><p className="error">{err}</p></div>;
  if (!review) return <div className="pane-body muted">Loading…</div>;
  const r = review.referenceSolution;

  return (
    <div className="pane-body">
      <h2>Reference answer</h2>
      <p>{review.summary}</p>
      <div className="row">
        <button type="button" className="btn" onClick={() => toggle()}>
          {viewReference ? "Back to my design" : "Show reference on canvas"}
        </button>
        {!readOnly && (
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              if (!confirm) return setConfirm(true);
              loadMine();
              setConfirm(false);
            }}
          >
            {confirm ? "Replace my diagram? Click to confirm" : "Copy reference into my design"}
          </button>
        )}
      </div>
      <div>
        <h3>Capacity estimate</h3>
        <div className="scroll-x">
          <table>
            <thead>
              <tr>
                <th>Quantity</th>
                <th className="num">Result</th>
              </tr>
            </thead>
            <tbody>
              {review.scale.estimates.map((e) => (
                <tr key={e.name}>
                  <td>
                    <b>{e.name}</b>
                    <div className="mono muted small">{e.formula}</div>
                    <div className="muted">{e.explanation}</div>
                  </td>
                  <td className="num mono">{fmtUnit(e.value, e.unit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <h3>Key decisions</h3>
        {r.keyDecisions.map((k) => (
          <div key={k.decision} className="decision">
            <b>{k.decision}:</b> {k.chosen}
            <div className="muted small">
              Alternatives: {k.alternatives.join("; ")}. {k.tradeoff}
            </div>
          </div>
        ))}
      </div>
      <div>
        <h3>API</h3>
        {r.apiDesign.map((a) => (
          <div key={a.method + a.path} className="decision">
            <span className="mono">
              {a.method} {a.path}
            </span>
            <div className="muted small">{a.description}</div>
          </div>
        ))}
      </div>
      <div>
        <h3>Data model</h3>
        {r.dataModel.map((m) => (
          <div key={m.entity} className="decision">
            <b>{m.entity}</b> <span className="mono small">{m.fields.join(", ")}</span>
            {m.rationale && <div className="muted small">{m.rationale}</div>}
          </div>
        ))}
      </div>
      <div>
        <h3>Failure modes</h3>
        {r.failureModes.map((f) => (
          <div key={f.failure} className="decision">
            <b>{f.failure}</b>
            <div className="muted small">
              {f.impact} → {f.mitigation}
            </div>
          </div>
        ))}
      </div>
      <div>
        <h3>Common mistakes</h3>
        <ul>{review.commonMistakes.map((m) => <li key={m}>{m}</li>)}</ul>
      </div>
      <div>
        <h3>How the written answer is graded</h3>
        {review.rubric.filter((x) => x.expectedPoints).map((x) => (
          <details key={x.id}>
            <summary>{x.description}</summary>
            <ul>{x.expectedPoints!.map((p) => <li key={p}>{p}</li>)}</ul>
          </details>
        ))}
      </div>
    </div>
  );
}


/* ------------------------------------------------------------------ Interview (questions from the interviewer) */

export function InterviewPanel() {
  const questions = useStore((s) => s.questions);
  const design = useStore((s) => s.design);
  const answerQuestion = useStore((s) => s.answerQuestion);
  const readOnly = useStore((s) => s.readOnly);
  const select = useStore.getState().setSelection;
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [busy, setBusy] = useState<number | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function send(id: number) {
    const text = (drafts[id] ?? "").trim();
    if (!text) return;
    setBusy(id);
    setErr(null);
    try {
      await answerQuestion(id, text);
      setDrafts((d) => ({ ...d, [id]: "" }));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="pane-body">
      <div>
        <h2>Interview</h2>
        <p className="muted small">Your interviewer can ask you questions while you work. They appear here; answer in your own words. You can keep editing the diagram.</p>
      </div>
      {questions.length === 0 && <div className="note">No questions yet. Keep designing; this tab shows a number when the interviewer asks something.</div>}
      {[...questions].reverse().map((q) => {
        const node = q.nodeId ? design.nodes.find((n) => n.id === q.nodeId) : null;
        return (
          <div key={q.id} className={`iq${q.answers.length ? " answered" : ""}`} data-question={q.id}>
            <div className="iq-q">
              <span className="chip">{new Date(q.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span> {q.text}
              {node && (
                <button type="button" className="link" onClick={() => select([node.id], [])}>
                  about: {node.label}
                </button>
              )}
            </div>
            {q.answers.map((a) => (
              <div key={a.id} className="iq-a">
                <span className="eyebrow">You</span>
                {a.text}
              </div>
            ))}
            {!readOnly && (
              <div className="iq-form">
                <textarea
                  rows={q.answers.length ? 2 : 4}
                  placeholder={q.answers.length ? "Add more detail…" : "Type your answer…"}
                  value={drafts[q.id] ?? ""}
                  onChange={(e) => setDrafts((d) => ({ ...d, [q.id]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) void send(q.id);
                  }}
                />
                <button type="button" className="btn" disabled={busy === q.id || !(drafts[q.id] ?? "").trim()} onClick={() => void send(q.id)}>
                  {busy === q.id ? "Sending…" : q.answers.length ? "Send more" : "Send answer"}
                </button>
              </div>
            )}
          </div>
        );
      })}
      {err && <p className="error">{err}</p>}
    </div>
  );
}

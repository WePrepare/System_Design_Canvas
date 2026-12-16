import { useEffect, useState } from "react";
import { PHASES, PHASE_INFO } from "@sdc/core";
import { agent, api, type AgentFindings, type DesignReport, type DrillInfo, type Finding, type Phase } from "./api";
import { download, designToPng } from "./export";
import { useStore } from "./store";

const SEV_LABEL: Record<Finding["severity"], string> = { blocker: "Blocker", significant: "Significant", minor: "Minor", observation: "Observation" };
const SEV_CLASS: Record<Finding["severity"], string> = { blocker: "miss", significant: "part", minor: "", observation: "" };

/** The five-phase bar (spec 2.2). Clicking a phase explains it; students can step forward, never back. */
export function PhaseIndicator({ phase, readOnly, onAdvance }: { phase: Phase; readOnly: boolean; onAdvance?: (p: Phase) => Promise<void> }) {
  const [open, setOpen] = useState<Phase | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const at = PHASES.indexOf(phase);
  const next = PHASES[at + 1];
  const shown = open ?? phase;

  return (
    <div className="phasebar" role="group" aria-label="Interview phases">
      <ol>
        {PHASES.map((p, i) => (
          <li key={p}>
            <button
              type="button"
              className={`pdot${i < at ? " done" : i === at ? " now" : ""}`}
              aria-current={i === at ? "step" : undefined}
              aria-expanded={open === p}
              onClick={() => setOpen(open === p ? null : p)}
              title={PHASE_INFO[p].explainer}
            >
              <i />
              <span>{PHASE_INFO[p].label}</span>
            </button>
          </li>
        ))}
      </ol>
      {onAdvance && !readOnly && next && (
        <button
          type="button"
          className="tbtn"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setErr(null);
            try {
              await onAdvance(next);
              setOpen(null);
            } catch (e) {
              setErr((e as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          Next: {PHASE_INFO[next].label}
        </button>
      )}
      {err && <span className="error small">{err}</span>}
      {open && (
        <div className="pop box" role="note">
          <b>
            {PHASE_INFO[shown].label} · about {PHASE_INFO[shown].minutes} min
          </b>
          <p className="small">{PHASE_INFO[shown].explainer}</p>
        </div>
      )}
    </div>
  );
}

/** Findings as a short list the student can act on, with the gap that matters most called out. */
const NUDGE_TITLE: Record<string, string> = {
  estimate_quantities: "Numbers, please",
  scale_event: "Scale event",
  failure_targets: "Failure round",
  escalation: "New requirement",
};

/** What the round says on its own: the 90 s estimate reminder, the scale event, the early-finish requirement. */
export function NudgeBanner() {
  const session = useStore((s) => s.session);
  const dismissed = useStore((s) => s.dismissedNudges);
  const dismiss = useStore((s) => s.dismissNudge);
  const shown = (session?.nudges ?? []).filter((n) => !dismissed.includes(n.id)).slice(-2);
  if (shown.length === 0) return null;
  return (
    <div className="nudges" role="status" aria-live="polite">
      {shown.map((n) => (
        <div key={n.id} className={`nudge ${n.kind}`}>
          <b>{NUDGE_TITLE[n.kind] ?? "Heads up"}</b>
          <span>{n.text}</span>
          <button type="button" className="link" onClick={() => dismiss(n.id)} aria-label="Dismiss">
            Dismiss
          </button>
        </div>
      ))}
    </div>
  );
}

const ADDRESSED_LABEL = { proactive: "Fixed before anyone asked", prompted: "Fixed after a question", "self-corrected": "Fixed on your own, in time" } as const;

export function DesignReportView() {
  const session = useStore((s) => s.session)!;
  const design = useStore((s) => s.design);
  const problem = useStore((s) => s.problem);
  const ev = useStore((s) => s.evaluation);
  const [rep, setRep] = useState<DesignReport | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    if (!ev) return;
    api.report(session.id).then(setRep).catch((e: Error) => setErr(e.message));
  }, [session.id, ev]);

  if (!ev) return null;
  const labelOf = (id: string) => design.nodes.find((n) => n.id === id)?.label || id;
  const top = rep?.findings[0];

  const run = async (what: string, fn: () => Promise<void>) => {
    setBusy(what);
    setErr(null);
    try {
      await fn();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(null);
    }
  };
  const slug = problem?.id ?? "design";

  return (
    <section className="report" aria-labelledby="rep-h">
      <h3 id="rep-h">Your design, reviewed</h3>
      {err && <p className="error small">{err}</p>}
      {!rep && !err && <p className="muted small">Reading your design…</p>}
      {rep && !rep.usedCanvas && <p className="note">You did not use the canvas. That is fine if you designed out loud; it is noted, not penalised.</p>}
      {rep && rep.usedCanvas && rep.findings.length === 0 && <p className="muted">Nothing stood out on the checks we run. Keep the written reasoning sharp: that is what interviewers weigh most.</p>}
      {rep && rep.findings.length > 0 && (
        <>
          <ul className="findings">
            {rep.findings.map((f) => (
              <li key={f.ruleId + f.nodeIds.join()}>
                <span className={`chip ${SEV_CLASS[f.severity]}`}>{SEV_LABEL[f.severity]}</span>
                <div>
                  <div>{f.statement}</div>
                  <div className="muted small">
                    Ask yourself: {f.probe}
                    {f.nodeIds.length > 0 && <> · on {f.nodeIds.map(labelOf).join(", ")}</>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {rep.addressed.length > 0 && (
            <div className="addressed">
              <h4 className="small">Gaps you closed</h4>
              <ul className="findings">
                {rep.addressed.map((a) => (
                  <li key={a.key}>
                    <span className={`chip ${a.status === "proactive" ? "pass" : ""}`}>{ADDRESSED_LABEL[a.status]}</span>
                    <div>{a.statement}</div>
                  </li>
                ))}
              </ul>
              {rep.addressed.some((a) => a.status === "proactive") && <p className="muted small">Raising a gap yourself, before the interviewer reaches it, is what senior candidates do.</p>}
            </div>
          )}
          {rep.alsoNoticed.length > 0 && (
            <details>
              <summary className="small">Also noticed ({rep.alsoNoticed.length})</summary>
              <ul className="findings">
                {rep.alsoNoticed.map((f) => (
                  <li key={f.ruleId + f.nodeIds.join()}>
                    <span className={`chip ${SEV_CLASS[f.severity]}`}>{SEV_LABEL[f.severity]}</span>
                    <div>{f.statement}</div>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {top && (
            <div className="gap">
              <div className="eyebrow">The gap that matters</div>
              <p>{top.probe}</p>
            </div>
          )}
        </>
      )}
      <div className="row">
        {rep?.canDrill && (
          <button
            type="button"
            className="btn"
            disabled={busy !== null}
            onClick={() => void run("drill", async () => void (location.hash = `#/s/${(await api.drill(session.id)).id}`))}
          >
            {busy === "drill" ? "Starting…" : "Practise: failure-mode drill on this design"}
          </button>
        )}
        <button type="button" className="btn ghost" disabled={busy !== null} onClick={() => void run("json", async () => download(await api.exportJson(session.id), `${slug}-design.json`))}>
          Save as JSON
        </button>
        <button
          type="button"
          className="btn ghost"
          disabled={busy !== null || design.nodes.length === 0}
          onClick={() => void run("png", async () => download(await designToPng(design, problem?.title ?? "Design"), `${slug}-design.png`))}
        >
          Save as PNG
        </button>
      </div>
    </section>
  );
}

/** Failure drill: the same design, phase 5 only. Two components, one question each. */
export function DrillPanel() {
  const session = useStore((s) => s.session)!;
  const [info, setInfo] = useState<DrillInfo | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    api.drillInfo(session.id).then(setInfo).catch((e: Error) => setErr(e.message));
  }, [session.id]);
  return (
    <div className="pane-body">
      <h2>Failure drill</h2>
      <p className="muted">Your design from before, replayed with only the failures phase. For each box below, say out loud (or write in your notes) what users see and how the system recovers.</p>
      {err && <p className="error">{err}</p>}
      {!info && !err && <p className="muted">Loading…</p>}
      {info?.targets.map((t, i) => (
        <div key={t.nodeId} className="decision">
          <b>
            {i + 1}. {t.label}
          </b>
          <div>{t.question}</div>
        </div>
      ))}
      {info && (
        <a className="btn ghost" href={`#/s/${info.of}`}>
          Back to the original design
        </a>
      )}
    </div>
  );
}

/** Interviewer console: what the rules found, ready to ask, plus the phase control. */
export function FindingsPane({ id, phase, onDone }: { id: string; phase: Phase; onDone: () => void }) {
  const [data, setData] = useState<AgentFindings | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [preview, setPreview] = useState<Phase | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = async () => {
    try {
      setData(await agent.findings(id, preview ?? undefined));
      setErr(null);
    } catch (e) {
      setErr((e as Error).message);
    }
  };
  useEffect(() => {
    void load();
    const t = setInterval(() => void load(), 4000);
    return () => clearInterval(t);
  }, [id, preview, phase]);

  const act = async (key: string, fn: () => Promise<unknown>) => {
    setBusy(key);
    try {
      await fn();
      await load();
      onDone();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="pane-body">
      <div>
        <div className="eyebrow">Round phase</div>
        <div className="row phasepick">
          {PHASES.map((p) => (
            <button key={p} type="button" className={`tbtn${p === phase ? " on" : ""}`} aria-pressed={p === phase} disabled={busy !== null || p === phase} onClick={() => void act(`ph-${p}`, () => agent.setPhase(id, p))}>
              {PHASE_INFO[p].label}
            </button>
          ))}
        </div>
        <p className="muted small">Rules cannot fire before their phase, so a half-drawn diagram is never judged as finished.</p>
      </div>
      <label className="check-inline small">
        Preview rules at{" "}
        <select value={preview ?? ""} onChange={(e) => setPreview((e.target.value || null) as Phase | null)}>
          <option value="">current phase ({PHASE_INFO[phase].label})</option>
          {PHASES.map((p) => (
            <option key={p} value={p}>
              {PHASE_INFO[p].label}
            </option>
          ))}
        </select>
      </label>
      {err && <p className="error small">{err}</p>}
      {data && data.probes.length === 0 && <p className="muted">Nothing to probe at this phase.</p>}
      {data?.truncated && <p className="note">Large diagram: only the most severe findings are shown.</p>}
      <ul className="findings">
        {data?.probes.map((f) => (
          <li key={f.ruleId + f.nodeIds.join()}>
            <span className={`chip ${SEV_CLASS[f.severity]}`}>{SEV_LABEL[f.severity]}</span>
            <div>
              <div>{f.statement}</div>
              <div className="muted small">{f.probe}</div>
              <button
                type="button"
                className="btn ghost"
                disabled={f.alreadyAsked || busy !== null || (preview !== null && preview !== phase)}
                title={preview !== null && preview !== phase ? "Move the round to this phase to ask it" : undefined}
                onClick={() => void act(f.ruleId, () => agent.probe(id, f.ruleId, f.nodeIds[0]))}
              >
                {f.alreadyAsked ? "Asked" : "Ask this"}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {data && data.secondary.length > 0 && (
        <details>
          <summary className="small">Also on the same components ({data.secondary.length})</summary>
          <ul className="findings">
            {data.secondary.map((f) => (
              <li key={f.ruleId + f.nodeIds.join()}>
                <span className={`chip ${SEV_CLASS[f.severity]}`}>{SEV_LABEL[f.severity]}</span>
                <div>{f.statement}</div>
              </li>
            ))}
          </ul>
        </details>
      )}
      {data && data.failureTargets.length > 0 && (
        <div>
          <div className="eyebrow">Failure phase: ask about these two</div>
          <ul>{data.failureTargets.map((t) => <li key={t.nodeId}>{t.label}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

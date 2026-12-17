import { useEffect, useMemo, useRef, useState } from "react";
import { ReactFlowProvider } from "@xyflow/react";
import { PHASE_INFO, PHASES, compareDesigns, describeChange, isAnnotation, type Design, type Phase } from "@sdc/core";
import { api, type SnapshotView } from "./api";
import { Canvas } from "./Canvas";
import { fmtClock } from "./util";

interface Step {
  key: string;
  title: string;
  sub: string;
  design: Design;
}

const phaseLabel = (p: string) => PHASE_INFO[p as Phase]?.label ?? p;

/**
 * How the design looked at the end of each phase, and what changed along the way. Read only: it
 * shows the saved snapshots, so nothing here can alter the session.
 */
export function HistoryDialog({ id, current, startedAt, onClose }: { id: string; current: Design; startedAt: string; onClose: () => void }) {
  const [snaps, setSnaps] = useState<SnapshotView[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [at, setAt] = useState<number | null>(null);
  const backRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.snapshots(id).then(setSnaps).catch((e: Error) => setErr(e.message));
  }, [id]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);

  const steps: Step[] = useMemo(() => {
    const t0 = Date.parse(startedAt);
    const done = (snaps ?? []).slice().sort((a, b) => PHASES.indexOf(a.phase as Phase) - PHASES.indexOf(b.phase as Phase) || a.id - b.id);
    const list: Step[] = done.map((s) => ({
      key: `s${s.id}`,
      title: `End of ${phaseLabel(s.phase)}`,
      sub: `${fmtClock(Math.max(0, (Date.parse(s.ts) - t0) / 1000))} in · ${s.design.nodes.filter((n) => !isAnnotation(n.type)).length} components`,
      design: s.design,
    }));
    list.push({ key: "now", title: "Now", sub: `${current.nodes.filter((n) => !isAnnotation(n.type)).length} components`, design: current });
    return list;
  }, [snaps, current, startedAt]);

  const idx = at === null ? steps.length - 1 : Math.min(at, steps.length - 1);
  const step = steps[idx];
  const changes = useMemo(() => (step ? describeChange(compareDesigns(idx > 0 ? steps[idx - 1].design : null, step.design)) : []), [steps, idx, step]);

  return (
    <div className="modal-back" ref={backRef} onMouseDown={(e) => e.target === backRef.current && onClose()}>
      <div className="modal box photo history" role="dialog" aria-modal="true" aria-labelledby="hist-h">
        <h2 id="hist-h">How the design grew</h2>
        {err && <p className="error small" role="alert">{err}</p>}
        {!snaps && !err && <p role="status">Loading…</p>}
        {snaps && snaps.length === 0 && <p className="muted small">No phase has finished yet. Each time you move to the next phase, the design as it stood is saved here.</p>}
        {snaps && (
          <div className="hist-body">
            <ol className="hist-steps" aria-label="Points in the session">
              {steps.map((s, i) => (
                <li key={s.key}>
                  <button type="button" className="hist-step" aria-current={i === idx ? "step" : undefined} onClick={() => setAt(i)}>
                    <b>{s.title}</b>
                    <span className="small muted">{s.sub}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="hist-view">
              <div className="photo-canvas" aria-label={`The design at: ${step.title}`}>
                <ReactFlowProvider key={step.key}>
                  <Canvas design={step.design} readOnly />
                </ReactFlowProvider>
              </div>
              <div className="hist-changes" aria-live="polite">
                <h3>{idx === 0 ? "What was drawn" : `Since ${steps[idx - 1].title.toLowerCase()}`}</h3>
                {changes.length ? (
                  <ul className="small">
                    {changes.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="small muted">Nothing changed that a reader would notice (boxes may have moved).</p>
                )}
              </div>
            </div>
          </div>
        )}
        <div className="row">
          <button type="button" className="btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

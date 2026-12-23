import { useEffect, useRef, useState } from "react";
import { ReactFlowProvider, useReactFlow, useViewport } from "@xyflow/react";
import { api } from "./api";
import { Canvas } from "./Canvas";
import { Inspector } from "./Inspector";
import { Palette } from "./Palette";
import { OutlineEditor } from "./Outline";
import { HistoryDialog } from "./History";
import { PhotoDialog } from "./Vision";
import { DrillPanel, NudgeBanner, PhaseIndicator } from "./Phase";
import { BriefPanel, InterviewPanel, ReviewPanel, ScorePanel, WritePanel } from "./Panels";
import { useStore, type Tab } from "./store";
import { Glyph, Sep, ToolButton } from "./toolbar-parts";
import { fmtClock, HOST_THEME, useNow, useTheme } from "./util";

/** Undo/redo and zoom, always visible above the canvas. */
function CanvasToolbar() {
  const design = useStore((s) => s.design);
  const canUndo = useStore((s) => s.past.length > 0);
  const canRedo = useStore((s) => s.future.length > 0);
  const readOnly = useStore((s) => s.readOnly);
  const viewReference = useStore((s) => s.viewReference);
  const review = useStore((s) => s.review);
  const showLabels = useStore((s) => s.showLabels);
  const { undo, redo, clearDesign, toggleReference, toggleLabels } = useStore.getState();
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const { zoom } = useViewport();
  const lock = readOnly || viewReference;

  return (
    <div className="box toolbar" role="toolbar" aria-label="Canvas tools">
      {viewReference ? (
        <>
          <b>Reference answer (read only)</b>
          <button type="button" className="tbtn" onClick={() => toggleReference(false)}>
            Back to my design
          </button>
        </>
      ) : (
        <>
          <ToolButton title="Undo (Ctrl+Z)" disabled={lock || !canUndo} onClick={undo}>
            <Glyph name="undo" />
          </ToolButton>
          <ToolButton title="Redo (Ctrl+Shift+Z)" disabled={lock || !canRedo} onClick={redo}>
            <Glyph name="redo" />
          </ToolButton>
          <Sep />
        </>
      )}
      <ToolButton title="Zoom out (-)" onClick={() => void zoomOut({ duration: 120 })}>
        <Glyph name="minus" />
      </ToolButton>
      <span className="zoom-pct" aria-label="Zoom level">
        {Math.round(zoom * 100)}%
      </span>
      <ToolButton title="Zoom in (+)" onClick={() => void zoomIn({ duration: 120 })}>
        <Glyph name="plus" />
      </ToolButton>
      <ToolButton title="Fit to screen" onClick={() => void fitView({ padding: 0.18, duration: 200, maxZoom: 1.1 })}>
        <Glyph name="fit" />
      </ToolButton>
      <span className="muted small count">
        {design.nodes.length} items · {design.edges.length} arrows
      </span>
      <label className="check-inline">
        <input type="checkbox" checked={showLabels} onChange={toggleLabels} /> Arrow labels
      </label>
      {!viewReference && review && (
        <button type="button" className="tbtn" onClick={() => toggleReference(true)}>
          Compare with reference
        </button>
      )}
      {!lock && design.nodes.length > 0 && (
        <button
          type="button"
          className="tbtn"
          onClick={() => {
            if (window.confirm("Remove every item and arrow? Your written answers are kept. You can undo this.")) clearDesign();
          }}
        >
          Clear
        </button>
      )}
    </div>
  );
}

export function Workspace({ id, embed, readOnlyParam }: { id: string; embed: boolean; readOnlyParam: boolean }) {
  const { openSession, closeSession, refreshLive, flushSave, clearSelection } = useStore.getState();
  const session = useStore((s) => s.session);
  const problem = useStore((s) => s.problem);
  const design = useStore((s) => s.design);
  const tab = useStore((s) => s.tab);
  const setTab = useStore((s) => s.setTab);
  const save = useStore((s) => s.save);
  const saveError = useStore((s) => s.saveError);
  const loadError = useStore((s) => s.loadError);
  const readOnly = useStore((s) => s.readOnly);
  const review = useStore((s) => s.review);
  const viewReference = useStore((s) => s.viewReference);
  const evaluating = useStore((s) => s.evaluating);
  const evaluate = useStore((s) => s.evaluate);
  const questions = useStore((s) => s.questions);
  const [theme, cycleTheme] = useTheme();
  const now = useNow();
  const expired = useRef(false);
  const paneRef = useRef<HTMLDivElement>(null);
  const seenQuestions = useRef(0);
  // canvas or outline (the structured text mode, EC-8.10); remembered between visits
  const [photoOpen, setPhotoOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [view, setViewState] = useState<"canvas" | "outline">(() => (localStorage.getItem("sdc-view") === "outline" ? "outline" : "canvas"));
  const setView = (v: "canvas" | "outline") => {
    localStorage.setItem("sdc-view", v);
    setViewState(v);
  };

  useEffect(() => {
    paneRef.current?.scrollTo({ top: 0 });
  }, [tab]);

  useEffect(() => {
    seenQuestions.current = 0;
    void openSession(id, readOnlyParam);
    return () => closeSession();
  }, [id, readOnlyParam, openSession, closeSession]);

  const interviewing = session?.mode === "interview" || questions.length > 0;
  // A host's interview (M06 embeds an interview-mode session): the round is the host's, so no photo
  // upload, no history and no self-grading, which would show the review and its reference answer.
  const hosted = embed && session?.mode === "interview";
  useEffect(() => {
    const t = setInterval(() => void refreshLive(), interviewing ? 2500 : 5000);
    const onHide = () => void flushSave();
    window.addEventListener("beforeunload", onHide);
    return () => {
      clearInterval(t);
      window.removeEventListener("beforeunload", onHide);
    };
  }, [refreshLive, flushSave, interviewing]);

  // In an interview, bring a brand-new question to the front so it is not missed.
  useEffect(() => {
    if (questions.length > seenQuestions.current && session?.mode === "interview" && seenQuestions.current > 0) setTab("interview");
    seenQuestions.current = questions.length;
  }, [questions.length, session?.mode, setTab]);

  useEffect(() => {
    if (!embed || !session) return;
    window.parent.postMessage({ source: "sdc", type: "ready", sessionId: session.id, problemId: session.problemId }, "*");
  }, [embed, session?.id]);

  useEffect(() => {
    if (embed && save === "saved" && session) window.parent.postMessage({ source: "sdc", type: "design-saved", sessionId: session.id, nodes: design.nodes.length, edges: design.edges.length }, "*");
  }, [embed, save]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !(e.target as HTMLElement)?.closest("input, textarea")) clearSelection();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [clearSelection]);

  if (loadError) {
    return (
      <div className="center-msg">
        <h2>Could not open this session</h2>
        <p className="error">{loadError}</p>
        <a className="btn" href="#/">
          Back to problems
        </a>
      </div>
    );
  }
  if (!session || !problem) return <div className="center-msg muted">Loading…</div>;

  const elapsed = (now - Date.parse(session.createdAt)) / 1000;
  const limit = problem.estimatedMinutes * 60;
  const remaining = limit - elapsed;
  const timeUp = session.mode === "timed" && remaining <= 0;
  if (timeUp && !expired.current) {
    expired.current = true;
    void api.event(session.id, "timer_expired");
  }
  const shown = viewReference && review ? review.referenceDesign : design;
  const lock = readOnly || viewReference;
  const unanswered = questions.filter((q) => q.answers.length === 0).length;

  const tabs: Array<[Tab, string]> = [
    ...(session.drillOf ? ([["drill", "Drill"]] as Array<[Tab, string]>) : []),
    ...(interviewing ? ([["interview", "Interview"]] as Array<[Tab, string]>) : []),
    ["brief", "Brief"],
    ["write", "Write-up"],
    ["score", "Score"],
    ["review", "Reference"],
  ];

  const saveText =
    save === "offline" ? "Offline: changes kept on this device" : save === "saving" ? "Saving…" : save === "dirty" ? "Unsaved changes" : save === "error" ? `Save failed: ${saveError}` : readOnly ? "Read only" : "Saved";

  return (
    <div className={`workspace${embed ? " embed" : ""}`}>
      <header className="wbar">
        {!embed && (
          <a className="back" href="#/" title="All problems">
            ←
          </a>
        )}
        <div className="wtitle">
          <b>{problem.title}</b>
          <span className="chip">L{problem.difficulty}</span>
          <span className="chip">{session.mode}</span>
        </div>
        <PhaseIndicator phase={session.phase} readOnly={readOnly || timeUp} onAdvance={useStore.getState().advancePhase} />
        <span className={`timer${timeUp ? " up" : ""}`} title={session.mode === "timed" ? "Time remaining" : "Time elapsed"}>
          {session.mode === "timed" ? (timeUp ? "Time's up" : fmtClock(remaining)) : fmtClock(elapsed)}
        </span>
        <span className={`savestate ${save}`}>
          {saveText}
          {save === "error" && (
            <button type="button" className="link" onClick={() => void flushSave()}>
              Retry
            </button>
          )}
        </span>
        <div className="viewswitch" role="group" aria-label="Design view">
          <button type="button" aria-pressed={view === "canvas"} onClick={() => setView("canvas")}>
            Canvas
          </button>
          <button type="button" aria-pressed={view === "outline"} onClick={() => setView("outline")}>
            Outline
          </button>
        </div>
        {!readOnly && !hosted && (
          <button type="button" className="themebtn" onClick={() => setPhotoOpen(true)} title="Start from a photo of a whiteboard or page">
            From a photo
          </button>
        )}
        {!hosted && (
          <button type="button" className="themebtn" onClick={() => setHistoryOpen(true)} title="See the design at the end of each phase">
            History
          </button>
        )}
        {!HOST_THEME && (
          <button type="button" className="themebtn" onClick={cycleTheme} title="Cycle theme">
            Theme: {theme}
          </button>
        )}
        {!readOnly && !hosted && (
          <button type="button" className="btn" onClick={() => void evaluate()} disabled={evaluating}>
            {evaluating ? "Grading…" : "Evaluate"}
          </button>
        )}
      </header>
      {!readOnly && <NudgeBanner />}
      {historyOpen && session && <HistoryDialog id={id} current={design} startedAt={session.createdAt} onClose={() => setHistoryOpen(false)} />}
      {photoOpen && (
        <ReactFlowProvider>
          <PhotoDialog onClose={() => setPhotoOpen(false)} />
        </ReactFlowProvider>
      )}

      <ReactFlowProvider>
        <main className={`wmain${lock || view === "outline" ? " nopalette" : ""}`}>
          {!lock && view === "canvas" && <Palette level={problem.difficulty} disabled={lock} />}
          {view === "outline" ? (
            <section className="stage outlinestage">
              <OutlineEditor design={shown} readOnly={lock} level={problem.difficulty} />
            </section>
          ) : (
            <section className="stage">
              <CanvasToolbar />
              <Canvas design={shown} readOnly={lock} />
              <Inspector readOnly={lock} />
            </section>
          )}
          <aside className="box side">
            <div className="tabs" role="tablist">
              {tabs.map(([k, label]) => (
                <button key={k} type="button" role="tab" className="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
                  {label}
                  {k === "interview" && unanswered > 0 && (
                    <span className="badge" aria-label={`${unanswered} unanswered`}>
                      {unanswered}
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="pane" ref={paneRef}>
              {tab === "drill" && session.drillOf && <DrillPanel />}
              {tab === "interview" && <InterviewPanel />}
              {tab === "brief" && <BriefPanel />}
              {tab === "write" && <WritePanel readOnly={readOnly} />}
              {tab === "score" && <ScorePanel />}
              {tab === "review" && <ReviewPanel />}
            </div>
          </aside>
        </main>
      </ReactFlowProvider>
    </div>
  );
}

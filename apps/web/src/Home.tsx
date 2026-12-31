import { useEffect, useState } from "react";
import type { ProblemSummary } from "@sdc/core";
import { api, type Meta } from "./api";
import { forgetLocalCopy } from "./sync";
import { HOST_THEME, SMALL_SCREEN_PX, useSmallScreen, useTheme } from "./util";

interface Recent {
  id: string;
  problemId: string;
  title: string;
  ts: number;
}
const loadRecent = (): Recent[] => {
  try {
    return JSON.parse(localStorage.getItem("sdc-recent") ?? "[]");
  } catch {
    return [];
  }
};
const saveRecent = (r: Recent) => {
  try {
    const rest = loadRecent().filter((x) => x.id !== r.id);
    localStorage.setItem("sdc-recent", JSON.stringify([r, ...rest].slice(0, 8)));
  } catch {
    /* storage unavailable */
  }
};

const dropRecent = (id: string): Recent[] => {
  const rest = loadRecent().filter((x) => x.id !== id);
  try {
    localStorage.setItem("sdc-recent", JSON.stringify(rest));
  } catch {
    /* storage unavailable */
  }
  return rest;
};
const shortTitle = (t: string) => t.replace(/^Design (a |an )?/, "").replace(/\s*\(.*\)/, "");

export function Home() {
  const [meta, setMeta] = useState<Meta | null>(null);
  const [problems, setProblems] = useState<ProblemSummary[]>([]);
  const [level, setLevel] = useState(0);
  const [aiOnly, setAiOnly] = useState(false);
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<ProblemSummary | null>(null);
  const small = useSmallScreen();
  const [mode, setMode] = useState<"practice" | "timed">("practice");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [theme, cycleTheme] = useTheme();
  const [recent, setRecent] = useState(loadRecent);
  // the practice whose × was pressed once: the second press deletes it (a framed page may not open a confirm box)
  const [asking, setAsking] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api.meta(), api.problems()])
      .then(([m, p]) => {
        setMeta(m);
        setProblems(p);
      })
      .catch((e: Error) => setErr(e.message));
  }, []);

  async function start() {
    if (!picked) return;
    setBusy(true);
    setErr(null);
    try {
      const s = await api.createSession(picked.id, mode);
      saveRecent({ id: s.id, problemId: picked.id, title: picked.title, ts: Date.now() });
      location.hash = `#/s/${s.id}`;
    } catch (e) {
      setErr((e as Error).message);
      setBusy(false);
    }
  }

  async function remove(r: Recent) {
    if (asking !== r.id) return setAsking(r.id);
    setAsking(null);
    setErr(null);
    try {
      await api.removeSession(r.id);
    } catch (e) {
      // already gone from the server: clear it here too
      if ((e as Error).message !== "session not found") return setErr((e as Error).message);
    }
    forgetLocalCopy(r.id);
    setRecent(dropRecent(r.id));
  }

  const shown = problems.filter((p) => (!level || p.difficulty === level) && (!aiOnly || p.tags.includes("ai")) && (!q || `${p.title} ${p.tags.join(" ")} ${p.concepts.join(" ")}`.toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="home">
      <header className="hhead">
        <div>
          <h1>System Design Canvas</h1>
          <p className="muted">Draw the architecture, write the reasoning, get graded against a reference answer. {meta ? `${problems.length} problems, four levels.` : ""}</p>
        </div>
        {!HOST_THEME && (
          <div className="row">
            <a className="themebtn" href="#/interview">Interviewer</a>
            <button type="button" className="themebtn" onClick={cycleTheme}>
              Theme: {theme}
            </button>
          </div>
        )}
      </header>

      {err && <p className="error">{err}</p>}

      {recent.length > 0 && (
        <section className="recent">
          <h3>Continue</h3>
          <div className="plist">
            {recent.map((r) => (
              <span key={r.id} className="prob">
                <a href={`#/s/${r.id}`}>{shortTitle(r.title)}</a>
                <button type="button" className="link" onClick={() => void remove(r)} onBlur={() => setAsking(null)} aria-label={`Delete ${shortTitle(r.title)}`} title="Delete the design, your answers and the scores for good">
                  {asking === r.id ? "Delete for good?" : "×"}
                </button>
              </span>
            ))}
          </div>
        </section>
      )}

      <div className="filters">
        <div className="levels">
          <button type="button" className="lvlbtn" aria-pressed={level === 0 && !aiOnly} onClick={() => { setLevel(0); setAiOnly(false); }}>
            All
          </button>
          {meta?.levels.map((l) => (
            <button key={l.level} type="button" className="lvlbtn" aria-pressed={level === l.level} onClick={() => setLevel(l.level)}>
              <b>L{l.level}</b> {l.name} <span className="cnt">{l.count}</span>
            </button>
          ))}
          <button type="button" className="lvlbtn" aria-pressed={aiOnly} onClick={() => setAiOnly((v) => !v)}>
            AI systems <span className="cnt">{problems.filter((p) => p.tags.includes("ai")).length}</span>
          </button>
        </div>
        <input className="search" type="search" placeholder="Search problems or concepts" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="cards">
        {shown.map((p) => (
          <button key={p.id} type="button" className="card" onClick={() => setPicked(p)}>
            <div className="eyebrow">
              Level {p.difficulty} · {meta?.levels[p.difficulty - 1]?.name} · ~{p.estimatedMinutes} min
            </div>
            <h3>{p.title.replace(/^Design (a |an )?/, "")}</h3>
            <div className="tags">
              {p.tags.slice(0, 4).map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </button>
        ))}
        {meta && shown.length === 0 && <p className="muted">No problems match.</p>}
      </div>

      {picked && (
        <div className="modal-back" onClick={() => !busy && setPicked(null)}>
          <div className="modal box" role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
            <div className="eyebrow">Level {picked.difficulty}</div>
            <h2>{picked.title}</h2>
            {small && (
              <p className="note photo-ask part" role="alert">
                Design practice needs a larger screen, at least {SMALL_SCREEN_PX}px wide, to fit the canvas and the panels. Open this on a laptop or desktop, or rotate and widen the window. You can still browse problems here.
              </p>
            )}
            <fieldset disabled={small}>
              <legend>How do you want to practice?</legend>
              <label className="radio">
                <input type="radio" checked={mode === "practice"} onChange={() => setMode("practice")} />
                <span>
                  <b>Practice</b> — hints available (−2 points each), no clock pressure.
                </span>
              </label>
              <label className="radio">
                <input type="radio" checked={mode === "timed"} onChange={() => setMode("timed")} />
                <span>
                  <b>Timed</b> — {picked.estimatedMinutes}-minute countdown, no hints.
                </span>
              </label>
            </fieldset>
            <div className="row">
              <button type="button" className="btn" onClick={() => void start()} disabled={busy || small}>
                {busy ? "Starting…" : "Start"}
              </button>
              <button type="button" className="btn ghost" onClick={() => setPicked(null)} disabled={busy}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* System Design IRL reels: the timeline engine.
 *
 * An episode page loads, in order: ../kit/reel.css, voice.js (window.VOICE, made by voice.py),
 * ../kit/reel.js, then its own script that sets window.EPISODE and registers scenes with R.scene().
 *
 * Everything on screen is a pure function of t (seconds): no CSS animations or transitions, no timers,
 * no Math.random() without R.rand(seed). The renderer calls renderAt(t) for every frame.
 *
 * Time anchors come from the voice, so re-voicing keeps picture and sound in step:
 *   R.t("hook1")            start of line "hook1"        R.t("hook1", "end")   its end
 *   R.w("hook1", "million") start of that word in it     R.w("hook1", 3)       start of its 4th word
 */
(function () {
  const V = window.VOICE || { total: 10, lines: [], words: [] };
  const R = (window.R = {});
  const lines = Object.fromEntries(V.lines.map((l) => [l.id, l]));

  // ---------- maths ----------
  R.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  R.lerp = (a, b, p) => a + (b - a) * p;
  R.ease = {
    lin: (x) => x,
    out: (x) => 1 - Math.pow(1 - x, 3),
    in: (x) => x * x * x,
    inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    back: (x) => { const c = 1.5; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  };
  /** 0..1 as t goes from a to b (clamped), eased. */
  R.ramp = (t, a, b, ease = R.ease.out) => ease(R.clamp((t - a) / Math.max(b - a, 1e-6)));
  /** Deterministic pseudo-random in [0,1) for an integer seed. */
  R.rand = (seed) => { const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

  // ---------- voice anchors ----------
  R.line = (id) => { const l = lines[id]; if (!l) throw new Error("no voice line " + id); return l; };
  R.t = (id, which = "start") => R.line(id)[which];
  R.w = (id, word) => {
    const ws = V.words.filter((w) => w.line === id);
    if (typeof word === "number") return ws[word].s;
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9.%]/g, "");
    const hit = ws.find((w) => norm(w.w) === norm(word)) || ws.find((w) => norm(w.w).startsWith(norm(word)));
    if (!hit) throw new Error(`no word "${word}" in line ${id}`);
    return hit.s;
  };
  const at = (x) => (typeof x === "number" ? x : Array.isArray(x) ? (typeof x[1] === "string" && x[1] !== "end" ? R.w(x[0], x[1]) : R.t(x[0], x[1] || "start")) + (x[2] || 0) : R.t(x));

  // ---------- helpers for scenes ----------
  /** Fade + rise in over `dur` seconds from time a. Returns the progress. */
  R.enter = (el, t, a, dur = 0.45, dy = 36) => {
    const p = R.ramp(t, a, a + dur);
    el.style.opacity = p;
    el.style.transform = `translateY(${(1 - p) * dy}px)`;
    return p;
  };
  R.fmt = (n, dp = 0) => n.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });
  /** Show v1 whole once p leaves 0, nothing before: a half-counted number on a paused frame is a false figure. */
  R.count = (el, v0, v1, p, fmt = (x) => R.fmt(Math.round(x))) => { el.textContent = p > 0 ? fmt(v1) : ""; };
  /** Typewriter: show the first p of text, with a caret while typing. */
  R.type = (el, text, p, caret = true) => {
    const n = Math.round(text.length * R.clamp(p));
    el.textContent = text.slice(0, n) + (caret && p > 0 && p < 1 ? "▍" : "");
  };
  /** A point along an SVG path element, 0..1. */
  R.along = (path, p) => { const L = path.getTotalLength(); return path.getPointAtLength(L * R.clamp(p)); };

  // ---------- scenes ----------
  const scenes = [];
  /**
   * R.scene(selector, { from, to, fadeIn, fadeOut, update(t, local, el) })
   * from / to: a line id ("hook1"), a number of seconds, or [lineId, "end"|word, offsetSeconds].
   * The scene is visible from `from` to `to` (fading over fadeIn / fadeOut seconds); update() runs while visible,
   * with local = t - from.
   */
  R.scene = (sel, opt) => scenes.push({ el: document.querySelector(sel), fadeIn: 0.35, fadeOut: 0.3, ...opt });

  // ---------- moods: background glow + caption pill colour ----------
  const MOODS = {
    neutral: ["rgba(30,120,160,.34)", "rgba(110,70,170,.22)"],
    problem: ["rgba(200,40,60,.36)", "rgba(140,40,60,.24)"],
    fix: ["rgba(30,170,100,.34)", "rgba(30,120,140,.24)"],
    amber: ["rgba(200,130,20,.30)", "rgba(120,70,30,.22)"],
  };

  // ---------- captions ----------
  function chunks() {
    const out = [];
    for (const l of V.lines) {
      const ws = V.words.filter((w) => w.line === l.id);
      let cur = [];
      let len = 0;
      ws.forEach((w, i) => {
        cur.push(w);
        len += w.w.length + 1;
        const punct = /[,.;:?!]$/.test(w.w);
        const next = ws[i + 1];
        if (!next || cur.length >= 4 || len >= 22 || (punct && cur.length >= 2) || /[.?!]$/.test(w.w)) {
          out.push({ words: cur, line: l.id, s: cur[0].s, e: cur[cur.length - 1].e });
          cur = [];
          len = 0;
        }
      });
    }
    return out;
  }

  function build() {
    const E = window.EPISODE || {};
    const stage = document.getElementById("stage");
    const bg = document.createElement("div");
    bg.className = "bg";
    bg.innerHTML = '<div class="grid"></div>' +
      Object.keys(MOODS).map((m) => `<div class="glow a" data-m="${m}" style="left:-260px;top:120px;background:${MOODS[m][0]}"></div>` +
        `<div class="glow b" data-m="${m}" style="left:260px;top:980px;background:${MOODS[m][1]}"></div>`).join("") +
      '<div class="vignette"></div>';
    stage.prepend(bg);
    const hud = document.createElement("header");
    hud.className = "hud";
    hud.innerHTML = `<span class="hud-dot"></span>SYSTEM DESIGN IRL<span class="ep">${E.code || ""}</span><div class="bar"><i></i></div>`;
    stage.appendChild(hud);
    const cap = document.createElement("div");
    cap.className = "cap";
    stage.appendChild(cap);
    const src = document.createElement("footer");
    src.className = "src";
    src.textContent = `Simplified, based on public sources, as of ${E.asof || "?"}. ${E.source || ""}`;
    stage.appendChild(src);
  }

  let CH = [];
  let moodTimes = [];
  const glows = () => [...document.querySelectorAll(".bg .glow")];

  function moodWeights(t) {
    // moods: [[anchor, name], ...] in time order; 0.8 s cross-fade at each change
    const w = Object.fromEntries(Object.keys(MOODS).map((m) => [m, 0]));
    if (!moodTimes.length) { w.neutral = 1; return w; }
    let cur = "neutral";
    let prev = "neutral";
    let since = -99;
    for (const [tm, m] of moodTimes) if (t >= tm) { prev = cur; cur = m; since = tm; }
    const p = R.ramp(t, since, since + 0.8, R.ease.inOut);
    w[prev] += 1 - p;
    w[cur] += p;
    return w;
  }

  function drawCaptions(t, mood) {
    const cap = document.querySelector(".cap");
    let c = null;
    for (let i = 0; i < CH.length; i++) {
      const next = CH[i + 1];
      const until = next ? Math.min(next.s, CH[i].e + 0.6) : CH[i].e + 0.6;
      if (t >= CH[i].s - 0.05 && t < until) { c = CH[i]; break; }
    }
    cap.className = "cap " + mood;
    if (!c) { cap.innerHTML = ""; return; }
    const ws = c.words;
    let html = "";
    ws.forEach((w, i) => {
      const nextS = ws[i + 1] ? ws[i + 1].s : w.e + 0.4;
      const cls = t >= w.s && t < nextS ? "now" : t >= nextS ? "said" : "";
      html += `<span class="${cls}">${w.w.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`;
    });
    cap.innerHTML = html;
  }

  window.TOTAL = V.total;
  window.renderAt = function (t) {
    const E = window.EPISODE || {};
    document.querySelector(".hud .bar i").style.width = (100 * R.clamp(t / V.total)) + "%";
    const w = moodWeights(t);
    for (const g of glows()) {
      const drift = g.classList.contains("a") ? Math.sin(t * 0.25) * 40 : Math.cos(t * 0.21) * 50;
      g.style.opacity = w[g.dataset.m];
      g.style.transform = `translate(${drift}px, ${-drift * 0.6}px)`;
    }
    const mood = Object.entries(w).sort((a, b) => b[1] - a[1])[0][0];
    for (const s of scenes) {
      const a = at(s.from);
      const b = s.to === undefined ? V.total + 1 : at(s.to);
      const vis = R.ramp(t, a, a + s.fadeIn, R.ease.out) * (1 - R.ramp(t, b - s.fadeOut, b, R.ease.in));
      s.el.style.opacity = vis;
      s.el.style.visibility = vis > 0.001 ? "visible" : "hidden";
      if (vis > 0.001 && s.update) s.update(t, t - a, s.el);
    }
    if (E.update) E.update(t);
    if (!E.noCaptions) drawCaptions(t, mood);
  };

  window.ready = (async () => {
    await new Promise((r) => (document.readyState === "complete" ? r() : addEventListener("load", r)));
    build();
    const E = window.EPISODE || {};
    moodTimes = (E.moods || []).map(([anchor, m]) => [at(anchor), m]).sort((a, b) => a[0] - b[0]);
    CH = chunks();
    await document.fonts.ready;
    await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})));
    if (E.setup) await E.setup();
    window.renderAt(0);
    return true;
  })();

  // preview in a normal browser: ?t=12.5 shows that moment; ?play plays it (no sound)
  addEventListener("load", async () => {
    await window.ready;
    const q = new URLSearchParams(location.search);
    if (q.has("t")) window.renderAt(parseFloat(q.get("t")));
    if (q.has("play")) {
      const t0 = performance.now();
      const tick = () => { const t = (performance.now() - t0) / 1000; window.renderAt(t % V.total); requestAnimationFrame(tick); };
      tick();
    }
  });
})();

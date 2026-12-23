import { useEffect, useState } from "react";

const MULT: Record<string, number> = { k: 1e3, m: 1e6, b: 1e9, t: 1e12 };

/** "100M / 86400" -> "100000000 / 86400" so students can type estimates the way they would say them. */
export function expandSuffixes(expr: string): string {
  return expr.replace(/(\d+(?:\.\d+)?)\s*([kKmMbBtT])\b/g, (_, n: string, s: string) => String(parseFloat(n) * MULT[s.toLowerCase()]));
}

export function fmtNumber(v: number): string {
  if (!Number.isFinite(v)) return String(v);
  const a = Math.abs(v);
  if (a >= 1e12) return `${(v / 1e12).toPrecision(3)}T`;
  if (a >= 1e9) return `${(v / 1e9).toPrecision(3)}B`;
  if (a >= 1e6) return `${(v / 1e6).toPrecision(3)}M`;
  if (a >= 1e4) return `${(v / 1e3).toPrecision(3)}K`;
  return Number.isInteger(v) ? v.toLocaleString() : v.toPrecision(4);
}

export function fmtUnit(v: number, unit: string): string {
  if (unit.startsWith("bytes")) {
    const u = ["B", "KB", "MB", "GB", "TB", "PB"];
    let i = 0;
    let x = v;
    while (x >= 1000 && i < 5) {
      x /= 1000;
      i++;
    }
    return `${x < 10 ? x.toFixed(2) : x.toFixed(1)} ${u[i]}${unit.slice(5)}`;
  }
  return `${fmtNumber(v)} ${unit}`;
}

export function fmtClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(h ? 2 : 1, "0");
  return `${h ? `${h}:` : ""}${mm}:${String(sec).padStart(2, "0")}`;
}

export type ThemeChoice = "system" | "light" | "dark";

/** A site that frames the canvas passes `?theme=light|dark`: the canvas then follows that site's theme and leaves its own
 *  theme and interviewer controls out. */
const hostParam = new URLSearchParams(location.search).get("theme");
export const HOST_THEME: "light" | "dark" | null = hostParam === "light" || hostParam === "dark" ? hostParam : null;

export function useTheme(): [ThemeChoice, () => void] {
  const [theme, setTheme] = useState<ThemeChoice>(() => {
    if (HOST_THEME) return HOST_THEME;
    try {
      return (localStorage.getItem("sdc-theme") as ThemeChoice) || "system";
    } catch {
      return "system";
    }
  });
  useEffect(() => {
    const el = document.documentElement;
    if (theme === "system") el.removeAttribute("data-theme");
    else el.setAttribute("data-theme", theme);
    if (HOST_THEME) return; // the host's choice is not the visitor's own
    try {
      localStorage.setItem("sdc-theme", theme);
    } catch {
      /* private mode */
    }
  }, [theme]);
  useEffect(() => {
    if (!HOST_THEME) return;
    const on = (e: MessageEvent) => {
      if (e.source !== window.parent || e.data?.type !== "sdc:theme") return;
      if (e.data.theme === "light" || e.data.theme === "dark") setTheme(e.data.theme);
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, []);
  const next = () => setTheme((t) => (t === "system" ? "dark" : t === "dark" ? "light" : "system"));
  return [theme, next];
}

export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** Below this width the canvas has no room for the palette, the drawing and the panels together. */
export const SMALL_SCREEN_PX = 900;

/** True on a small screen (FR-8.15). Follows the window live, so rotating or widening unblocks. */
export function useSmallScreen(): boolean {
  const q = `(max-width: ${SMALL_SCREEN_PX - 1}px)`;
  const [small, setSmall] = useState(() => typeof matchMedia === "function" && matchMedia(q).matches);
  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const m = matchMedia(q);
    const on = () => setSmall(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [q]);
  return small;
}

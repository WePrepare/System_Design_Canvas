import { evalFormula } from "./formula";

/**
 * Quantity parsing and arithmetic checking for the write-up (spec FR-8.2, FR-8.9, section 6.2).
 *
 * A wrong calculation is never a penalty. `checkArithmetic` only reports it so the interviewer can
 * ask "let me check that with you". Anything this module cannot read returns `null` (unknown), never
 * a false "wrong".
 */

export type Dimension = "bytes" | "rate" | "time" | "count";

export interface Quantity {
  /** The text as written, e.g. "500 GB/day". */
  raw: string;
  /** Value in base units: bytes, events per second, seconds, or a plain count. */
  value: number;
  dim: Dimension;
  /** Short unit name as written, lower-cased ("gb", "qps", "users"). */
  unit: string;
}

const SUFFIX: Record<string, number> = { k: 1e3, m: 1e6, b: 1e9, bn: 1e9, t: 1e12 };
const BYTES: Record<string, number> = {
  b: 1, byte: 1, bytes: 1,
  kb: 1e3, mb: 1e6, gb: 1e9, tb: 1e12, pb: 1e15,
  kib: 1024, mib: 1024 ** 2, gib: 1024 ** 3, tib: 1024 ** 4,
};
const TIME: Record<string, number> = { ms: 1e-3, s: 1, sec: 1, min: 60, h: 3600, hr: 3600, day: 86400, days: 86400 };
const RATE_SECOND = new Set(["qps", "rps", "tps", "req/s", "reqs/s", "requests/s", "ops/s", "writes/s", "reads/s", "/s", "/sec", "per second"]);
const COUNT_WORDS = new Set(["users", "user", "dau", "mau", "requests", "req", "reqs", "writes", "reads", "links", "urls", "messages", "msgs", "posts", "videos", "photos", "images", "events", "records", "rows", "items", "orders", "rides"]);

const NUM = String.raw`(\d[\d,]*\.?\d*|\.\d+)\s*(k|m|bn|b|t)?(?![a-z])`;
const UNIT = String.raw`(?:\s*(kib|mib|gib|tib|kb|mb|gb|tb|pb|bytes?|ms|qps|rps|tps|req\/s|reqs\/s|requests\/s|ops\/s|writes\/s|reads\/s|users?|dau|mau|requests|reqs?|writes|reads|links|urls|messages|msgs|posts|videos|photos|images|events|records|rows|items|orders|rides)\b)?`;
const PER = String.raw`(?:\s*(?:\/|per\s+)(day|s|sec|second|hr|hour|h|min|minute|month|year))?`;
const QTY_RE = new RegExp(`${NUM}${UNIT}${PER}`, "gi");

const PER_SECONDS: Record<string, number> = { day: 86400, s: 1, sec: 1, second: 1, hr: 3600, hour: 3600, h: 3600, min: 60, minute: 60, month: 2_592_000, year: 31_536_000 };

function num(s: string): number {
  return parseFloat(s.replace(/,/g, ""));
}

/** Parse every "<number><suffix?> <unit?>/<per?>" in a piece of text. Bare numbers without a unit are skipped. */
export function parseQuantities(text: string): Quantity[] {
  const out: Quantity[] = [];
  for (const m of text.matchAll(QTY_RE)) {
    const [raw, n, suf, unitRaw, per] = m;
    if (!unitRaw && !per) continue;
    let value = num(n) * (suf ? SUFFIX[suf.toLowerCase()] : 1);
    const unit = (unitRaw ?? "").toLowerCase();
    let dim: Dimension;
    if (unit in BYTES) {
      value *= BYTES[unit];
      dim = "bytes";
      if (per) {
        value /= PER_SECONDS[per.toLowerCase()];
        dim = "rate";
      }
    } else if (RATE_SECOND.has(unit) || /\/s$/.test(unit)) {
      dim = "rate";
    } else if (unit === "ms") {
      value *= TIME.ms;
      dim = "time";
    } else if (unit && (COUNT_WORDS.has(unit) || unit.endsWith("s"))) {
      dim = "count";
      if (per) {
        value /= PER_SECONDS[per.toLowerCase()];
        dim = "rate";
      }
    } else {
      continue;
    }
    out.push({ raw: raw.trim(), value, dim, unit: unit || (per ?? "") });
  }
  return out;
}

export type ArithmeticVerdict =
  | { status: "ok"; line: string }
  | { status: "wrong"; line: string; stated: number; expected: number; message: string }
  | null;

/** "10M x 500 bytes" -> an evaluable expression plus the dimension it is measured in. */
function evalSide(side: string): { value: number; dim: Dimension; hasOp: boolean } | null {
  let dim: Dimension | null = null;
  let perDay = false;
  let s = side.replace(/(?<=[\d)kmbt])\s*[x×✕]\s*(?=[\d(])/gi, " * ").replace(/÷/g, "/");
  // swap "<n><suffix?> <unit?>" for its base value so evalFormula only sees numbers
  s = s.replace(QTY_RE, (raw, n: string, suf?: string, unitRaw?: string, per?: string) => {
    let v = num(n) * (suf ? SUFFIX[suf.toLowerCase()] : 1);
    const unit = (unitRaw ?? "").toLowerCase();
    if (unit in BYTES) {
      v *= BYTES[unit];
      dim = "bytes";
    } else if (unit && RATE_SECOND.has(unit)) dim = "rate";
    if (per && !(unit in BYTES)) {
      if (per.toLowerCase() === "day") perDay = true;
    }
    return String(v);
  });
  s = s.replace(/[^\d.+\-*/()eE\s]/g, " ").replace(/\s+/g, " ").trim();
  if (!s || !/\d/.test(s)) return null;
  const hasOp = perDay || /[*/+\-]/.test(s.replace(/^\s*-/, ""));
  try {
    const value = evalFormula(s);
    if (!Number.isFinite(value)) return null;
    return { value, dim: perDay ? "rate" : dim ?? "count", hasOp };
  } catch {
    return null;
  }
}

/** Tolerance for back-of-envelope rounding: 10M x 500 B = "5 GB" is exact, "115 QPS" for 115.74 is fine. */
const TOLERANCE = 0.15;

/** Check one line of the form "<expression> = <result with unit>". Returns null when not checkable. */
export function checkArithmetic(line: string): ArithmeticVerdict {
  const parts = line.split(/=|≈|~=|->|→/).map((p) => p.trim());
  if (parts.length < 2) return null;
  const lhsText = parts[parts.length - 2].replace(/^.*?:\s*/, "");
  const rhsText = parts[parts.length - 1];
  const rhsQ = parseQuantities(rhsText)[0];
  if (!rhsQ) return null;
  const lhs = evalSide(lhsText);
  if (!lhs || !lhs.hasOp) return null; // a bare number is not a calculation

  let expected = lhs.value;
  // the period the answer is "per", if any: "50 GB per day", "10M requests per day"
  const period = /(?:\/|per\s+)(day|s|sec|second|hr|hour|h|min|minute|month|year)\b/i.exec(rhsText)?.[1]?.toLowerCase();
  const alreadyPerSecond = /\/\s*86[ ,]?400\b/.test(lhsText);
  let shownDim: Dimension = rhsQ.dim;
  if (rhsQ.dim === "rate" && period && period !== "s" && period !== "sec" && period !== "second" && !/\/\s*(day|s|sec|hr|min)\b|per\s+(day|second)/i.test(lhsText)) {
    // "10M x 500 bytes = 50 GB per day", "1M x 10 = 10M requests per day": the left side is a total for that period
    expected = lhs.value / PER_SECONDS[period];
    shownDim = lhs.dim === "bytes" ? "bytes" : "count";
  } else if (rhsQ.dim === "rate" && lhs.dim === "bytes") {
    if (!period) return null;
    expected = lhs.value / PER_SECONDS[period];
    shownDim = "bytes";
  } else if (rhsQ.dim === "rate" && !alreadyPerSecond && /\/\s*day|per\s+day/i.test(lhsText)) {
    // "10M/day = 115 QPS": the left side is per day, the right per second
    expected = lhs.value / 86400;
  }
  if (rhsQ.dim === "bytes" && lhs.dim !== "bytes") return null; // unit-less left side: cannot know the byte size

  const stated = rhsQ.value;
  const rel = Math.abs(stated - expected) / Math.max(Math.abs(expected), 1e-9);
  if (rel <= TOLERANCE) return { status: "ok", line };
  const say = period && rhsQ.dim === "rate" && shownDim !== "rate" && period !== "s" && period !== "sec" && period !== "second" ? `${humanise(expected * PER_SECONDS[period], shownDim)} per ${period}` : humanise(expected, rhsQ.dim);
  return {
    status: "wrong",
    line,
    stated,
    expected,
    message: `${lhsText.trim()} comes to about ${say}, not ${rhsQ.raw}`,
  };
}

export function humanise(v: number, dim: Dimension): string {
  if (dim === "bytes") {
    const steps: Array<[number, string]> = [[1e15, "PB"], [1e12, "TB"], [1e9, "GB"], [1e6, "MB"], [1e3, "KB"]];
    for (const [f, u] of steps) if (v >= f) return `${trim(v / f)} ${u}`;
    return `${trim(v)} bytes`;
  }
  if (dim === "rate") return `${trim(v)} per second`;
  return trim(v);
}
const trim = (n: number) => (n >= 100 ? String(Math.round(n)) : String(Math.round(n * 10) / 10));

/** Run the check over every line of a write-up section. */
export function checkAllArithmetic(text: string): Array<NonNullable<ArithmeticVerdict>> {
  return text
    .split(/\r?\n/)
    .map((l) => checkArithmetic(l))
    .filter((v): v is NonNullable<ArithmeticVerdict> => v !== null);
}

/** Largest storage figure mentioned, in bytes (0 if none). Used by rules that ask "does this fit on one box?". */
export function largestStorage(text: string): number {
  return parseQuantities(text)
    .filter((q) => q.dim === "bytes")
    .reduce((m, q) => Math.max(m, q.value), 0);
}

/** Bytes the student expects to hold within a year: the largest stated total, or a per-period rate scaled to a year. */
export function yearlyBytes(text: string): number {
  return parseQuantities(text).reduce((m, q) => {
    if (q.dim === "bytes") return Math.max(m, q.value);
    if (q.dim === "rate" && q.unit in BYTES) return Math.max(m, q.value * 31_536_000);
    return m;
  }, 0);
}

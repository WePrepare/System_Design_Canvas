import { evaluateRules, problemTextOf } from "../src/index";
import { CASES } from "./designs";

export interface Row { id: string; quality: string; fired: string[]; expected: string[]; tp: string[]; fp: string[]; fn: string[] }

export function runEval(): { rows: Row[]; precision: number; recall: number; fpByRule: Record<string, number>; fnByRule: Record<string, number> } {
  const rows: Row[] = CASES.map((c) => {
    const fired = [...new Set(evaluateRules(c.design, { phase: "failures", problemText: c.problem }).map((f) => f.ruleId))];
    const exp = new Set(c.expected);
    return { id: c.id, quality: c.quality, fired, expected: c.expected, tp: fired.filter((r) => exp.has(r)), fp: fired.filter((r) => !exp.has(r)), fn: c.expected.filter((r) => !fired.includes(r)) };
  });
  const sum = (f: (r: Row) => number) => rows.reduce((a, r) => a + f(r), 0);
  const tp = sum((r) => r.tp.length), fired = sum((r) => r.fired.length), exp = sum((r) => r.expected.length);
  const tally = (pick: (r: Row) => string[]) => { const o: Record<string, number> = {}; for (const r of rows) for (const k of pick(r)) o[k] = (o[k] ?? 0) + 1; return o; };
  return { rows, precision: fired ? tp / fired : 1, recall: exp ? tp / exp : 1, fpByRule: tally((r) => r.fp), fnByRule: tally((r) => r.fn) };
}

if (process.argv[1]?.endsWith("run.ts")) {
  const r = runEval();
  for (const x of r.rows) console.log(`${x.id.padEnd(24)} fired ${String(x.fired.length).padStart(2)}  tp ${String(x.tp.length).padStart(2)}  FP: ${x.fp.join(", ") || "-"}  | missed: ${x.fn.join(", ") || "-"}`);
  console.log(`\nprecision ${r.precision.toFixed(3)}   recall ${r.recall.toFixed(3)}`);
  console.log("false positives by rule:", r.fpByRule);
  console.log("misses by rule:", r.fnByRule);
}
void problemTextOf;

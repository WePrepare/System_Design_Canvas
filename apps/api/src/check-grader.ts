/**
 * One real grading round-trip against whichever provider is configured.
 *   OPENAI_API_KEY=sk-... npm run check-grader -w @sdc/api
 *   OPENAI_MODEL=<id> OPENAI_REASONING_EFFORT=low npm run check-grader -w @sdc/api
 *
 * Grades a strong and a weak answer to the same problem and reports scores, tokens and latency, and whether
 * the provider call really worked (a fallback to keyword grading is reported as a failure here).
 */
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { evaluate, referenceAsDesign, type Design, type Problem } from "@sdc/core";
import { loadBank } from "./bank";
import { chooseGrader, chooseProvider, OpenAiGrader } from "./graders";

const here = fileURLToPath(new URL(".", import.meta.url));
try {
  process.loadEnvFile(resolve(here, "../../../.env")); // same .env the server uses; shell variables win
} catch {
  /* no .env: rely on the shell environment */
}
const bank = loadBank(resolve(here, "../../../packages/problems"));

const provider = chooseProvider();
if (!provider) {
  console.error("No provider configured. Set OPENAI_API_KEY (or ANTHROPIC_API_KEY).");
  process.exit(2);
}

if (provider === "openai") {
  const base = (process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1").replace(/\/$/, "");
  try {
    const res = await fetch(`${base}/models`, { headers: { authorization: `Bearer ${process.env.OPENAI_API_KEY}` } });
    if (!res.ok) {
      console.error(`Could not list models: HTTP ${res.status}. Check the key.`);
      process.exit(1);
    }
    const ids = ((await res.json()) as { data: Array<{ id: string }> }).data
      .map((m) => m.id)
      .filter((id) => /^(gpt|o\d|chatgpt)/.test(id) && !/(audio|realtime|tts|transcribe|image|embedding|moderation|search|instruct|codex)/.test(id))
      .sort();
    console.log(`Models your key can use (chat-capable, filtered):\n  ${ids.join("\n  ")}\n`);
    const want = process.env.OPENAI_MODEL || "gpt-5.4-mini";
    if (!ids.includes(want)) console.warn(`WARNING: '${want}' is not in that list. Set OPENAI_MODEL to one of the models above.\n`);
  } catch (e) {
    console.error(`Could not reach the API: ${(e as Error).message}`);
    process.exit(1);
  }
}

function writeUp(p: Problem): Design {
  const d = referenceAsDesign(p);
  const s = p.referenceSolution;
  d.nodes.forEach((n) => delete n.notes);
  d.sections.requirements = [...p.statement.functionalRequirements, ...p.statement.nonFunctionalRequirements.slice(0, 2)].join("\n");
  d.sections.estimation = p.scale.estimates.map((e) => `${e.name} = ${e.formula}. ${e.explanation}`).join("\n");
  d.sections.api = s.apiDesign.map((a) => `${a.method} ${a.path}: ${a.description}`).join("\n");
  d.sections.dataModel = s.dataModel.map((m) => `${m.entity}: ${m.fields.join(", ")}. ${m.rationale ?? ""}`).join("\n");
  d.sections.tradeoffs = s.keyDecisions.map((k) => `${k.decision}: ${k.chosen}, not ${k.alternatives.join(" or ")}. ${k.tradeoff}`).join("\n");
  d.sections.notes = [...s.failureModes.map((f) => `${f.failure}: ${f.mitigation}`), ...s.scalingPath].join("\n");
  return d;
}

const problem = bank.byId.get(process.env.CHECK_PROBLEM ?? "rate-limiter")!;
const strong = writeUp(problem);
const weak = referenceAsDesign(problem);
weak.nodes.forEach((n) => delete n.notes);
weak.sections.notes = "We will use a database and a few servers and make it fast.";

const grader = chooseGrader("llm");
console.log(`Grading '${problem.id}' with ${grader.name}\n`);
let failed = false;
const results: Array<{ name: string; written: number; max: number; ms: number }> = [];

for (const [name, design] of [["strong write-up", strong], ["weak write-up", weak]] as const) {
  const t0 = Date.now();
  const ev = await evaluate(problem, design, { grader, label: bank.label });
  const ms = Date.now() - t0;
  const usage = (grader as OpenAiGrader).usage;
  console.log(`${name.padEnd(16)} total ${String(ev.total).padStart(5)}  written ${ev.llm.earned}/${ev.llm.max}  mode=${ev.llm.mode}  ${ms} ms` + (usage ? `  tokens in=${usage.input} out=${usage.output}${usage.reasoning != null ? ` (reasoning ${usage.reasoning})` : ""}` : ""));
  if (ev.llm.mode !== "llm") {
    failed = true;
    console.log(`  FELL BACK TO KEYWORDS: ${ev.llm.note}`);
  } else {
    for (const i of ev.items.filter((x) => x.kind === "llm")) console.log(`    ${String(i.earned).padStart(5)}/${i.weight}  ${i.id}${i.evidence ? `  - ${i.evidence.slice(0, 90)}` : ""}`);
  }
  results.push({ name, written: ev.llm.earned, max: ev.llm.max, ms });
}

if (!failed) {
  const [s, w] = results;
  const ok = s.written > w.written + 20;
  console.log(`\n${ok ? "OK" : "SUSPICIOUS"}: strong ${s.written} vs weak ${w.written} out of ${s.max} on the written criteria.`);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);

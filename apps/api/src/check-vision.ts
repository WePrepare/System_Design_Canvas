/**
 * AC-8.5: how well does the photo reader read real diagrams? Needs a vision API key and a folder of photos.
 *
 *   npm run check-vision -w @sdc/api -- <folder> [problem-id]
 *
 * For each `name.png|jpg|webp` the folder holds a `name.json`: the diagram as a design,
 * { "nodes": [{id,type,label}], "edges": [{id,from,to}] }. Prints node and edge F1 per photo and on average,
 * and exits 1 below 0.75. Photos are sent to the configured provider; nothing is stored.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { buildVisionPrompt, designF1, emptyDesign, parseVisionResponse, type Design } from "@sdc/core";
import { loadBank } from "./bank";
import { chooseVision, sniffImage } from "./vision";

const dir = process.argv[2];
const problemId = process.argv[3] ?? "url-shortener";
if (!dir || !existsSync(dir)) {
  console.error("usage: check-vision <folder of photos and .json truths> [problem-id]");
  process.exit(2);
}
const reader = chooseVision();
if (!reader) {
  console.error("No vision reader: set ANTHROPIC_API_KEY or OPENAI_API_KEY (and not VISION=off).");
  process.exit(2);
}
const bank = loadBank(resolve(import.meta.dirname, "../../../packages/problems"));
const problem = bank.byId.get(problemId);
if (!problem) throw new Error(`unknown problem ${problemId}`);
const palette = bank.components.filter((c) => c.category !== "annotation" || c.type === "note");

const photos = readdirSync(dir).filter((f) => [".png", ".jpg", ".jpeg", ".webp"].includes(extname(f).toLowerCase()));
let sum = 0;
let n = 0;
for (const f of photos) {
  const truthPath = join(dir, f.replace(/\.[^.]+$/, ".json"));
  if (!existsSync(truthPath)) {
    console.log(`${f}: no ground truth, skipped`);
    continue;
  }
  const truth = { ...emptyDesign(), ...JSON.parse(readFileSync(truthPath, "utf8")) } as Design;
  const bytes = readFileSync(join(dir, f));
  const mediaType = sniffImage(bytes);
  if (!mediaType) {
    console.log(`${f}: not a PNG, JPEG or WebP, skipped`);
    continue;
  }
  try {
    const raw = await reader.read({ mediaType, base64: bytes.toString("base64") }, buildVisionPrompt(palette, problem.title));
    const draft = parseVisionResponse(raw, palette, 4);
    const r = designF1(truth, draft.design);
    console.log(`${f}: nodes F1 ${r.nodes.f1.toFixed(2)}  edges F1 ${r.edges.f1.toFixed(2)}  overall ${r.overall.toFixed(2)}  (reader confidence ${draft.confidence.toFixed(2)})`);
    sum += r.overall;
    n++;
  } catch (e) {
    console.log(`${f}: failed (${(e as Error).message}); counted as 0`);
    n++;
  }
}
if (!n) {
  console.error("no photos with ground truth found");
  process.exit(2);
}
const mean = sum / n;
console.log(`\n${n} photos, mean overall F1 ${mean.toFixed(3)} with ${reader.name} (target 0.75)`);
process.exit(mean >= 0.75 ? 0 : 1);

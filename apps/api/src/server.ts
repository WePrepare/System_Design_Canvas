import { randomBytes } from "node:crypto";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "@hono/node-server";
import { createApp } from "./app";
import { loadBank } from "./bank";
import { Store } from "./db";
import { chooseGrader, type GraderChoice } from "./graders";
import { chooseWriter } from "./writers";
import { chooseVision } from "./vision";

const here = fileURLToPath(new URL(".", import.meta.url));
const repoRoot = resolve(here, "../../..");

// Load <repo>/.env if present. Variables already set in the shell win over the file.
const envFile = resolve(repoRoot, ".env");
let envNote = "no .env file (copy .env.example to .env to configure)";
try {
  process.loadEnvFile(envFile);
  envNote = envFile;
} catch (e) {
  if ((e as NodeJS.ErrnoException).code !== "ENOENT") {
    console.warn(`Could not read ${envFile}: ${(e as Error).message}`);
    envNote = `${envFile} (unreadable)`;
  }
}

// A blank value in .env (for example `OPENAI_BASE_URL=`) means "use the default", so use || not ??.
// 8108 is M08's reserved API port in the platform registry (PORTS.txt); PORT overrides.
const port = Number(process.env.PORT || 8108);
const dbPath = process.env.DB_PATH || resolve(here, "../data/canvas.db");
const choice = (process.env.GRADER || "auto") as GraderChoice;

let interviewerToken = process.env.INTERVIEWER_TOKEN || "";
let tokenNote = "";
if (!interviewerToken) {
  interviewerToken = randomBytes(18).toString("base64url");
  tokenNote = " (generated for this run; set INTERVIEWER_TOKEN in .env to keep it stable)";
} else if (interviewerToken === "change-me") {
  tokenNote = " (WARNING: placeholder value, set a real secret in .env)";
}

const bank = loadBank(resolve(repoRoot, "packages/problems"));
const store = new Store(dbPath);
const grader = chooseGrader(choice);
const writer = chooseWriter();
const vision = chooseVision();
const app = createApp({
  bank,
  store,
  grader,
  probeWriter: writer,
  visionReader: vision,
  interviewRubricRoundType: process.env.INTERVIEW_RUBRIC_ROUND_TYPE || null,
  interviewerToken,
  webDist: process.env.WEB_DIST || resolve(repoRoot, "apps/web/dist"),
  publicUrl: process.env.PUBLIC_URL || undefined,
  corsOrigins: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()).filter(Boolean),
});

const server = serve({ fetch: app.fetch, port, hostname: process.env.HOST || "127.0.0.1" }, (info) => {
  console.log(`System Design Canvas API listening on http://${info.address}:${info.port}`);
  console.log(`  config          : ${envNote}`);
  console.log(`  problems loaded : ${bank.problems.length}`);
  console.log(
    `  grader          : ${grader.name ?? grader.mode}` +
      (grader.mode === "heuristic" ? " (set OPENAI_API_KEY or ANTHROPIC_API_KEY for rubric-based LLM grading)" : ""),
  );
  console.log(`  probe wording   : ${writer?.name ?? "rule wording (no API key, or PROBE_LLM=off)"}`);
  console.log(`  photo reading   : ${vision?.name ?? "off (no API key, VISION=off, or OPENAI_BASE_URL set without VISION_MODEL)"}`);
  console.log(`  interviewer key : ${interviewerToken}${tokenNote}`);
  console.log(`  live sync       : ws://${info.address}:${info.port}/sync/<session id>`);
  console.log(`  database        : ${dbPath}`);
});
app.hub.attach(server as unknown as import("node:http").Server);
for (const sig of ["SIGINT", "SIGTERM"] as const) {
  process.on(sig, () => {
    app.hub.closeAll();
    process.exit(0);
  });
}

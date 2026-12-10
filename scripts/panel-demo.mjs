#!/usr/bin/env node
// Plays the part of the future agentic interview panel against a running server, using only the HTTP API.
//   INTERVIEWER_TOKEN=dev-interviewer node scripts/panel-demo.mjs [problemId]
const BASE = process.env.BASE_URL ?? "http://127.0.0.1:8787";
const TOKEN = process.env.INTERVIEWER_TOKEN;
if (!TOKEN) throw new Error("set INTERVIEWER_TOKEN to the key printed at server start");
const problemId = process.argv[2] ?? "news-feed";

const call = async (method, path, body, auth = false) => {
  const res = await fetch(BASE + path, {
    method,
    headers: { "content-type": "application/json", ...(auth ? { authorization: `Bearer ${TOKEN}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${text}`);
  try { return JSON.parse(text); } catch { return text; }
};
const agent = (m, p, b) => call(m, p, b, true);

// 1. The host system creates an interview session for the candidate and embeds the canvas.
const session = await call("POST", "/api/sessions", { problemId, mode: "interview", candidateId: "demo-candidate" });
console.log(`session ${session.id}`);
console.log(`candidate canvas : ${BASE}/#/s/${session.id}?embed=1`);

// 2. The panel loads the full problem: reference answer, rubric, clarifying answers, follow-ups, red flags.
const problem = await agent("GET", `/api/agent/problems/${problemId}`);
console.log(`\nproblem: ${problem.title} (level ${problem.difficulty}), ${problem.followUps.length} follow-ups`);

// 3. (Stand-in for the candidate working on the canvas.)
const ref = problem.referenceSolution;
const keep = ref.components.slice(0, 6);
const ids = new Set(keep.map((c) => c.id));
await call("PUT", `/api/sessions/${session.id}/design`, {
  nodes: keep.map((c, i) => ({ id: c.id, type: c.type, label: c.label.replace(/\s*\(.*?\)\s*/g, " ").trim(), replicas: c.replicas, x: 120 + (i % 3) * 230, y: 120 + Math.floor(i / 3) * 140 })),
  edges: ref.edges.filter((e) => ids.has(e.from) && ids.has(e.to)).map((e, i) => ({ id: `e${i}`, from: e.from, to: e.to, label: e.label, async: e.async })),
  sections: { requirements: "", estimation: "About 100M posts a day, so roughly 1.2K posts per second and 23K feed reads per second.", api: "", dataModel: "", tradeoffs: "", notes: "" },
});

// 4. The panel reads what the candidate has built so far, as text it can reason over.
console.log("\n--- canvas as the agent sees it ---");
console.log(await agent("GET", `/api/agent/sessions/${session.id}/design/text`));

// 5. It reacts: annotate a component on the candidate's canvas.
const target = keep.find((c) => c.type === "cache") ?? keep[1];
await agent("POST", `/api/agent/sessions/${session.id}/annotations`, { nodeId: target.id, text: `Walk me through what happens here when it fails.`, severity: "question" });

// 6. Ask escalating follow-ups, record the candidate's (simulated) performance.
for (let i = 0; i < 3; i++) {
  const { followUp } = await agent("GET", `/api/agent/sessions/${session.id}/next-followup`);
  if (!followUp) break;
  await agent("POST", `/api/agent/sessions/${session.id}/followups`, { index: followUp.index });
  console.log(`\nfollow-up (tier ${followUp.tier}): ${followUp.question}`);
  console.log(`  good answers mention: ${followUp.expectedPoints.join(" | ")}`);
  await agent("POST", `/api/agent/sessions/${session.id}/followups/${followUp.index}/score`, { score: [1, 0.5, 0.25][i], notes: "simulated" });
}

// 7. Running score and the activity log.
const score = await agent("GET", `/api/agent/sessions/${session.id}/score`);
console.log(`\ndesign score so far : ${score.design.total}/100 (${score.design.llm.mode} grading)`);
console.log(`follow-up average   : ${score.followUps.average} over ${score.followUps.scored} scored`);
const events = await agent("GET", `/api/agent/sessions/${session.id}/events?limit=1000`);
const counts = {};
for (const e of events) counts[e.type] = (counts[e.type] ?? 0) + 1;
console.log("activity log        :", counts);

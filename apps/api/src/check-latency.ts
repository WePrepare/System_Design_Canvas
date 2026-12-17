/**
 * AC-8.4 / FR-8.14: how long does a canvas change take to reach a second person, end to end?
 *
 *   npm run check-latency -w @sdc/api -- [base-url] [edits]
 *
 * With no URL it boots the app on localhost, which measures only the server's own cost. Point it at a
 * deployed instance (https://example.com) to include the real network and TLS; run it from a machine
 * far from the server to measure what a remote candidate would see. Creates one throwaway session.
 * Prints p50 / p95 / max for a change made by client A to appear in client B, and exits 1 above 200 ms p95.
 */
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { resolve } from "node:path";
import { getRequestListener } from "@hono/node-server";
import { HeuristicGrader, applyDesign, observeDesign, readDesign } from "@sdc/core";
import WebSocket from "ws";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { createApp } from "./app";
import { loadBank } from "./bank";
import { Store } from "./db";

const BUDGET_MS = 200;
const edits = Math.max(10, Number(process.argv[3] ?? 100));
let base = process.argv[2]?.replace(/\/$/, "");
let stop = () => {};

if (!base) {
  const bank = loadBank(resolve(import.meta.dirname, "../../../packages/problems"));
  const app = createApp({ bank, store: new Store(":memory:"), grader: new HeuristicGrader(), interviewerToken: "x" });
  const server = createServer(getRequestListener(app.fetch));
  app.hub.attach(server);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  stop = () => (app.hub.closeAll(), server.close());
  console.log("No URL given: measuring against a local server (server cost only, not a network).");
}

const res = await fetch(`${base}/api/sessions`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ problemId: "url-shortener", mode: "practice" }) });
if (!res.ok) {
  console.error(`could not start a session: HTTP ${res.status}`);
  process.exit(2);
}
const { id } = (await res.json()) as { id: string };
const wsBase = base.replace(/^http/, "ws") + "/sync";
const mk = () => {
  const doc = new Y.Doc();
  const provider = new WebsocketProvider(wsBase, id, doc, { WebSocketPolyfill: WebSocket as never, disableBc: true });
  return { doc, provider, synced: () => new Promise<void>((r) => (provider.synced ? r() : provider.once("sync", () => r()))) };
};
const a = mk();
const b = mk();
await Promise.all([a.synced(), b.synced()]);

const times: number[] = [];
let mark = 0;
let wake: (() => void) | null = null;
observeDesign(b.doc, () => {
  if (mark && wake) {
    times.push(performance.now() - mark);
    wake();
  }
});
const design = readDesign(a.doc);
for (let i = 0; i < edits; i++) {
  const nodes = [...design.nodes, ...Array.from({ length: i + 1 }, (_, k) => ({ id: `n${k}`, type: "app_service", label: `n${k}`, x: 10 + k, y: 10 }))];
  const got = new Promise<void>((r) => (wake = r));
  const timeout = new Promise<never>((_, rej) => setTimeout(() => rej(new Error("a change did not arrive within 5 s")), 5000));
  mark = performance.now();
  applyDesign(a.doc, { ...design, nodes });
  await Promise.race([got, timeout]).catch((e) => {
    console.error((e as Error).message);
    process.exit(1);
  });
}
times.sort((x, y) => x - y);
const at = (q: number) => times[Math.min(times.length - 1, Math.ceil(times.length * q) - 1)];
console.log(`${times.length} edits  p50 ${at(0.5).toFixed(1)} ms  p95 ${at(0.95).toFixed(1)} ms  max ${times[times.length - 1].toFixed(1)} ms  (budget p95 ${BUDGET_MS} ms)`);
a.provider.destroy();
b.provider.destroy();
stop();
process.exit(at(0.95) <= BUDGET_MS ? 0 : 1);

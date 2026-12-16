import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import WebSocket from "ws";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { HeuristicGrader, applyDesign, emptyDesign, observeDesign, readDesign, type Design } from "@sdc/core";
import { getRequestListener } from "@hono/node-server";
import { createApp } from "../src/app";
import { loadBank } from "../src/bank";
import { Store } from "../src/db";

const here = fileURLToPath(new URL(".", import.meta.url));
const bank = loadBank(resolve(here, "../../../packages/problems"));
const TOKEN = "t";
const auth = { Authorization: `Bearer ${TOKEN}` };

const open: Array<() => void> = [];
afterEach(() => open.splice(0).forEach((f) => f()));

async function boot() {
  const store = new Store(":memory:");
  const app = createApp({ bank, store, grader: new HeuristicGrader(), interviewerToken: TOKEN });
  const server: Server = createServer(getRequestListener(app.fetch));
  app.hub.attach(server);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const port = (server.address() as AddressInfo).port;
  open.push(() => {
    app.hub.closeAll();
    server.close();
  });
  const rest = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await fetch(`http://127.0.0.1:${port}${path}`, { method, headers: { "content-type": "application/json", ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    const t = await res.text();
    try { return { status: res.status, data: JSON.parse(t) as any }; } catch { return { status: res.status, data: t as any }; }
  };
  const start = async (mode = "practice") => (await rest("POST", "/api/sessions", { problemId: "url-shortener", mode })).data.id as string;
  /** A browser-like client: its own Y.Doc and the real y-websocket provider. */
  const client = (id: string, readOnly = false) => {
    const doc = new Y.Doc();
    const provider = new WebsocketProvider(`ws://127.0.0.1:${port}/sync`, id, doc, { WebSocketPolyfill: WebSocket as never, params: readOnly ? { readOnly: "1" } : {}, disableBc: true });
    open.push(() => (provider.destroy(), doc.destroy()));
    const synced = () => new Promise<void>((r) => (provider.synced ? r() : provider.once("sync", () => r())));
    return { doc, provider, synced };
  };
  return { app, store, port, rest, start, client };
}

const node = (id: string, type = "app_service", label = id) => ({ id, type, label, x: 10, y: 10 });
const design = (nodes: any[], edges: any[] = [], notes = ""): Design => ({ nodes, edges, sections: { ...emptyDesign().sections, notes } });
const until = async (cond: () => boolean, ms = 3000) => {
  const t = Date.now();
  while (!cond()) {
    if (Date.now() - t > ms) throw new Error("timed out");
    await new Promise((r) => setTimeout(r, 10));
  }
};

describe("live sync (FR-8.11)", () => {
  it("a new client receives the session's saved design", async () => {
    const { rest, start, client } = await boot();
    const id = await start();
    await rest("PUT", `/api/sessions/${id}/design`, design([node("c", "client", "Client"), node("a")], [{ id: "e", from: "c", to: "a" }], "hi"));
    const a = client(id);
    await a.synced();
    expect(readDesign(a.doc).nodes.map((n) => n.id)).toEqual(["c", "a"]);
    expect(readDesign(a.doc).sections.notes).toBe("hi");
  });

  it("an edit on one client reaches another and is saved to the session", async () => {
    const { rest, start, client } = await boot();
    const id = await start();
    const a = client(id);
    const b = client(id);
    await Promise.all([a.synced(), b.synced()]);
    applyDesign(a.doc, design([node("c", "client", "Client"), node("lb", "load_balancer", "LB")], [{ id: "e", from: "c", to: "lb" }]));
    await until(() => readDesign(b.doc).nodes.length === 2);
    // saved through the same path as REST: the REST read sees it, and the event log has the diff
    await new Promise((r) => setTimeout(r, 500));
    const s = (await rest("GET", `/api/sessions/${id}`)).data;
    expect(s.design.nodes.map((n: any) => n.id)).toEqual(["c", "lb"]);
    const ev = (await rest("GET", `/api/agent/sessions/${id}/events`, undefined, auth)).data;
    expect(JSON.stringify(ev)).toMatch(/node_added/);
  });

  it("REST saves show up for connected clients", async () => {
    const { rest, start, client } = await boot();
    const id = await start();
    const a = client(id);
    await a.synced();
    await rest("PUT", `/api/sessions/${id}/design`, design([node("x")]));
    await until(() => readDesign(a.doc).nodes.length === 1);
  });

  it("an illegal design is rolled back and never saved", async () => {
    const { rest, start, client } = await boot();
    const id = await start();
    const a = client(id);
    await a.synced();
    applyDesign(a.doc, design([node("a")]));
    await new Promise((r) => setTimeout(r, 500));
    // a Kafka-class component is locked at level 1: the document is put back
    applyDesign(a.doc, design([node("a"), node("m", "metrics_monitoring", "Prom")]));
    await until(() => readDesign(a.doc).nodes.length === 1);
    expect((await rest("GET", `/api/sessions/${id}`)).data.design.nodes.map((n: any) => n.id)).toEqual(["a"]);
  });

  it("a read-only viewer sees edits but cannot make any", async () => {
    const { rest, start, client } = await boot();
    const id = await start();
    const w = client(id);
    const v = client(id, true);
    await Promise.all([w.synced(), v.synced()]);
    applyDesign(w.doc, design([node("a")]));
    await until(() => readDesign(v.doc).nodes.length === 1);
    applyDesign(v.doc, design([node("a"), node("sneaky")]));
    await new Promise((r) => setTimeout(r, 600));
    expect(readDesign(w.doc).nodes.map((n) => n.id)).toEqual(["a"]);
    expect((await rest("GET", `/api/sessions/${id}`)).data.design.nodes.map((n: any) => n.id)).toEqual(["a"]);
  });

  it("edits made while disconnected merge in on reconnect (EC-8.7)", async () => {
    const { rest, start, client, port } = await boot();
    const id = await start();
    const a = client(id);
    await a.synced();
    applyDesign(a.doc, design([node("a")]));
    await new Promise((r) => setTimeout(r, 400));
    a.provider.disconnect();
    applyDesign(a.doc, design([node("a"), node("offline1")]));
    // meanwhile someone else saves over REST
    await rest("PUT", `/api/sessions/${id}/design`, design([node("a"), node("meanwhile")]));
    a.provider.connect();
    await until(() => readDesign(a.doc).nodes.length === 3);
    await new Promise((r) => setTimeout(r, 500));
    expect((await rest("GET", `/api/sessions/${id}`)).data.design.nodes.map((n: any) => n.id).sort()).toEqual(["a", "meanwhile", "offline1"]);
    void port;
  });

  it("the document's history survives everyone leaving", async () => {
    const { rest, start, client, app } = await boot();
    const id = await start();
    const a = client(id);
    await a.synced();
    applyDesign(a.doc, design([node("a")], [], "kept"));
    await new Promise((r) => setTimeout(r, 400));
    a.provider.destroy();
    await until(() => app.hub.roomCount === 0);
    const b = client(id);
    await b.synced();
    expect(readDesign(b.doc).sections.notes).toBe("kept");
    expect((await rest("GET", `/api/sessions/${id}`)).data.design.sections.notes).toBe("kept");
  });

  it("evaluating sees edits that are still inside the debounce window", async () => {
    const { rest, start, client } = await boot();
    const id = await start();
    const a = client(id);
    await a.synced();
    applyDesign(a.doc, design([node("c", "client", "Client"), node("s")], [{ id: "e", from: "c", to: "s" }]));
    await new Promise((r) => setTimeout(r, 60)); // arrives, but is not saved yet
    const ev = await rest("POST", `/api/sessions/${id}/evaluate`);
    expect(ev.status).toBe(200);
    expect((await rest("GET", `/api/sessions/${id}`)).data.design.nodes).toHaveLength(2);
  });

  it("snapshots the design when a phase ends", async () => {
    const { rest, start, client } = await boot();
    const id = await start();
    const a = client(id);
    await a.synced();
    applyDesign(a.doc, design([node("a")]));
    await new Promise((r) => setTimeout(r, 60));
    await rest("POST", `/api/sessions/${id}/phase`, { phase: "estimate" });
    applyDesign(a.doc, design([node("a"), node("b")]));
    await new Promise((r) => setTimeout(r, 60));
    await rest("POST", `/api/sessions/${id}/phase`, { phase: "design" });
    const snaps = (await rest("GET", `/api/sessions/${id}/snapshots`)).data;
    expect(snaps.map((x: any) => [x.phase, x.nodes])).toEqual([["clarify", 1], ["estimate", 2]]);
  });
});

describe("sync access", () => {
  it("refuses unknown sessions, other paths and foreign origins", async () => {
    const { port, start } = await boot();
    const id = await start();
    const attempt = (path: string, origin?: string) =>
      new Promise<string>((res) => {
        const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`, { headers: origin ? { origin } : {} });
        ws.on("open", () => (ws.close(), res("open")));
        ws.on("unexpected-response", (_r, resp) => res(String(resp.statusCode)));
        ws.on("error", () => res("error"));
      });
    expect(await attempt(`/sync/${id}`)).toBe("open");
    expect(await attempt(`/sync/${id}`, `http://127.0.0.1:${port}`)).toBe("open");
    expect(await attempt(`/sync/${id}`, "http://evil.example")).toBe("403");
    expect(await attempt(`/sync/no-such-session`)).toBe("404");
    expect(await attempt(`/elsewhere`)).toBe("404");
  });

  it("junk bytes do not take the room down", async () => {
    const { port, start, client } = await boot();
    const id = await start();
    const good = client(id);
    await good.synced();
    const bad = new WebSocket(`ws://127.0.0.1:${port}/sync/${id}`);
    await new Promise((r) => bad.on("open", r));
    bad.send(Buffer.from([0, 9, 9, 9, 255, 255]));
    bad.send(Buffer.from("not a protocol message"));
    await new Promise((r) => setTimeout(r, 200));
    applyDesign(good.doc, design([node("a")]));
    await new Promise((r) => setTimeout(r, 400));
    expect(good.provider.wsconnected).toBe(true);
    bad.close();
  });
});

describe("sync latency (AC-8.4)", () => {
  it("p95 of a change reaching a second client is under 200 ms", async () => {
    const { start, client } = await boot();
    const id = await start();
    const a = client(id);
    const b = client(id);
    await Promise.all([a.synced(), b.synced()]);
    const times: number[] = [];
    let mark = 0;
    let waiting: (() => void) | null = null;
    observeDesign(b.doc, () => {
      if (mark && waiting) {
        times.push(performance.now() - mark);
        waiting();
      }
    });
    const base = readDesign(a.doc);
    for (let i = 0; i < 60; i++) {
      const got = new Promise<void>((r) => (waiting = r));
      mark = performance.now();
      applyDesign(a.doc, { ...base, nodes: [...base.nodes, node(`n${i}`)] });
      base.nodes.push(node(`n${i}`));
      await got;
    }
    times.sort((x, y) => x - y);
    const p95 = times[Math.floor(times.length * 0.95) - 1];
    // this is localhost, so it bounds the server's own cost, not a real network
    console.info(`[latency] p50=${times[Math.floor(times.length / 2)].toFixed(1)}ms p95=${p95.toFixed(1)}ms n=${times.length}`);
    expect(p95).toBeLessThan(200);
  });
});

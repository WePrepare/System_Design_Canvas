import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import WebSocket from "ws";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { getRequestListener } from "@hono/node-server";
import { HeuristicGrader, applyDesign, emptyDesign, referenceAsDesign } from "@sdc/core";
import { createApp } from "../src/app";
import { loadBank } from "../src/bank";
import { Store } from "../src/db";

/** Deleting: a student's own practice, and every room a host system opened for one student. */

const here = fileURLToPath(new URL(".", import.meta.url));
const bank = loadBank(resolve(here, "../../../packages/problems"));
const auth = { Authorization: "Bearer t" };
const TABLES = ["sessions", "events", "annotations", "questions", "answers", "ydocs", "snapshots", "vision_drafts"];

function make() {
  const store = new Store(":memory:");
  const app = createApp({ bank, store, grader: new HeuristicGrader(), interviewerToken: "t" });
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await app.request(path, { method, headers: { "content-type": "application/json", ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, data: (await res.json()) as any };
  };
  const rows = () => Object.fromEntries(TABLES.map((t) => [t, (store.db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as { n: number }).n]));
  /** A session with something in every table that a round fills. */
  const used = async (mode: string, candidateId?: string) => {
    const id = (await call("POST", "/api/sessions", { problemId: "url-shortener", mode, candidateId })).data.id as string;
    await call("PUT", `/api/sessions/${id}/design`, referenceAsDesign(bank.byId.get("url-shortener")!));
    await call("POST", `/api/sessions/${id}/phase`, { phase: "design" });
    const q = (await call("POST", `/api/agent/sessions/${id}/questions`, { text: "Why a cache?" }, auth)).data;
    await call("POST", `/api/sessions/${id}/questions/${q.id}/answers`, { text: "Reads outnumber writes." });
    await call("POST", `/api/agent/sessions/${id}/annotations`, { text: "Look here" }, auth);
    store.saveYState(id, new Uint8Array([1, 2]));
    store.addVisionDraft(id, { design: emptyDesign(), confidence: 0.5, issues: [], uncertainNodeIds: [] });
    return id;
  };
  return { app, store, call, rows, used };
}

describe("deleting", () => {
  it("a student's own practice goes with everything recorded in it, and nothing else does", async () => {
    const { call, rows, used } = make();
    const kept = await used("practice");
    const before = rows();
    expect(Object.values(before).every((n) => n > 0)).toBe(true);
    const mine = await used("timed");
    expect((await call("DELETE", `/api/sessions/${mine}`)).status).toBe(200);
    expect(rows()).toEqual(before);
    expect((await call("GET", `/api/sessions/${mine}`)).status).toBe(404);
    expect((await call("GET", `/api/sessions/${kept}`)).status).toBe(200);
    expect((await call("DELETE", `/api/sessions/${mine}`)).status).toBe(404);
  });

  it("an interview's room is not the candidate's to delete", async () => {
    const { call, used } = make();
    const id = await used("interview", "student-1");
    expect((await call("DELETE", `/api/sessions/${id}`)).status).toBe(403);
    expect((await call("GET", `/api/sessions/${id}`)).status).toBe(200);
  });

  it("the host deletes every room of one student, drills included, with the interviewer key only", async () => {
    const { call, used } = make();
    const a = await used("interview", "student-1");
    const drill = (await call("POST", `/api/sessions/${a}/drill`)).data.id;
    const other = await used("interview", "student-2");
    expect((await call("DELETE", "/api/agent/candidates/student-1")).status).toBe(401);
    const r = await call("DELETE", "/api/agent/candidates/student-1", undefined, auth);
    expect(r).toEqual({ status: 200, data: { module: "M08", deleted: { sessions: 2 } } });
    for (const id of [a, drill]) expect((await call("GET", `/api/sessions/${id}`)).status).toBe(404);
    expect((await call("GET", `/api/sessions/${other}`)).status).toBe(200);
    // nothing left to delete is not an error: the student may never have drawn anything
    expect((await call("DELETE", "/api/agent/candidates/student-1", undefined, auth)).data.deleted.sessions).toBe(0);
  });

  it("an open tab is disconnected and its unsaved edit does not bring the session back", async () => {
    const { app, call, rows } = make();
    const server = createServer(getRequestListener(app.fetch));
    app.hub.attach(server);
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
    const id = (await call("POST", "/api/sessions", { problemId: "url-shortener", mode: "practice" })).data.id;
    const doc = new Y.Doc();
    const provider = new WebsocketProvider(`ws://127.0.0.1:${(server.address() as AddressInfo).port}/sync`, id, doc, { WebSocketPolyfill: WebSocket as never, disableBc: true });
    try {
      await new Promise<void>((r) => (provider.synced ? r() : provider.once("sync", () => r())));
      const gone = new Promise<void>((r) => provider.on("status", (s: { status: string }) => s.status === "disconnected" && r()));
      applyDesign(doc, { ...emptyDesign(), nodes: [{ id: "a", type: "app_service", label: "A", x: 1, y: 1 }] }, "local");
      await new Promise((r) => setTimeout(r, 50));
      expect((await call("DELETE", `/api/sessions/${id}`)).status).toBe(200);
      await gone;
      await new Promise((r) => setTimeout(r, 350));
      expect(app.hub.roomCount).toBe(0);
      expect(Object.values(rows()).every((n) => n === 0)).toBe(true);
    } finally {
      provider.destroy();
      server.close();
    }
  });
});

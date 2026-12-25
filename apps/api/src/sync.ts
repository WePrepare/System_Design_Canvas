import type { IncomingMessage, Server } from "node:http";
import type { Duplex } from "node:stream";
import { WebSocketServer, type WebSocket } from "ws";
import * as Y from "yjs";
import * as syncProtocol from "y-protocols/sync";
import * as encoding from "lib0/encoding";
import * as decoding from "lib0/decoding";
import { DesignSchema, applyDesign, observeDesign, readDesign, sameDesign, type Design } from "@sdc/core";

/**
 * Live design sync (spec FR-8.11): one Yjs document per session, spoken over a WebSocket with the
 * standard y-protocols sync messages, so the browser can use y-websocket's client unchanged.
 *
 * The session's `design_json` stays the source of truth for everything else (grading, the interviewer,
 * export). The hub validates what the document says, persists it through the same path as the REST save,
 * and rolls the document back if the content is not a legal design.
 */

const MSG_SYNC = 0;
const SAVE_DEBOUNCE_MS = 250;
const MAX_PAYLOAD = 2 * 1024 * 1024;
const MAX_CONNS_PER_ROOM = 20;

export interface SyncHost {
  /** The session's saved design and Yjs state, or null when there is no such session. */
  load(id: string): { design: Design; state: Uint8Array | null } | null;
  /** Save a design the way the REST route does. Throws when it is not allowed. */
  persist(id: string, design: Design): void;
  saveState(id: string, state: Uint8Array): void;
}

interface Room {
  id: string;
  doc: Y.Doc;
  conns: Map<WebSocket, { readOnly: boolean }>;
  timer?: NodeJS.Timeout;
  /** The last design that was valid and saved. */
  saved: Design;
  off: () => void;
}

export class SyncHub {
  private rooms = new Map<string, Room>();
  private wss = new WebSocketServer({ noServer: true, maxPayload: MAX_PAYLOAD });

  constructor(
    private host: SyncHost,
    private opts: { allowedOrigins?: string[]; log?: (m: string) => void } = {},
  ) {}

  /** Number of open sessions, for health output and tests. */
  get roomCount() {
    return this.rooms.size;
  }

  /** Handle `GET /sync/<sessionId>` upgrades on an existing HTTP server. Other upgrades are refused. */
  attach(server: Server) {
    server.on("upgrade", (req: IncomingMessage, socket: Duplex, head: Buffer) => {
      const url = new URL(req.url ?? "/", "http://x");
      const m = /^\/sync\/([\w-]{1,64})$/.exec(url.pathname);
      const refuse = (code: number, why: string) => {
        socket.write(`HTTP/1.1 ${code} ${why}\r\nConnection: close\r\n\r\n`);
        socket.destroy();
      };
      if (!m) return refuse(404, "Not Found");
      const origin = req.headers.origin;
      if (origin && !this.originOk(origin, req.headers.host)) return refuse(403, "Forbidden");
      const room = this.open(m[1]);
      if (!room) return refuse(404, "Not Found");
      if (room.conns.size >= MAX_CONNS_PER_ROOM) return refuse(429, "Too Many Connections");
      this.wss.handleUpgrade(req, socket, head, (ws) => this.connect(room, ws, url.searchParams.get("readOnly") === "1"));
    });
  }

  private originOk(origin: string, host?: string): boolean {
    try {
      if (host && new URL(origin).host === host) return true;
    } catch {
      return false;
    }
    return (this.opts.allowedOrigins ?? []).includes(origin);
  }

  private open(id: string): Room | null {
    const have = this.rooms.get(id);
    if (have) return have;
    const loaded = this.host.load(id);
    if (!loaded) return null;
    const doc = new Y.Doc();
    if (loaded.state) Y.applyUpdate(doc, loaded.state);
    // design_json wins: it may be newer than the stored history (a REST save while no one was connected)
    applyDesign(doc, loaded.design, "server");
    const room: Room = { id, doc, conns: new Map(), saved: loaded.design, off: () => {} };
    doc.on("update", (update: Uint8Array, origin: unknown) => {
      const enc = encoding.createEncoder();
      encoding.writeVarUint(enc, MSG_SYNC);
      syncProtocol.writeUpdate(enc, update);
      const msg = encoding.toUint8Array(enc);
      for (const ws of room.conns.keys()) if (ws !== origin) this.send(ws, msg);
    });
    room.off = observeDesign(doc, (origin) => {
      if (origin === "server" || origin === "rest") return;
      clearTimeout(room.timer);
      room.timer = setTimeout(() => this.persist(room), SAVE_DEBOUNCE_MS);
    });
    this.rooms.set(id, room);
    return room;
  }

  private send(ws: WebSocket, msg: Uint8Array) {
    if (ws.readyState === ws.OPEN) ws.send(msg, (err) => err && ws.terminate());
  }

  private connect(room: Room, ws: WebSocket, readOnly: boolean) {
    room.conns.set(ws, { readOnly });
    ws.binaryType = "nodebuffer";
    ws.on("message", (data: Buffer) => {
      try {
        this.onMessage(room, ws, new Uint8Array(data), readOnly);
      } catch (e) {
        this.opts.log?.(`[sync] bad message in ${room.id}: ${(e as Error).message}`);
      }
    });
    const gone = () => {
      if (!room.conns.delete(ws)) return;
      if (room.conns.size === 0) this.close(room);
    };
    ws.on("close", gone);
    ws.on("error", gone);
    const enc = encoding.createEncoder();
    encoding.writeVarUint(enc, MSG_SYNC);
    syncProtocol.writeSyncStep1(enc, room.doc);
    this.send(ws, encoding.toUint8Array(enc));
  }

  private onMessage(room: Room, ws: WebSocket, data: Uint8Array, readOnly: boolean) {
    const dec = decoding.createDecoder(data);
    if (decoding.readVarUint(dec) !== MSG_SYNC) return; // awareness and the rest are not used
    // a read-only viewer may ask for the document (step 1) but not write to it (step 2, update)
    if (readOnly && decoding.peekVarUint(dec) !== syncProtocol.messageYjsSyncStep1) return;
    const reply = encoding.createEncoder();
    encoding.writeVarUint(reply, MSG_SYNC);
    syncProtocol.readSyncMessage(dec, reply, room.doc, ws);
    if (encoding.length(reply) > 1) this.send(ws, encoding.toUint8Array(reply));
  }

  /** Validate the document, save it, or put the last good design back. */
  private persist(room: Room) {
    clearTimeout(room.timer);
    room.timer = undefined;
    const design = readDesign(room.doc);
    if (sameDesign(design, room.saved)) return;
    try {
      const parsed = DesignSchema.safeParse(design);
      if (!parsed.success) throw new Error(`invalid design: ${parsed.error.issues[0]?.path.join(".")} ${parsed.error.issues[0]?.message}`);
      this.host.persist(room.id, parsed.data);
      room.saved = parsed.data;
      this.host.saveState(room.id, Y.encodeStateAsUpdate(room.doc));
    } catch (e) {
      this.opts.log?.(`[sync] ${room.id}: not saved, rolled back: ${(e as Error).message}`);
      applyDesign(room.doc, room.saved, "server");
    }
  }

  private close(room: Room) {
    if (room.timer) this.persist(room);
    room.off();
    room.doc.destroy();
    this.rooms.delete(room.id);
  }

  /** The session is being deleted: let go of its document without saving it, and disconnect whoever has it open. */
  drop(id: string) {
    const room = this.rooms.get(id);
    if (!room) return;
    clearTimeout(room.timer);
    room.timer = undefined;
    const open = [...room.conns.keys()];
    room.conns.clear();
    this.close(room);
    for (const ws of open) ws.close(1001, "session deleted");
  }

  /** Save any pending edits now. Call before reading a session's design (grading, phase snapshots). */
  flush(id: string) {
    const room = this.rooms.get(id);
    if (room?.timer) this.persist(room);
  }

  /** A design saved over REST while people are connected: show it to them. */
  applyRest(id: string, design: Design) {
    const room = this.rooms.get(id);
    if (!room) return;
    room.saved = design;
    applyDesign(room.doc, design, "rest");
  }

  /** Close every connection (shutdown). */
  closeAll() {
    for (const room of [...this.rooms.values()]) {
      for (const ws of room.conns.keys()) ws.close(1001, "server shutting down");
      this.close(room);
    }
    this.wss.close();
  }
}

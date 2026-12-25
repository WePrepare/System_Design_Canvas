import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { IndexeddbPersistence } from "y-indexeddb";
import { applyDesign, isEmptyDoc, observeDesign, readDesign, type Design } from "@sdc/core";

/**
 * Live design sync for one session (FR-8.11): a Yjs document shared over a WebSocket and kept in the
 * browser's IndexedDB, so a dropped connection or a closed tab loses nothing (EC-8.7).
 */

export type SyncStatus = "connecting" | "live" | "offline";

export interface SyncHandle {
  /** Make the shared document say `design`. Only what changed is written. */
  push(design: Design): void;
  status(): SyncStatus;
  /** Resolves once everything pushed so far has left this browser. Rejects when offline. */
  settle(): Promise<void>;
  stop(): void;
}

/** The name of the copy this browser keeps of a session's design. */
const localCopy = (sessionId: string) => `sdc-design-${sessionId}`;
/** Forget this browser's copy (the session was deleted). */
export const forgetLocalCopy = (sessionId: string) => {
  try {
    indexedDB.deleteDatabase(localCopy(sessionId));
  } catch {
    /* no IndexedDB, so nothing was kept */
  }
};

const LOCAL = "local";
/** If the socket has never opened after this long, the page falls back to plain HTTP saves. */
const GIVE_UP_MS = 4000;

export function startSync(
  sessionId: string,
  readOnly: boolean,
  cb: { onDesign(d: Design): void; onStatus(s: SyncStatus): void; onGiveUp(): void },
): SyncHandle {
  const doc = new Y.Doc();
  let idb: IndexeddbPersistence | null = null;
  try {
    idb = new IndexeddbPersistence(localCopy(sessionId), doc);
  } catch {
    /* private mode or no IndexedDB: live sync still works, offline restore does not */
  }
  const base = `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/sync`;
  const provider = new WebsocketProvider(base, sessionId, doc, { params: readOnly ? { readOnly: "1" } : {}, disableBc: true });

  let everConnected = false;
  let stopped = false;
  let status: SyncStatus = "connecting";
  const setStatus = (s: SyncStatus) => {
    if (s === status || stopped) return;
    status = s;
    cb.onStatus(s);
  };

  provider.on("status", ({ status: st }: { status: string }) => {
    if (st === "connected") {
      everConnected = true;
      setStatus("live");
    } else setStatus(everConnected || st === "disconnected" ? "offline" : "connecting");
  });
  const giveUp = setTimeout(() => {
    if (!everConnected && !stopped) {
      stop();
      cb.onGiveUp();
    }
  }, GIVE_UP_MS);

  // anything that is not this page's own write: the server, another tab or device, or the IndexedDB restore
  const hasContent = () => !isEmptyDoc(doc) || provider.synced;
  const unobserve = observeDesign(doc, (origin) => {
    if (origin === LOCAL || !hasContent()) return;
    cb.onDesign(readDesign(doc));
  });

  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(giveUp);
    unobserve();
    provider.destroy();
    // closes the database but keeps the stored copy for the next visit (clearData would delete it)
    void idb?.destroy();
  }

  return {
    push(design) {
      if (!stopped) applyDesign(doc, design, LOCAL);
    },
    status: () => status,
    async settle() {
      if (status !== "live") throw new Error("you are offline: your changes are kept on this device and will sync when the connection returns");
      // the socket sends in order, so once its buffer is empty the server has everything pushed so far
      for (let i = 0; i < 50 && ((provider as unknown as { ws?: WebSocket }).ws?.bufferedAmount ?? 0) > 0; i++) await new Promise((r) => setTimeout(r, 20));
      await new Promise((r) => setTimeout(r, 120));
    },
    stop,
  };
}

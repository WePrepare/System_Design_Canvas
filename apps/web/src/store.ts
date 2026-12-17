import { startSync, type SyncHandle } from "./sync";
import { create } from "zustand";
import { emptyDesign, isAnnotation, type Design, type DesignEdge, type DesignNode, type Evaluation, type SectionKey, type StudentProblemView } from "@sdc/core";
import { api, type Annotation, type Meta, type Phase, type Question, type Review, type SessionPublic } from "./api";

export type Tab = "brief" | "write" | "score" | "review" | "interview" | "drill";
export type SaveState = "idle" | "dirty" | "saving" | "saved" | "error" | "offline";
export type AlignMode = "left" | "center" | "right" | "top" | "middle" | "bottom";
export type ReorderMode = "front" | "back" | "forward" | "backward";

interface Snap {
  nodes: DesignNode[];
  edges: DesignEdge[];
}
interface Box {
  id: string;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}

/** Default sizes (nodes store their centre in x,y and optional w,h). */
export const DEFAULT_SIZE: Record<string, { w: number; h: number }> = { text: { w: 200, h: 36 }, note: { w: 180, h: 110 }, frame: { w: 320, h: 220 } };
export const sizeOf = (n: { type: string; w?: number; h?: number }) => ({ w: n.w ?? DEFAULT_SIZE[n.type]?.w ?? 156, h: n.h ?? DEFAULT_SIZE[n.type]?.h ?? 46 });
export const MIN_SIZE: Record<string, { w: number; h: number }> = { text: { w: 60, h: 28 }, note: { w: 100, h: 60 }, frame: { w: 160, h: 100 } };
export const minSizeOf = (type: string) => MIN_SIZE[type] ?? { w: 110, h: 40 };

interface State {
  meta: Meta | null;
  session: SessionPublic | null;
  problem: StudentProblemView | null;
  design: Design;
  selNodes: string[];
  selEdges: string[];
  editing: string | null;
  past: Snap[];
  future: Snap[];
  tab: Tab;
  save: SaveState;
  saveError: string | null;
  evaluation: Evaluation | null;
  evaluating: boolean;
  evalError: string | null;
  review: Review | null;
  viewReference: boolean;
  /** Nudge ids the student has dismissed this visit. */
  dismissedNudges: number[];
  dismissNudge(id: number): void;
  annotations: Annotation[];
  questions: Question[];
  readOnly: boolean;
  loadError: string | null;
  showLabels: boolean;

  loadMeta(): Promise<void>;
  openSession(id: string, readOnly?: boolean): Promise<void>;
  closeSession(): void;
  setTab(t: Tab): void;

  setSelection(nodes: string[], edges: string[]): void;
  clearSelection(): void;
  selectAll(): void;
  setEditing(id: string | null): void;

  addNode(type: string, label: string, pos?: { x: number; y: number }): string | null;
  setBoxes(boxes: Box[], final: boolean): void;
  nudge(dx: number, dy: number): void;
  updateNode(id: string, patch: Partial<DesignNode>): void;
  updateNodes(ids: string[], patch: Partial<DesignNode>): void;
  removeSelected(): void;
  removeNodes(ids: string[]): void;
  duplicateSelection(): void;
  copySelection(): void;
  paste(): void;
  reorder(mode: ReorderMode): void;
  align(mode: AlignMode): void;
  distribute(axis: "x" | "y"): void;

  addEdge(from: string, to: string): void;
  updateEdges(ids: string[], patch: Partial<DesignEdge>): void;
  reverseEdges(ids: string[]): void;
  removeEdges(ids: string[]): void;

  setSection(k: SectionKey, text: string): void;
  clearDesign(): void;
  loadReferenceAsMine(): void;
  undo(): void;
  redo(): void;

  flushSave(): Promise<void>;
  /** Take the design the server holds (after a photo was confirmed there). */
  refreshDesign(): Promise<void>;
  evaluate(): Promise<void>;
  loadReview(): Promise<void>;
  advancePhase(phase: Phase): Promise<void>;
  toggleReference(on?: boolean): void;
  toggleLabels(): void;
  refreshLive(): Promise<void>;
  revealClue(key: string): Promise<string | null>;
  answerQuestion(questionId: number, text: string): Promise<void>;
}

const uid = (p: string) => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const snap = (d: Design): Snap => ({ nodes: d.nodes.map((n) => ({ ...n })), edges: d.edges.map((e) => ({ ...e })) });
const sameSnap = (a: Snap, b: Snap) => JSON.stringify(a) === JSON.stringify(b);
const sameList = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

let saveTimer: ReturnType<typeof setTimeout> | undefined;
let gesture: Snap | null = null; // design as it was when a drag/resize began
let sync: SyncHandle | null = null;
let savedTimer: ReturnType<typeof setTimeout> | undefined;
let lastKey = "";
let lastAt = 0;
let clipboard: Snap | null = null;
let pasteCount = 0;

export const useStore = create<State>((set, get) => {
  const writable = () => !get().readOnly && !get().viewReference;
  const scheduleSave = () => {
    // live sync: write straight into the shared document; the page stays correct offline and catches up later
    if (sync) {
      sync.push(get().design);
      if (sync.status() === "live") {
        set({ save: "dirty" });
        clearTimeout(savedTimer);
        savedTimer = setTimeout(() => set((st) => (st.save === "dirty" ? { save: "saved" } : {})), 150);
      } else set({ save: "offline" });
      return;
    }
    set({ save: "dirty" });
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => void get().flushSave(), 700);
  };
  const pushHistory = (s: Snap) => set((st) => ({ past: [...st.past, s].slice(-100), future: [] }));

  /** Apply a discrete edit. Edits sharing a `key` within a second merge into one undo step (typing, nudging). */
  const touch = (design: Design, key?: string) => {
    if (!writable()) return;
    const now = Date.now();
    const merge = !!key && key === lastKey && now - lastAt < 1000;
    if (!merge) pushHistory(snap(get().design));
    lastKey = key ?? "";
    lastAt = now;
    set({ design });
    scheduleSave();
  };
  /** During a drag or resize: update live without history; `commit` records one undo step at the end. */
  const live = (design: Design) => {
    if (!gesture) gesture = snap(get().design);
    set({ design });
  };
  const commit = (design: Design) => {
    const before = gesture ?? snap(get().design);
    gesture = null;
    if (sameSnap(before, snap(design))) return set({ design });
    pushHistory(before);
    lastKey = "";
    set({ design });
    scheduleSave();
  };
  const applySnap = (s: Snap) => {
    const d = get().design;
    const ids = new Set(s.nodes.map((n) => n.id));
    const eids = new Set(s.edges.map((e) => e.id));
    set({
      design: { ...d, nodes: s.nodes.map((n) => ({ ...n })), edges: s.edges.map((e) => ({ ...e })) },
      selNodes: get().selNodes.filter((i) => ids.has(i)),
      selEdges: get().selEdges.filter((i) => eids.has(i)),
    });
    scheduleSave();
  };
  const withNodes = (f: (nodes: DesignNode[]) => DesignNode[]): Design => ({ ...get().design, nodes: f(get().design.nodes) });

  /** Copy nodes (and the edges between them) with fresh ids, offset, and select the copies. */
  const cloneInto = (source: Snap, offset: number) => {
    if (!writable() || !source.nodes.length) return;
    const idMap = new Map<string, string>();
    const nodes = source.nodes.map((n) => {
      const id = uid("n");
      idMap.set(n.id, id);
      return { ...n, id, x: (n.x ?? 0) + offset, y: (n.y ?? 0) + offset };
    });
    const edges = source.edges
      .filter((e) => idMap.has(e.from) && idMap.has(e.to))
      .map((e) => ({ ...e, id: uid("e"), from: idMap.get(e.from)!, to: idMap.get(e.to)! }));
    const d = get().design;
    touch({ ...d, nodes: [...d.nodes, ...nodes], edges: [...d.edges, ...edges] });
    set({ selNodes: nodes.map((n) => n.id), selEdges: [] });
  };

  return {
    meta: null,
    session: null,
    problem: null,
    design: emptyDesign(),
    selNodes: [],
    selEdges: [],
    editing: null,
    past: [],
    future: [],
    tab: "brief",
    save: "idle",
    saveError: null,
    evaluation: null,
    evaluating: false,
    evalError: null,
    review: null,
    viewReference: false,
    dismissedNudges: [],
    annotations: [],
    questions: [],
    readOnly: false,
    loadError: null,
    showLabels: false,

    async loadMeta() {
      if (!get().meta) set({ meta: await api.meta() });
    },

    async openSession(id, readOnly = false) {
      gesture = null;
      set({ loadError: null, session: null, problem: null, evaluation: null, review: null, viewReference: false, selNodes: [], selEdges: [], editing: null, past: [], future: [], tab: "brief", save: "idle", questions: [], annotations: [] });
      try {
        const [meta, session] = await Promise.all([get().meta ?? api.meta(), api.session(id)]);
        const problem = await api.problem(session.problemId);
        set({
          meta,
          session,
          problem,
          design: { ...emptyDesign(), ...session.design, sections: { ...emptyDesign().sections, ...session.design.sections } },
          evaluation: session.evaluation,
          annotations: session.annotations,
          questions: session.questions,
          readOnly,
          tab: session.drillOf ? "drill" : session.mode === "interview" ? "interview" : "brief",
        });
        sync?.stop();
        sync = startSync(id, readOnly, {
          onDesign: (d) => set((st) => (st.session?.id === id ? { design: { ...emptyDesign(), ...d } } : {})),
          onStatus: (st) => set((cur) => (readOnly ? {} : st === "offline" ? { save: "offline" } : st === "live" && cur.save === "offline" ? { save: "saved" } : {})),
          // the socket never opened (a proxy that blocks it, say): plain HTTP saves, as before live sync existed
          onGiveUp: () => {
            sync = null;
            if (!readOnly && get().save === "offline") set({ save: "idle" });
          },
        });
      } catch (e) {
        set({ loadError: (e as Error).message });
      }
    },

    closeSession() {
      clearTimeout(saveTimer);
      clearTimeout(savedTimer);
      sync?.stop();
      sync = null;
      set({ session: null, problem: null, design: emptyDesign(), evaluation: null, review: null, viewReference: false, selNodes: [], selEdges: [], editing: null, past: [], future: [] });
    },

    setTab: (tab) => set({ tab }),

    setSelection(nodes, edges) {
      const s = get();
      // Like a design tool: when components are selected, an arrow only comes along if both of its ends are selected.
      const ends = new Set(nodes);
      const keep = nodes.length
        ? edges.filter((id) => {
            const e = s.design.edges.find((x) => x.id === id);
            return !!e && ends.has(e.from) && ends.has(e.to);
          })
        : edges;
      if (sameList(nodes, s.selNodes) && sameList(keep, s.selEdges)) return;
      set({ selNodes: nodes, selEdges: keep });
    },
    clearSelection: () => set({ selNodes: [], selEdges: [], editing: null }),
    selectAll() {
      const d = get().design;
      set({ selNodes: d.nodes.map((n) => n.id), selEdges: d.edges.map((e) => e.id) });
    },
    setEditing: (editing) => set({ editing }),

    addNode(type, label, pos) {
      if (!writable()) return null;
      const d = get().design;
      const id = uid("n");
      const size = sizeOf({ type });
      const free = (x: number, y: number) =>
        d.nodes.every((n) => Math.abs((n.x ?? 0) - x) > (sizeOf(n).w + size.w) / 2 + 12 || Math.abs((n.y ?? 0) - y) > (sizeOf(n).h + size.h) / 2 + 12);
      let spot = { x: 110, y: 90 };
      search: for (let row = 0; row < 14; row++) {
        for (let col = 0; col < 6; col++) {
          const x = 110 + col * 190;
          const y = 90 + row * 110;
          if (free(x, y)) {
            spot = { x, y };
            break search;
          }
        }
      }
      const text = type === "text" ? "Double-click to edit" : type === "note" ? "Note" : type === "frame" ? "Group" : label;
      const node: DesignNode = { id, type, label: text, x: pos?.x ?? spot.x, y: pos?.y ?? spot.y };
      if (type === "text" || type === "note" || type === "frame") {
        node.w = size.w;
        node.h = size.h;
      }
      if (type === "note") node.color = "amber";
      touch({ ...d, nodes: [...d.nodes, node] });
      set({ selNodes: [id], selEdges: [], editing: isAnnotation(type) ? id : null });
      return id;
    },

    setBoxes(boxes, final) {
      if (!writable() || !boxes.length) return;
      const by = new Map(boxes.map((b) => [b.id, b]));
      const next = withNodes((nodes) =>
        nodes.map((n) => {
          const b = by.get(n.id);
          return b ? { ...n, x: b.x ?? n.x, y: b.y ?? n.y, ...(b.w !== undefined ? { w: Math.round(b.w) } : {}), ...(b.h !== undefined ? { h: Math.round(b.h) } : {}) } : n;
        }),
      );
      (final ? commit : live)(next);
    },

    nudge(dx, dy) {
      const ids = new Set(get().selNodes);
      if (!ids.size || !writable()) return;
      touch(withNodes((nodes) => nodes.map((n) => (ids.has(n.id) ? { ...n, x: (n.x ?? 0) + dx, y: (n.y ?? 0) + dy } : n))), "nudge");
    },

    updateNode(id, patch) {
      touch(withNodes((nodes) => nodes.map((n) => (n.id === id ? { ...n, ...patch } : n))), `node:${id}:${Object.keys(patch).join(",")}`);
    },
    updateNodes(ids, patch) {
      const set_ = new Set(ids);
      touch(withNodes((nodes) => nodes.map((n) => (set_.has(n.id) ? { ...n, ...patch } : n))));
    },

    removeNodes(ids) {
      if (!writable() || !ids.length) return;
      const gone = new Set(ids);
      const d = get().design;
      touch({ ...d, nodes: d.nodes.filter((n) => !gone.has(n.id)), edges: d.edges.filter((e) => !gone.has(e.from) && !gone.has(e.to)) });
      set((s) => ({ selNodes: s.selNodes.filter((i) => !gone.has(i)), editing: null }));
    },
    removeEdges(ids) {
      if (!writable() || !ids.length) return;
      const gone = new Set(ids);
      const d = get().design;
      touch({ ...d, edges: d.edges.filter((e) => !gone.has(e.id)) });
      set((s) => ({ selEdges: s.selEdges.filter((i) => !gone.has(i)) }));
    },
    removeSelected() {
      const { selNodes, selEdges } = get();
      if (!writable() || (!selNodes.length && !selEdges.length)) return;
      const gone = new Set(selNodes);
      const goneE = new Set(selEdges);
      const d = get().design;
      touch({ ...d, nodes: d.nodes.filter((n) => !gone.has(n.id)), edges: d.edges.filter((e) => !goneE.has(e.id) && !gone.has(e.from) && !gone.has(e.to)) });
      set({ selNodes: [], selEdges: [], editing: null });
    },

    duplicateSelection() {
      const { selNodes, design } = get();
      const ids = new Set(selNodes);
      cloneInto({ nodes: design.nodes.filter((n) => ids.has(n.id)), edges: design.edges.filter((e) => ids.has(e.from) && ids.has(e.to)) }, 28);
    },
    copySelection() {
      const { selNodes, design } = get();
      const ids = new Set(selNodes);
      if (!ids.size) return;
      clipboard = snap({ ...design, nodes: design.nodes.filter((n) => ids.has(n.id)), edges: design.edges.filter((e) => ids.has(e.from) && ids.has(e.to)) });
      pasteCount = 0;
    },
    paste() {
      if (!clipboard) return;
      pasteCount += 1;
      cloneInto(clipboard, 28 * pasteCount);
    },

    reorder(mode) {
      const ids = new Set(get().selNodes);
      if (!ids.size || !writable()) return;
      const a = [...get().design.nodes];
      if (mode === "front") a.splice(0, a.length, ...a.filter((n) => !ids.has(n.id)), ...a.filter((n) => ids.has(n.id)));
      else if (mode === "back") a.splice(0, a.length, ...a.filter((n) => ids.has(n.id)), ...a.filter((n) => !ids.has(n.id)));
      else if (mode === "forward") for (let i = a.length - 2; i >= 0; i--) if (ids.has(a[i].id) && !ids.has(a[i + 1].id)) [a[i], a[i + 1]] = [a[i + 1], a[i]];
      else for (let i = 1; i < a.length; i++) if (ids.has(a[i].id) && !ids.has(a[i - 1].id)) [a[i], a[i - 1]] = [a[i - 1], a[i]];
      touch({ ...get().design, nodes: a });
    },

    align(mode) {
      const ids = new Set(get().selNodes);
      const sel = get().design.nodes.filter((n) => ids.has(n.id));
      if (sel.length < 2 || !writable()) return;
      const box = (n: DesignNode) => {
        const { w, h } = sizeOf(n);
        return { l: (n.x ?? 0) - w / 2, r: (n.x ?? 0) + w / 2, t: (n.y ?? 0) - h / 2, b: (n.y ?? 0) + h / 2 };
      };
      const bs = sel.map(box);
      const L = Math.min(...bs.map((b) => b.l)), R = Math.max(...bs.map((b) => b.r)), T = Math.min(...bs.map((b) => b.t)), B = Math.max(...bs.map((b) => b.b));
      touch(
        withNodes((nodes) =>
          nodes.map((n) => {
            if (!ids.has(n.id)) return n;
            const { w, h } = sizeOf(n);
            if (mode === "left") return { ...n, x: L + w / 2 };
            if (mode === "right") return { ...n, x: R - w / 2 };
            if (mode === "center") return { ...n, x: (L + R) / 2 };
            if (mode === "top") return { ...n, y: T + h / 2 };
            if (mode === "bottom") return { ...n, y: B - h / 2 };
            return { ...n, y: (T + B) / 2 };
          }),
        ),
      );
    },

    distribute(axis) {
      const ids = new Set(get().selNodes);
      const sel = get().design.nodes.filter((n) => ids.has(n.id));
      if (sel.length < 3 || !writable()) return;
      const key = axis === "x" ? "x" : "y";
      const sorted = [...sel].sort((a, b) => (a[key] ?? 0) - (b[key] ?? 0));
      const first = sorted[0][key] ?? 0;
      const step = ((sorted[sorted.length - 1][key] ?? 0) - first) / (sorted.length - 1);
      const target = new Map(sorted.map((n, i) => [n.id, first + step * i]));
      touch(withNodes((nodes) => nodes.map((n) => (target.has(n.id) ? { ...n, [key]: target.get(n.id) } : n))));
    },

    addEdge(from, to) {
      if (!writable() || from === to) return;
      const d = get().design;
      if (d.edges.some((e) => e.from === from && e.to === to)) return;
      const id = uid("e");
      touch({ ...d, edges: [...d.edges, { id, from, to }] });
      set({ selNodes: [], selEdges: [id] });
    },
    updateEdges(ids, patch) {
      if (!writable()) return;
      const set_ = new Set(ids);
      const d = get().design;
      touch({ ...d, edges: d.edges.map((e) => (set_.has(e.id) ? { ...e, ...patch } : e)) }, `edge:${ids.join(",")}:${Object.keys(patch).join(",")}`);
    },
    reverseEdges(ids) {
      if (!writable()) return;
      const set_ = new Set(ids);
      const d = get().design;
      const taken = new Set(d.edges.map((e) => `${e.from}>${e.to}`));
      touch({
        ...d,
        edges: d.edges.map((e) => (set_.has(e.id) && !taken.has(`${e.to}>${e.from}`) ? { ...e, from: e.to, to: e.from } : e)),
      });
    },

    setSection(k, text) {
      if (get().readOnly) return;
      const d = get().design;
      set({ design: { ...d, sections: { ...d.sections, [k]: text } } });
      scheduleSave();
    },

    clearDesign() {
      if (!writable()) return;
      touch({ ...get().design, nodes: [], edges: [] });
      set({ selNodes: [], selEdges: [], editing: null });
    },

    loadReferenceAsMine() {
      const r = get().review;
      if (!r || !writable()) return;
      touch({ ...get().design, nodes: r.referenceDesign.nodes.map((n) => ({ ...n })), edges: r.referenceDesign.edges.map((e) => ({ ...e })) });
      set({ viewReference: false, selNodes: [], selEdges: [] });
    },

    undo() {
      const { past, design } = get();
      if (!past.length || !writable()) return;
      const prev = past[past.length - 1];
      set((s) => ({ past: s.past.slice(0, -1), future: [...s.future, snap(design)] }));
      lastKey = "";
      applySnap(prev);
    },
    redo() {
      const { future, design } = get();
      if (!future.length || !writable()) return;
      const next = future[future.length - 1];
      set((s) => ({ future: s.future.slice(0, -1), past: [...s.past, snap(design)] }));
      lastKey = "";
      applySnap(next);
    },

    async refreshDesign() {
      const { session } = get();
      if (!session) return;
      const fresh = await api.session(session.id);
      set((s) => (s.session?.id === session.id ? { design: { ...emptyDesign(), ...fresh.design, sections: { ...emptyDesign().sections, ...fresh.design.sections } }, selNodes: [], selEdges: [] } : {}));
    },

    async flushSave() {
      const { session, design, readOnly } = get();
      if (sync) return; // live sync saves as you go
      if (!session || readOnly || get().save === "idle" || get().save === "saved") return;
      clearTimeout(saveTimer);
      set({ save: "saving", saveError: null });
      try {
        await api.saveDesign(session.id, design);
        set((s) => (s.save === "saving" ? { save: "saved" } : {})); // a newer edit may have arrived meanwhile
      } catch (e) {
        set({ save: "error", saveError: (e as Error).message });
      }
    },

    async evaluate() {
      const { session } = get();
      if (!session) return;
      set({ evaluating: true, evalError: null });
      try {
        await get().flushSave();
        if (sync) await sync.settle();
        if (get().save === "error") throw new Error(`could not save your design: ${get().saveError}`);
        const ev = await api.evaluate(session.id);
        set({ evaluation: ev, tab: "score" });
        window.parent !== window && window.parent.postMessage({ source: "sdc", type: "evaluated", sessionId: session.id, total: ev.total }, "*");
      } catch (e) {
        set({ evalError: (e as Error).message });
      } finally {
        set({ evaluating: false });
      }
    },

    async loadReview() {
      const { session } = get();
      if (!session || get().review) return;
      set({ review: await api.review(session.id) });
    },

    async advancePhase(phase) {
      const { session } = get();
      if (!session) return;
      await api.setPhase(session.id, phase);
      const fresh = await api.session(session.id);
      set((s) => (s.session ? { session: { ...s.session, phase: fresh.phase, phaseTimeline: fresh.phaseTimeline, nudges: fresh.nudges } } : {}));
    },

    dismissNudge: (id) => set((s) => ({ dismissedNudges: [...s.dismissedNudges, id] })),

    toggleReference(on) {
      set((s) => ({ viewReference: on ?? !s.viewReference, selNodes: [], selEdges: [], editing: null }));
    },
    toggleLabels: () => set((s) => ({ showLabels: !s.showLabels })),

    /** Poll for things the interviewer does: notes on components and new questions. */
    async refreshLive() {
      const { session } = get();
      if (!session) return;
      try {
        const fresh = await api.session(session.id);
        set((s) => {
          const patch: Partial<State> = {};
          if (s.annotations.length !== fresh.annotations.length) patch.annotations = fresh.annotations;
          const sig = (qs: Question[]) => qs.map((q) => `${q.id}:${q.answers.length}`).join(",");
          if (sig(s.questions) !== sig(fresh.questions)) patch.questions = fresh.questions;
          // the interviewer can move the round on; keep the indicator in step
          const nudgeSig = (n: Array<{ id: number }> = []) => n.map((x) => x.id).join(",");
          if (s.session && (s.session.phase !== fresh.phase || nudgeSig(s.session.nudges) !== nudgeSig(fresh.nudges))) {
            patch.session = { ...s.session, phase: fresh.phase, phaseTimeline: fresh.phaseTimeline, nudges: fresh.nudges };
          }
          return patch;
        });
      } catch {
        /* offline: ignore, try again next tick */
      }
    },

    async revealClue(key) {
      const { session } = get();
      if (!session) return null;
      const r = await api.clue(session.id, key);
      set((s) => ({ session: { ...s.session!, clues: { ...s.session!.clues, [key]: [...(s.session!.clues[key] ?? []), r.clue] } } }));
      return r.clue;
    },

    async answerQuestion(questionId, text) {
      const { session } = get();
      if (!session) return;
      const a = await api.answer(session.id, questionId, text);
      set((s) => ({ questions: s.questions.map((q) => (q.id === questionId ? { ...q, answers: [...q.answers, a] } : q)) }));
    },
  };
});

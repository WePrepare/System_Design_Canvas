import * as Y from "yjs";
import { SECTION_KEYS, type Design, type DesignEdge, type DesignNode } from "./schema";

/**
 * A Design as a Yjs document (spec FR-8.11), shared by the server and the browser.
 *
 *  - nodes / edges: a Y.Map keyed by id; each value is the whole node or edge, so two people editing the
 *    SAME component at once resolve last-writer-wins, while edits to different components merge.
 *  - z-order: nodes carry a hidden `z` so the array order survives a map.
 *  - sections: one Y.Text each, so two people typing in the same write-up merge character by character.
 */

const NODES = "nodes";
const EDGES = "edges";
const SECTIONS = "sections";

const stable = (v: unknown): string =>
  JSON.stringify(v, (_k, val) =>
    val && typeof val === "object" && !Array.isArray(val) ? Object.fromEntries(Object.entries(val as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : 1))) : val,
  );

type ZNode = DesignNode & { z?: number };

const nodesOf = (doc: Y.Doc) => doc.getMap<ZNode>(NODES);
const edgesOf = (doc: Y.Doc) => doc.getMap<DesignEdge>(EDGES);
const sectionsOf = (doc: Y.Doc) => doc.getMap<Y.Text>(SECTIONS);

/** True when nothing has ever been written to the document. */
export function isEmptyDoc(doc: Y.Doc): boolean {
  return nodesOf(doc).size === 0 && edgesOf(doc).size === 0 && SECTION_KEYS.every((k) => (sectionsOf(doc).get(k)?.length ?? 0) === 0);
}

export function readDesign(doc: Y.Doc): Design {
  const nodes = [...nodesOf(doc).values()]
    .sort((a, b) => (a.z ?? 0) - (b.z ?? 0) || (a.id < b.id ? -1 : 1))
    .map(({ z: _z, ...n }) => n as DesignNode);
  const edges = [...edgesOf(doc).values()].sort((a, b) => (a.id < b.id ? -1 : 1));
  const sections = Object.fromEntries(SECTION_KEYS.map((k) => [k, sectionsOf(doc).get(k)?.toString() ?? ""])) as Design["sections"];
  return { nodes, edges, sections };
}

/** Replace `text` with `next` by changing only the middle, so concurrent edits elsewhere survive. */
function setText(text: Y.Text, next: string) {
  const cur = text.toString();
  if (cur === next) return;
  let a = 0;
  const max = Math.min(cur.length, next.length);
  while (a < max && cur.charCodeAt(a) === next.charCodeAt(a)) a++;
  let b = 0;
  while (b < max - a && cur.charCodeAt(cur.length - 1 - b) === next.charCodeAt(next.length - 1 - b)) b++;
  if (cur.length - a - b > 0) text.delete(a, cur.length - a - b);
  if (next.length - a - b > 0) text.insert(a, next.slice(a, next.length - b));
}

/**
 * Make the document say `design`, touching only what differs. Returns true when anything changed.
 * `origin` tags the transaction so listeners can tell their own writes from other people's.
 */
export function applyDesign(doc: Y.Doc, design: Design, origin?: unknown): boolean {
  let changed = false;
  doc.transact(() => {
    const nodes = nodesOf(doc);
    const keep = new Set(design.nodes.map((n) => n.id));
    for (const id of [...nodes.keys()]) if (!keep.has(id)) (nodes.delete(id), (changed = true));

    // keep existing z values while the relative order is unchanged; renumber only on a real reorder
    const existing = design.nodes.filter((n) => nodes.has(n.id));
    const zs = existing.map((n) => nodes.get(n.id)!.z ?? 0);
    const inOrder = zs.every((z, i) => i === 0 || z > zs[i - 1]);
    let nextZ = Math.max(-1, ...[...nodes.values()].map((n) => n.z ?? 0)) + 1;
    design.nodes.forEach((n, i) => {
      const old = nodes.get(n.id);
      const z = old ? (inOrder ? old.z ?? i : i) : nextZ++;
      const val: ZNode = { ...n, z };
      if (!old || stable(old) !== stable(val)) (nodes.set(n.id, val), (changed = true));
    });

    const edges = edgesOf(doc);
    const ekeep = new Set(design.edges.map((e) => e.id));
    for (const id of [...edges.keys()]) if (!ekeep.has(id)) (edges.delete(id), (changed = true));
    for (const e of design.edges) {
      const old = edges.get(e.id);
      if (!old || stable(old) !== stable(e)) (edges.set(e.id, e), (changed = true));
    }

    const secs = sectionsOf(doc);
    for (const k of SECTION_KEYS) {
      let t = secs.get(k);
      if (!t) (secs.set(k, (t = new Y.Text())), (changed = true));
      const next = design.sections[k] ?? "";
      if (t.toString() !== next) (setText(t, next), (changed = true));
    }
  }, origin);
  return changed;
}

/** Fire `fn` after any change to the design part of the document. Returns an unsubscribe. */
export function observeDesign(doc: Y.Doc, fn: (origin: unknown, local: boolean) => void): () => void {
  const h = (_e: unknown, tr: Y.Transaction) => fn(tr.origin, tr.local);
  const roots = [nodesOf(doc), edgesOf(doc), sectionsOf(doc)];
  roots.forEach((r) => r.observeDeep(h as never));
  return () => roots.forEach((r) => r.unobserveDeep(h as never));
}

export const sameDesign = (a: Design, b: Design) => stable(a) === stable(b);

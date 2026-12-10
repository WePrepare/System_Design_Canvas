import { SECTION_KEYS, type Design } from "@sdc/core";

export interface DiffEvent {
  type: string;
  payload: Record<string, unknown>;
}

/**
 * Compare two designs and describe what changed in words an interviewer agent can use
 * ("candidate added a Cache and connected it to URL Service"). Pure position moves are ignored.
 */
export function diffDesign(prev: Design, next: Design, typeLabel: (t?: string) => string): DiffEvent[] {
  const out: DiffEvent[] = [];
  const pn = new Map(prev.nodes.map((n) => [n.id, n]));
  const nn = new Map(next.nodes.map((n) => [n.id, n]));
  const nameOf = (m: Map<string, { label: string }>, id: string) => m.get(id)?.label ?? id;

  for (const n of next.nodes) {
    const old = pn.get(n.id);
    if (!old) {
      out.push({ type: "node_added", payload: { id: n.id, label: n.label, componentType: n.type, componentLabel: typeLabel(n.type) } });
      continue;
    }
    if (old.label !== n.label) out.push({ type: "node_renamed", payload: { id: n.id, from: old.label, to: n.label } });
    if ((old.replicas ?? 1) !== (n.replicas ?? 1)) {
      out.push({ type: "replicas_changed", payload: { id: n.id, label: n.label, from: old.replicas ?? 1, to: n.replicas ?? 1 } });
    }
    if ((old.notes ?? "") !== (n.notes ?? "")) {
      out.push({ type: "node_notes_changed", payload: { id: n.id, label: n.label, chars: (n.notes ?? "").length } });
    }
  }
  for (const n of prev.nodes) {
    if (!nn.has(n.id)) out.push({ type: "node_removed", payload: { id: n.id, label: n.label, componentType: n.type } });
  }

  const pe = new Map(prev.edges.map((e) => [e.id, e]));
  const ne = new Map(next.edges.map((e) => [e.id, e]));
  for (const e of next.edges) {
    const old = pe.get(e.id);
    if (!old) {
      out.push({
        type: "edge_added",
        payload: { id: e.id, from: nameOf(nn, e.from), to: nameOf(nn, e.to), label: e.label ?? "", async: !!e.async },
      });
    } else if (!!old.async !== !!e.async) {
      out.push({ type: "edge_async_toggled", payload: { id: e.id, from: nameOf(nn, e.from), to: nameOf(nn, e.to), async: !!e.async } });
    } else if ((old.label ?? "") !== (e.label ?? "")) {
      out.push({ type: "edge_labeled", payload: { id: e.id, from: nameOf(nn, e.from), to: nameOf(nn, e.to), label: e.label ?? "" } });
    }
  }
  for (const e of prev.edges) {
    if (!ne.has(e.id)) out.push({ type: "edge_removed", payload: { id: e.id, from: nameOf(pn, e.from), to: nameOf(pn, e.to) } });
  }

  for (const k of SECTION_KEYS) {
    const a = prev.sections[k] ?? "";
    const b = next.sections[k] ?? "";
    if (a !== b) out.push({ type: "section_edited", payload: { section: k, chars: b.length, delta: b.length - a.length } });
  }
  return out.slice(0, 50);
}

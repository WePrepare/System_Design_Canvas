import { SECTION_KEYS, isAnnotation, type Design, type SectionKey } from "./schema";

/** What changed between two points in a session's history (the phase snapshot viewer). Annotations are ignored. */
export interface DesignChange {
  addedNodes: string[];
  removedNodes: string[];
  renamed: Array<{ from: string; to: string }>;
  addedEdges: string[];
  removedEdges: string[];
  /** Write-up sections whose text changed, with their length before and after. */
  sections: Array<{ key: SectionKey; from: number; to: number }>;
  /** True when nothing a reader would notice changed (pure moves and styling do not count). */
  empty: boolean;
}

const SECTION_TITLES: Record<SectionKey, string> = {
  requirements: "Requirements",
  estimation: "Estimation",
  api: "API design",
  dataModel: "Data model",
  tradeoffs: "Trade-offs",
  notes: "Notes",
};

/** Compare `next` with `prev` (null means the start of the session: an empty design). */
export function compareDesigns(prev: Design | null, next: Design): DesignChange {
  const pNodes = (prev?.nodes ?? []).filter((n) => !isAnnotation(n.type));
  const nNodes = next.nodes.filter((n) => !isAnnotation(n.type));
  const pById = new Map(pNodes.map((n) => [n.id, n]));
  const nById = new Map(nNodes.map((n) => [n.id, n]));
  const name = (n: { id: string; label: string; type: string }) => n.label || n.type || n.id;

  const addedNodes = nNodes.filter((n) => !pById.has(n.id)).map(name);
  const removedNodes = pNodes.filter((n) => !nById.has(n.id)).map(name);
  const renamed = nNodes.flatMap((n) => {
    const old = pById.get(n.id);
    return old && old.label !== n.label ? [{ from: name(old), to: name(n) }] : [];
  });

  // Arrows are compared by their ends, so deleting and redrawing the same arrow is no change.
  const label = (d: Design | null, id: string) => {
    const n = d?.nodes.find((x) => x.id === id);
    return n ? name(n) : id;
  };
  const edgeKey = (d: Design | null, e: { from: string; to: string }) => `${label(d, e.from)} → ${label(d, e.to)}`;
  const visible = (d: Design | null, e: { from: string; to: string }) => {
    const ok = (id: string) => {
      const n = d?.nodes.find((x) => x.id === id);
      return !!n && !isAnnotation(n.type);
    };
    return ok(e.from) && ok(e.to);
  };
  const pEdges = new Set((prev?.edges ?? []).filter((e) => visible(prev, e)).map((e) => edgeKey(prev, e)));
  const nEdges = new Set(next.edges.filter((e) => visible(next, e)).map((e) => edgeKey(next, e)));
  const addedEdges = [...nEdges].filter((k) => !pEdges.has(k));
  const removedEdges = [...pEdges].filter((k) => !nEdges.has(k));

  const sections = SECTION_KEYS.flatMap((key) => {
    const a = (prev?.sections?.[key] ?? "").trim();
    const b = (next.sections?.[key] ?? "").trim();
    return a === b ? [] : [{ key, from: a.length, to: b.length }];
  });

  const empty = !addedNodes.length && !removedNodes.length && !renamed.length && !addedEdges.length && !removedEdges.length && !sections.length;
  return { addedNodes, removedNodes, renamed, addedEdges, removedEdges, sections, empty };
}

const list = (xs: string[], max = 4) => (xs.length > max ? `${xs.slice(0, max).join(", ")} and ${xs.length - max} more` : xs.join(", "));
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** The change as short sentences for a reader. */
export function describeChange(c: DesignChange): string[] {
  const out: string[] = [];
  if (c.addedNodes.length) out.push(`Added ${plural(c.addedNodes.length, "component")}: ${list(c.addedNodes)}`);
  if (c.removedNodes.length) out.push(`Removed ${plural(c.removedNodes.length, "component")}: ${list(c.removedNodes)}`);
  for (const r of c.renamed.slice(0, 4)) out.push(`Renamed ${r.from} to ${r.to}`);
  if (c.addedEdges.length) out.push(`Drew ${plural(c.addedEdges.length, "arrow")}: ${list(c.addedEdges, 3)}`);
  if (c.removedEdges.length) out.push(`Removed ${plural(c.removedEdges.length, "arrow")}: ${list(c.removedEdges, 3)}`);
  for (const s of c.sections) {
    out.push(s.from === 0 ? `Wrote ${SECTION_TITLES[s.key]} (${s.to} characters)` : s.to === 0 ? `Cleared ${SECTION_TITLES[s.key]}` : `Edited ${SECTION_TITLES[s.key]} (${s.from} to ${s.to} characters)`);
  }
  return out;
}

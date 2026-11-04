/** Layered left-to-right auto layout for architecture graphs (used to draw reference solutions). */
export interface LayoutInput {
  components: Array<{ id: string; type: string }>;
  edges: Array<{ from: string; to: string }>;
}

export const CANVAS_H = 620;
export const NODE_W = 156;
export const NODE_H = 46;

export function autoLayout({ components, edges }: LayoutInput): Record<string, { x: number; y: number }> {
  const adj: Record<string, string[]> = {};
  components.forEach((c) => (adj[c.id] = []));
  edges.forEach((e) => adj[e.from]?.push(e.to));

  const depth: Record<string, number> = {};
  const q: string[] = [];
  components
    .filter((c) => c.type === "client")
    .forEach((c) => {
      depth[c.id] = 0;
      q.push(c.id);
    });
  if (!q.length && components.length) {
    depth[components[0].id] = 0;
    q.push(components[0].id);
  }
  while (q.length) {
    const id = q.shift()!;
    for (const n of adj[id]) {
      if (!(n in depth)) {
        depth[n] = depth[id] + 1;
        q.push(n);
      }
    }
  }
  // nodes nothing reaches (schedulers, back-edge sources): one column left of what they feed
  for (let pass = 0; pass < components.length; pass++) {
    let changed = false;
    for (const c of components) {
      if (c.id in depth) continue;
      const nd = adj[c.id].filter((n) => n in depth).map((n) => depth[n]);
      if (nd.length) {
        depth[c.id] = Math.max(0, Math.min(...nd) - 1);
        changed = true;
      }
    }
    if (!changed) break;
  }
  const max = Math.max(0, ...Object.values(depth));
  components.forEach((c) => {
    if (!(c.id in depth)) depth[c.id] = max + 1;
  });

  const cols = Math.max(0, ...Object.values(depth)) + 1;
  const xs = Math.min(230, Math.max(200, 1000 / Math.max(cols - 1, 1)));
  const groups: Record<number, string[]> = {};
  components.forEach((c) => (groups[depth[c.id]] ||= []).push(c.id));

  const pos: Record<string, { x: number; y: number }> = {};
  for (const [d, ids] of Object.entries(groups)) {
    ids.forEach((id, i) => {
      pos[id] = { x: 100 + Number(d) * xs, y: (CANVAS_H * (i + 1)) / (ids.length + 1) };
    });
  }
  return pos;
}

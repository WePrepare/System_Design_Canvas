import { isAnnotation, type DeterministicCheckT, type Design, type Problem } from "./schema";

/** Minimal graph shape shared by reference solutions and student designs. */
export interface GraphNode {
  id: string;
  type: string;
  replicas?: number;
}
export interface GraphEdge {
  from: string;
  to: string;
  async?: boolean;
}
export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export function referenceGraph(problem: Problem): Graph {
  const s = problem.referenceSolution;
  return {
    nodes: s.components.map((c) => ({ id: c.id, type: c.type, replicas: c.replicas })),
    edges: s.edges.map((e) => ({ from: e.from, to: e.to, async: e.async })),
  };
}

export function designGraph(design: Design): Graph {
  // text boxes, notes and frames are drawing aids: they never count as components or take part in paths
  const real = design.nodes.filter((n) => !isAnnotation(n.type));
  const ids = new Set(real.map((n) => n.id));
  return {
    nodes: real.map((n) => ({ id: n.id, type: n.type, replicas: n.replicas })),
    edges: design.edges.filter((e) => ids.has(e.from) && ids.has(e.to)).map((e) => ({ from: e.from, to: e.to, async: e.async })),
  };
}

/** Port of tools/validate.py run_check. Keep the two in sync. */
export function runCheck(chk: DeterministicCheckT, g: Graph): boolean {
  const byId = new Map(g.nodes.map((n) => [n.id, n]));
  const adj = new Map<string, string[]>(g.nodes.map((n) => [n.id, []]));
  for (const e of g.edges) {
    if (adj.has(e.from) && byId.has(e.to)) adj.get(e.from)!.push(e.to);
  }
  const ofType = (t?: string) => g.nodes.filter((n) => n.type === t);

  switch (chk.op) {
    case "hasType":
      return ofType(chk.type).length >= (chk.min ?? 1);
    case "connected":
      return ofType(chk.from).some((a) => adj.get(a.id)!.some((b) => byId.get(b)!.type === chk.to));
    case "pathThrough": {
      const seen = new Set<string>();
      const stack: Array<[string, boolean]> = ofType(chk.from).map((n) => [n.id, n.type === chk.through]);
      while (stack.length) {
        const [id, passed] = stack.pop()!;
        const key = `${id}:${passed}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (passed && byId.get(id)!.type === chk.to) return true;
        for (const nx of adj.get(id)!) stack.push([nx, passed || byId.get(nx)!.type === chk.through]);
      }
      return false;
    }
    case "replicated": {
      const ns = ofType(chk.type);
      const m = chk.min ?? 2;
      return ns.length >= m || ns.some((n) => (n.replicas ?? 1) >= m);
    }
    case "asyncEdgeTo":
      return g.edges.some((e) => e.async && byId.get(e.to)?.type === chk.to);
  }
}

/** Human description of a deterministic check, for result screens. */
export function describeCheck(chk: DeterministicCheckT, label: (t?: string) => string): string {
  switch (chk.op) {
    case "hasType":
      return `Has a ${label(chk.type)}${chk.min && chk.min > 1 ? ` (at least ${chk.min})` : ""}`;
    case "connected":
      return `${label(chk.from)} connects directly to ${label(chk.to)}`;
    case "pathThrough":
      return `A request path runs ${label(chk.from)} → ${label(chk.through)} → ${label(chk.to)}`;
    case "replicated":
      return `${label(chk.type)} has at least ${chk.min ?? 2} replicas`;
    case "asyncEdgeTo":
      return `An asynchronous edge feeds a ${label(chk.to)}`;
  }
}

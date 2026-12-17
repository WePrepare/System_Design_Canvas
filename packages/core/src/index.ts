export * from "./schema";
export * from "./checks";
export * from "./formula";
export * from "./views";
export * from "./layout";
export * from "./guides";
export * from "./grader";
export * from "./quantities";
export * from "./rules";
export * from "./probes";
export * from "./ydesign";
export * from "./vision";
export * from "./history";
export * from "./handoff";

/** Convert a reference solution into a Design (so it can be loaded onto the canvas or graded). */
import type { Design, Problem } from "./schema";
import { emptyDesign } from "./schema";
import { autoLayout } from "./layout";

export function referenceAsDesign(problem: Problem): Design {
  const s = problem.referenceSolution;
  const pos = autoLayout({ components: s.components, edges: s.edges });
  const d = emptyDesign();
  d.nodes = s.components.map((c) => ({
    id: c.id,
    type: c.type,
    label: c.label.replace(/\s*\(.*?\)\s*/g, " ").trim(),
    replicas: c.replicas,
    notes: c.purpose,
    x: pos[c.id]?.x,
    y: pos[c.id]?.y,
  }));
  d.edges = s.edges.map((e, i) => ({ id: `e${i + 1}`, from: e.from, to: e.to, label: e.label, async: e.async }));
  return d;
}

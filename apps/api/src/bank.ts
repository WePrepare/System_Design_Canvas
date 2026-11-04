import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { ProblemSchema, type Problem } from "@sdc/core";

export interface ComponentDef {
  type: string;
  label: string;
  unlockLevel: number;
  category: string;
}
export interface ConceptDef {
  id: string;
  name: string;
  level: number;
  prereqs: string[];
}

export interface Bank {
  problems: Problem[];
  byId: Map<string, Problem>;
  components: ComponentDef[];
  componentByType: Map<string, ComponentDef>;
  concepts: ConceptDef[];
  label: (type?: string) => string;
}

export const LEVEL_NAMES: Record<number, string> = { 1: "Foundations", 2: "Intermediate", 3: "Advanced", 4: "Expert" };

/** Load and validate the problem bank from packages/problems. Throws on any invalid file. */
export function loadBank(problemsRoot: string): Bank {
  const dataDir = join(problemsRoot, "data");
  if (!existsSync(dataDir)) throw new Error(`problem bank not found at ${dataDir}`);
  const problems: Problem[] = [];
  for (const lvl of readdirSync(dataDir).sort()) {
    for (const f of readdirSync(join(dataDir, lvl)).sort()) {
      if (!f.endsWith(".json")) continue;
      const raw = JSON.parse(readFileSync(join(dataDir, lvl, f), "utf8"));
      const parsed = ProblemSchema.safeParse(raw);
      if (!parsed.success) throw new Error(`${lvl}/${f}: ${parsed.error.issues[0]?.message} at ${parsed.error.issues[0]?.path.join(".")}`);
      problems.push(parsed.data);
    }
  }
  problems.sort((a, b) => a.difficulty - b.difficulty || a.title.localeCompare(b.title));
  const components: ComponentDef[] = JSON.parse(readFileSync(join(problemsRoot, "components.json"), "utf8")).components;
  const concepts: ConceptDef[] = JSON.parse(readFileSync(join(problemsRoot, "concepts.json"), "utf8")).concepts;
  const componentByType = new Map(components.map((c) => [c.type, c]));
  return {
    problems,
    byId: new Map(problems.map((p) => [p.id, p])),
    components,
    componentByType,
    concepts,
    label: (t) => (t ? componentByType.get(t)?.label ?? t : "?"),
  };
}

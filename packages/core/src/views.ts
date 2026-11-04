import type { Problem } from "./schema";

/**
 * Audience-specific projections of a problem. The student view must never contain the reference
 * solution, rubric, scale model, follow-ups, hints (served one at a time) or clarifying answers
 * (served on request). Tests enforce this.
 */

export type ProblemSummary = Pick<Problem, "id" | "title" | "difficulty" | "estimatedMinutes" | "tags" | "concepts">;

export function summary(p: Problem): ProblemSummary {
  return {
    id: p.id,
    title: p.title,
    difficulty: p.difficulty,
    estimatedMinutes: p.estimatedMinutes,
    tags: p.tags,
    concepts: p.concepts,
  };
}

export interface StudentProblemView extends ProblemSummary {
  statement: {
    prompt: string;
    functionalRequirements: string[];
    nonFunctionalRequirements: string[];
    outOfScope: string[];
    clarifyingQuestions: Array<{ index: number; question: string }>;
  };
  hintCount: number;
  /** How many clues exist per step (the text is served one at a time). Empty when the problem has none. */
  clueCounts: Record<string, number>;
}

export function studentView(p: Problem): StudentProblemView {
  return {
    ...summary(p),
    statement: {
      prompt: p.statement.prompt,
      functionalRequirements: p.statement.functionalRequirements,
      nonFunctionalRequirements: p.statement.nonFunctionalRequirements,
      outOfScope: p.statement.outOfScope,
      clarifyingQuestions: p.statement.clarifyingQuestions.map((q, index) => ({ index, question: q.question })),
    },
    hintCount: p.hints.length,
    clueCounts: Object.fromEntries(Object.entries(p.clues ?? {}).map(([k, v]) => [k, v.length])),
  };
}

/** Shown to the student only after they have submitted an evaluation. */
export function reviewView(p: Problem) {
  return {
    summary: p.referenceSolution.summary,
    referenceSolution: p.referenceSolution,
    scale: p.scale,
    commonMistakes: p.commonMistakes,
    rubric: p.rubric.map((r) => ({
      id: r.id,
      category: r.category,
      weight: r.weight,
      description: r.description,
      expectedPoints: r.check.kind === "llm" ? r.check.expectedPoints : undefined,
    })),
  };
}

/** Everything. Requires the interviewer token at the API layer. */
export function interviewerView(p: Problem): Problem {
  return p;
}

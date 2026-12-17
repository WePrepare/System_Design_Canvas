import type { Problem } from "./schema";

/**
 * What the Mock Interview Engine (M06) asks of M08. M06 keeps one shape for "the thing being asked"
 * (its `Item`), so M08 hands a problem over already in that shape and M06's adapter stays thin.
 * Field names are M06's (snake_case) on purpose: this is a contract, not an internal model.
 */
export interface InterviewItem {
  stem: string;
  source: "m08_problem";
  question_id: null;
  concept_id: string;
  /** Null until the scorer has a system-design rubric: M06 then records the turn without scoring it. */
  rubric_round_type: string | null;
  key_points: Array<{ id: string; statement: string; required: boolean }>;
  /** Rung depth (1 to 3) to the question's own follow-up for it. */
  follow_ups: Record<number, string>;
  /** Rung depth to what a good answer at that rung contains. */
  expects: Record<number, string[]>;
  hint_ladder: string[];
  time_budget_s: number;
  label: string;
  reference_answer: string;
  misconceptions: string[];
  problem_id: string;
  level: number;
}

/** A rubric item this heavy is one an answer must not miss. */
const REQUIRED_WEIGHT = 10;

export function interviewItemOf(p: Problem, opts: { rubricRoundType?: string | null } = {}): InterviewItem {
  const follow_ups: Record<number, string> = {};
  const expects: Record<number, string[]> = {};
  // The bank has several follow-ups per tier; each rung of M06's ladder takes the first of its tier.
  for (const f of [...p.followUps].sort((a, b) => a.tier - b.tier)) {
    if (follow_ups[f.tier] === undefined) {
      follow_ups[f.tier] = f.question;
      expects[f.tier] = f.expectedPoints;
    }
  }
  return {
    stem: p.statement.prompt,
    source: "m08_problem",
    question_id: null,
    concept_id: p.concepts[0] ?? p.id,
    rubric_round_type: opts.rubricRoundType ?? null,
    key_points: p.rubric.map((r) => ({ id: r.id, statement: r.description, required: r.weight >= REQUIRED_WEIGHT })),
    follow_ups,
    expects,
    hint_ladder: p.hints,
    time_budget_s: p.estimatedMinutes * 60,
    label: p.title,
    reference_answer: p.referenceSolution.summary,
    misconceptions: [],
    problem_id: p.id,
    level: p.difficulty,
  };
}

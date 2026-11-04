import { z } from "zod";

/* ---------- Problem (mirrors packages/schema/problem.schema.json) ---------- */

/** Beginner scaffolding: progressive clues per step of the exercise. Level-1 problems must provide all of them. */
export const CLUE_KEYS = ["components", "requirements", "estimation", "api", "dataModel", "tradeoffs", "notes"] as const;
export type ClueKey = (typeof CLUE_KEYS)[number];

const DeterministicCheck = z
  .object({
    kind: z.literal("deterministic"),
    op: z.enum(["hasType", "connected", "pathThrough", "replicated", "asyncEdgeTo"]),
    type: z.string().optional(),
    min: z.number().int().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
    through: z.string().optional(),
  })
  .strict();

const LlmCheck = z
  .object({
    kind: z.literal("llm"),
    expectedPoints: z.array(z.string()).min(1),
    partialCredit: z.string().optional(),
  })
  .strict();

export const RubricCategory = z.enum([
  "requirements",
  "estimation",
  "high-level-design",
  "data-api",
  "deep-dive",
  "tradeoffs",
  "reliability-scaling",
]);

export const RubricItemSchema = z
  .object({
    id: z.string(),
    category: RubricCategory,
    weight: z.number().positive(),
    description: z.string(),
    check: z.discriminatedUnion("kind", [DeterministicCheck, LlmCheck]),
  })
  .strict();

const RefComponent = z
  .object({
    id: z.string(),
    type: z.string(),
    label: z.string(),
    purpose: z.string(),
    replicas: z.number().int().min(1).optional(),
  })
  .strict();

const RefEdge = z
  .object({
    from: z.string(),
    to: z.string(),
    label: z.string(),
    protocol: z.string().optional(),
    async: z.boolean().optional(),
  })
  .strict();

export const ProblemSchema = z
  .object({
    schemaVersion: z.literal(1),
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    title: z.string(),
    difficulty: z.number().int().min(1).max(4),
    estimatedMinutes: z.number().int().min(15).max(90),
    tags: z.array(z.string()).min(1),
    concepts: z.array(z.string()).min(2),
    statement: z
      .object({
        prompt: z.string(),
        functionalRequirements: z.array(z.string()).min(2),
        nonFunctionalRequirements: z.array(z.string()).min(2),
        outOfScope: z.array(z.string()),
        clarifyingQuestions: z
          .array(z.object({ question: z.string(), answer: z.string(), reveals: z.string().optional() }).strict())
          .min(3),
      })
      .strict(),
    scale: z
      .object({
        assumptions: z.record(z.string(), z.number()),
        estimates: z
          .array(
            z
              .object({
                name: z.string(),
                formula: z.string(),
                value: z.number(),
                unit: z.string(),
                explanation: z.string(),
              })
              .strict(),
          )
          .min(2),
      })
      .strict(),
    referenceSolution: z
      .object({
        summary: z.string(),
        components: z.array(RefComponent).min(3),
        edges: z.array(RefEdge).min(2),
        apiDesign: z
          .array(
            z
              .object({
                method: z.string(),
                path: z.string(),
                request: z.string().optional(),
                response: z.string().optional(),
                description: z.string(),
              })
              .strict(),
          )
          .min(1),
        dataModel: z
          .array(
            z
              .object({
                entity: z.string(),
                store: z.string(),
                fields: z.array(z.string()).min(1),
                keysAndIndexes: z.string().optional(),
                rationale: z.string().optional(),
              })
              .strict(),
          )
          .min(1),
        keyDecisions: z
          .array(
            z
              .object({
                decision: z.string(),
                chosen: z.string(),
                alternatives: z.array(z.string()).min(1),
                tradeoff: z.string(),
              })
              .strict(),
          )
          .min(2),
        bottlenecks: z.array(z.string()).min(1),
        failureModes: z
          .array(z.object({ failure: z.string(), impact: z.string(), mitigation: z.string() }).strict())
          .min(2),
        scalingPath: z.array(z.string()).min(2),
      })
      .strict(),
    rubric: z.array(RubricItemSchema).min(8),
    followUps: z
      .array(
        z
          .object({
            tier: z.number().int().min(1).max(3),
            question: z.string(),
            expectedPoints: z.array(z.string()).min(1),
          })
          .strict(),
      )
      .min(4),
    hints: z.array(z.string()).min(3),
    clues: z.record(z.enum(CLUE_KEYS), z.array(z.string()).min(2)).optional(),
    commonMistakes: z.array(z.string()).min(2),
    redFlags: z.array(z.string()).min(2),
    sources: z
      .array(z.object({ title: z.string(), url: z.string().optional(), note: z.string() }).strict())
      .min(1),
    reviewStatus: z.enum(["draft", "ai-verified", "human-reviewed"]),
  })
  .strict();

export type Problem = z.infer<typeof ProblemSchema>;
export type RubricItem = z.infer<typeof RubricItemSchema>;
export type DeterministicCheckT = z.infer<typeof DeterministicCheck>;
export type LlmCheckT = z.infer<typeof LlmCheck>;

/* ---------- Design: what a student (or agent) submits ---------- */

/** Free-form canvas elements (not architecture components). Ignored by the structural checks. */
export const ANNOTATION_TYPES = ["text", "note", "frame"] as const;
export const isAnnotation = (type: string) => (ANNOTATION_TYPES as readonly string[]).includes(type);

export const COLOR_KEYS = ["ink", "blue", "teal", "green", "amber", "orange", "red", "plum"] as const;
export const ARROW_MODES = ["end", "start", "both", "none"] as const;
export const LINE_STYLES = ["solid", "dashed", "dotted"] as const;
export const ROUTES = ["straight", "curve", "elbow"] as const;

export const DesignNodeSchema = z.object({
  id: z.string(),
  type: z.string(),
  label: z.string().max(600),
  replicas: z.number().int().min(1).max(999).optional(),
  notes: z.string().max(4000).optional(),
  x: z.number().optional(),
  y: z.number().optional(),
  w: z.number().min(40).max(1600).optional(),
  h: z.number().min(24).max(1600).optional(),
  color: z.enum(COLOR_KEYS).optional(),
});

export const DesignEdgeSchema = z.object({
  id: z.string(),
  from: z.string(),
  to: z.string(),
  label: z.string().max(400).optional(),
  async: z.boolean().optional(),
  arrow: z.enum(ARROW_MODES).optional(),
  line: z.enum(LINE_STYLES).optional(),
  route: z.enum(ROUTES).optional(),
  width: z.number().int().min(1).max(6).optional(),
  color: z.enum(COLOR_KEYS).optional(),
});

export const SECTION_KEYS = ["requirements", "estimation", "api", "dataModel", "tradeoffs", "notes"] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

export const DesignSchema = z.object({
  nodes: z.array(DesignNodeSchema).max(200),
  edges: z.array(DesignEdgeSchema).max(600),
  sections: z
    .object({
      requirements: z.string().max(20000).default(""),
      estimation: z.string().max(20000).default(""),
      api: z.string().max(20000).default(""),
      dataModel: z.string().max(20000).default(""),
      tradeoffs: z.string().max(20000).default(""),
      notes: z.string().max(20000).default(""),
    })
    .default({ requirements: "", estimation: "", api: "", dataModel: "", tradeoffs: "", notes: "" }),
});

export type Design = z.infer<typeof DesignSchema>;
export type DesignNode = z.infer<typeof DesignNodeSchema>;
export type DesignEdge = z.infer<typeof DesignEdgeSchema>;

export const emptyDesign = (): Design => ({
  nodes: [],
  edges: [],
  sections: { requirements: "", estimation: "", api: "", dataModel: "", tradeoffs: "", notes: "" },
});

/* ---------- Evaluation ---------- */

export const EvaluationItemSchema = z.object({
  id: z.string(),
  category: RubricCategory,
  kind: z.enum(["deterministic", "llm"]),
  description: z.string(),
  weight: z.number(),
  earned: z.number(),
  passed: z.boolean().optional(),
  evidence: z.string().optional(),
  missing: z.array(z.string()).default([]),
});

export const EvaluationSchema = z.object({
  total: z.number(),
  max: z.number(),
  rawEarned: z.number(),
  hintPenalty: z.number(),
  deterministic: z.object({ earned: z.number(), max: z.number() }),
  llm: z.object({
    earned: z.number(),
    max: z.number(),
    mode: z.enum(["llm", "heuristic"]),
    note: z.string().optional(),
  }),
  byCategory: z.record(z.string(), z.object({ earned: z.number(), max: z.number() })),
  items: z.array(EvaluationItemSchema),
  summary: z.string(),
  gradedAt: z.string(),
});

export type EvaluationItem = z.infer<typeof EvaluationItemSchema>;
export type Evaluation = z.infer<typeof EvaluationSchema>;

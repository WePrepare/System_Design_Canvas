import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { ProblemSchema, evaluateRules, problemTextOf, referenceAsDesign, resolveType, type Problem } from "../src/index";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "../../problems");
const problems: Problem[] = readdirSync(join(root, "data")).flatMap((lvl) =>
  readdirSync(join(root, "data", lvl)).map((f) => ProblemSchema.parse(JSON.parse(readFileSync(join(root, "data", lvl, f), "utf8")))),
);
const ai = problems.filter((p) => p.tags.includes("ai"));
const AI_RULES = ["llm_no_guardrail", "llm_no_fallback", "llm_no_evaluation", "llm_no_cost_control", "vectors_no_embedder", "retrieval_no_access_control", "agent_action_unchecked"];

/** The reference answer as a thorough student would write it up. */
function answered(p: Problem) {
  const d = referenceAsDesign(p);
  const s = p.referenceSolution;
  d.sections.tradeoffs = s.keyDecisions.map((k) => `${k.decision}: ${k.chosen}. ${k.tradeoff}`).join("\n");
  d.sections.notes = [s.summary, ...s.bottlenecks, ...s.failureModes.map((f) => `${f.failure}: ${f.mitigation}`), ...s.scalingPath].join("\n");
  d.sections.estimation = p.scale.estimates.map((e) => e.explanation).join("\n");
  return d;
}

describe("AI track", () => {
  it("has five AI problems", () => {
    expect(ai.map((p) => p.id).sort()).toEqual(["ai-document-processing", "company-knowledge-chatbot", "llm-gateway-platform", "support-agent-with-actions", "text-to-sql-assistant"]);
  });

  it("raises no AI comment on its own reference answers", () => {
    for (const p of ai) {
      const fired = evaluateRules(answered(p), { phase: "failures", problemText: problemTextOf(p) }).map((f) => f.ruleId);
      expect(fired.filter((r) => AI_RULES.includes(r)), p.id).toEqual([]);
    }
  });

  it("never raises an AI comment on a classic problem's reference answer", () => {
    for (const p of problems.filter((x) => !x.tags.includes("ai"))) {
      const fired = evaluateRules(answered(p), { phase: "failures", problemText: problemTextOf(p) }).map((f) => f.ruleId);
      expect(fired.filter((r) => AI_RULES.includes(r)), p.id).toEqual([]);
    }
  });

  it("reads AI parts from a photo's wording", () => {
    const types = ["llm", "llm_gateway", "embedding_model", "vector_db", "reranker", "guardrails", "api_gateway", "search_index"].map((t) => ({ type: t, label: t, unlockLevel: 1, category: "x" }));
    const read = (s: string) => resolveType(s, s, types)?.type;
    expect(["GPT", "LiteLLM", "Pinecone", "embedding service", "re-ranker", "content moderation"].map(read)).toEqual(["llm", "llm_gateway", "vector_db", "embedding_model", "reranker", "guardrails"]);
  });
});

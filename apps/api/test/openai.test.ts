import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { HeuristicGrader, evaluate, referenceAsDesign } from "@sdc/core";
import { loadBank } from "../src/bank";
import { DEFAULT_OPENAI_MODEL, OpenAiGrader, chooseGrader, chooseProvider, type FetchLike } from "../src/graders";

const here = fileURLToPath(new URL(".", import.meta.url));
const bank = loadBank(resolve(here, "../../../packages/problems"));
const problem = bank.byId.get("rate-limiter")!;
const llmIds = problem.rubric.filter((r) => r.check.kind === "llm").map((r) => r.id);
const KEY = "sk-test-SECRET-1234567890";

const okBody = (scores = 1, extra: Record<string, unknown> = {}) =>
  JSON.stringify({
    choices: [{ finish_reason: "stop", message: { content: JSON.stringify({ grades: llmIds.map((id) => ({ id, score: scores, evidence: "fine", missing: [] })) }) } }],
    usage: { prompt_tokens: 1500, completion_tokens: 420, completion_tokens_details: { reasoning_tokens: 300 } },
    ...extra,
  });

function fakeFetch(responses: Array<{ status?: number; body: string }>) {
  const calls: Array<{ url: string; headers: Record<string, string>; body: any }> = [];
  let i = 0;
  const fn: FetchLike = async (url, init) => {
    calls.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    const r = responses[Math.min(i++, responses.length - 1)];
    const status = r.status ?? 200;
    return { ok: status >= 200 && status < 300, status, text: async () => r.body };
  };
  return { fn, calls };
}

describe("OpenAI grader", () => {
  it("sends a strict JSON-schema Chat Completions request with no sampling parameters", async () => {
    const { fn, calls } = fakeFetch([{ body: okBody() }]);
    const g = new OpenAiGrader({ apiKey: KEY, fetch: fn });
    const ev = await evaluate(problem, referenceAsDesign(problem), { grader: g, label: bank.label });

    expect(ev.total).toBe(100);
    expect(ev.llm.mode).toBe("llm");
    expect(g.name).toBe(`openai:${process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL}`);
    expect(g.usage).toEqual({ input: 1500, output: 420, reasoning: 300 });

    expect(calls).toHaveLength(1);
    const c = calls[0];
    expect(c.url).toBe("https://api.openai.com/v1/chat/completions");
    expect(c.headers.authorization).toBe(`Bearer ${KEY}`);
    expect(c.body.model).toBe(process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL);
    expect(c.body.response_format.type).toBe("json_schema");
    expect(c.body.response_format.json_schema.strict).toBe(true);
    expect(c.body.response_format.json_schema.schema.required).toEqual(["grades"]);
    expect(c.body.max_completion_tokens).toBeGreaterThan(1000);
    expect(c.body.reasoning_effort).toBe("low");
    for (const k of ["temperature", "top_p", "max_tokens", "tools", "tool_choice"]) expect(c.body).not.toHaveProperty(k);
    expect(c.body.messages[0].role).toBe("system");
    expect(c.body.messages[1].content).toContain("<candidate_design>");
  });

  it("retries once without reasoning_effort when the model does not support it", async () => {
    const { fn, calls } = fakeFetch([
      { status: 400, body: JSON.stringify({ error: { message: "Unsupported parameter: 'reasoning_effort' is not supported with this model." } }) },
      { body: okBody(0.5) },
    ]);
    const g = new OpenAiGrader({ apiKey: KEY, model: "some-non-reasoning-model", fetch: fn });
    const ev = await evaluate(problem, referenceAsDesign(problem), { grader: g, label: bank.label });
    expect(ev.llm.mode).toBe("llm");
    expect(calls).toHaveLength(2);
    expect(calls[0].body.reasoning_effort).toBe("low");
    expect(calls[1].body).not.toHaveProperty("reasoning_effort");
    expect(calls[1].body.model).toBe("some-non-reasoning-model");
  });

  it("can be told not to send a reasoning effort at all", async () => {
    const { fn, calls } = fakeFetch([{ body: okBody() }]);
    await new OpenAiGrader({ apiKey: KEY, reasoningEffort: null, fetch: fn }).grade({
      problem, design: referenceAsDesign(problem), designText: "x", criteria: problem.rubric.filter((r) => r.check.kind === "llm"),
    });
    expect(calls[0].body).not.toHaveProperty("reasoning_effort");
  });

  const failures: Array<[string, { status?: number; body: string }]> = [
    ["a 401 from the API", { status: 401, body: JSON.stringify({ error: { message: `Incorrect API key provided: ${KEY}` } }) }],
    ["a rate limit", { status: 429, body: JSON.stringify({ error: { message: "Rate limit reached" } }) }],
    ["a refusal", { body: JSON.stringify({ choices: [{ finish_reason: "stop", message: { content: null, refusal: "I can't help with that." } }] }) }],
    ["running out of tokens", { body: JSON.stringify({ choices: [{ finish_reason: "length", message: { content: "" } }] }) }],
    ["malformed JSON content", { body: JSON.stringify({ choices: [{ finish_reason: "stop", message: { content: "not json at all" } }] }) }],
    ["no choices", { body: JSON.stringify({ choices: [] }) }],
  ];
  for (const [label, resp] of failures) {
    it(`falls back to keyword grading on ${label}, without leaking the key`, async () => {
      const { fn } = fakeFetch([resp]);
      const logged: string[] = [];
      const ev = await evaluate(problem, referenceAsDesign(problem), {
        grader: new OpenAiGrader({ apiKey: KEY, fetch: fn }),
        label: bank.label,
        onGraderError: (e) => logged.push(e.message),
      });
      expect(ev.llm.mode).toBe("heuristic");
      expect(ev.llm.note).toMatch(/unavailable/);
      expect(JSON.stringify(ev)).not.toContain("SECRET"); // nothing student-visible
      expect(logged).toHaveLength(1); // the operator still gets the reason
      expect(logged[0]).not.toContain("SECRET"); // ...but never the key
    });
  }

  it("treats blank environment values (a copied .env.example) as defaults", async () => {
    const saved = { b: process.env.OPENAI_BASE_URL, m: process.env.OPENAI_MODEL, r: process.env.OPENAI_REASONING_EFFORT };
    process.env.OPENAI_BASE_URL = "";
    process.env.OPENAI_MODEL = "";
    process.env.OPENAI_REASONING_EFFORT = "";
    try {
      const { fn, calls } = fakeFetch([{ body: okBody() }]);
      const g = new OpenAiGrader({ apiKey: KEY, fetch: fn });
      await g.grade({ problem, design: referenceAsDesign(problem), designText: "x", criteria: problem.rubric.filter((r) => r.check.kind === "llm") });
      expect(calls[0].url).toBe("https://api.openai.com/v1/chat/completions");
      expect(calls[0].body.model).toBe(DEFAULT_OPENAI_MODEL);
      expect(calls[0].body.reasoning_effort).toBe("low");
    } finally {
      for (const [k, v] of Object.entries({ OPENAI_BASE_URL: saved.b, OPENAI_MODEL: saved.m, OPENAI_REASONING_EFFORT: saved.r })) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
    }
  });

  it("fails clearly when no key is configured", async () => {
    const g = new OpenAiGrader({ apiKey: "", fetch: fakeFetch([{ body: okBody() }]).fn });
    await expect(g.grade({ problem, design: referenceAsDesign(problem), designText: "", criteria: [] })).rejects.toThrow(/OPENAI_API_KEY/);
  });
});

describe("provider selection", () => {
  it("picks the provider from the environment", () => {
    expect(chooseProvider({})).toBeNull();
    expect(chooseProvider({ OPENAI_API_KEY: "k" })).toBe("openai");
    expect(chooseProvider({ ANTHROPIC_API_KEY: "k" })).toBe("anthropic");
    expect(chooseProvider({ ANTHROPIC_API_KEY: "a", OPENAI_API_KEY: "o" })).toBe("anthropic");
    expect(chooseProvider({ ANTHROPIC_API_KEY: "a", OPENAI_API_KEY: "o", GRADER_PROVIDER: "openai" })).toBe("openai");
    expect(chooseProvider({ OPENAI_API_KEY: "o", GRADER_PROVIDER: "anthropic" })).toBe("anthropic");
  });

  it("builds the right grader", () => {
    expect(chooseGrader("auto", {}).mode).toBe("heuristic");
    expect(chooseGrader("auto", {}) instanceof HeuristicGrader).toBe(true);
    expect(chooseGrader("heuristic", { OPENAI_API_KEY: "k" }) instanceof HeuristicGrader).toBe(true);
    const o = chooseGrader("auto", { OPENAI_API_KEY: "k", OPENAI_MODEL: "my-model" });
    expect(o.mode).toBe("llm");
    expect(o.name).toBe("openai:my-model");
    expect(chooseGrader("llm", {}).name).toMatch(/^anthropic:/);
  });
});

describe("a provider with a small allowance", () => {
  const input = { problem, design: referenceAsDesign(problem), designText: "x", criteria: problem.rubric.filter((r) => r.check.kind === "llm") };
  const tooLarge = (limit: number, requested: number) => ({
    status: 413,
    body: JSON.stringify({ error: { message: `Request too large for model \`m\` on tokens per minute (TPM): Limit ${limit}, Requested ${requested}, please reduce your message size and try again.` } }),
  });

  it("asks again for the room that is left, so the design is still graded by the model", async () => {
    // 2,700 tokens of question plus the 8,000 asked for the reply, against 8,000 a minute
    const { fn, calls } = fakeFetch([tooLarge(8000, 10700), { body: okBody(0.5) }]);
    const ev = await evaluate(problem, referenceAsDesign(problem), { grader: new OpenAiGrader({ apiKey: KEY, maxTokens: 8000, fetch: fn }), label: bank.label });
    expect(ev.llm.mode).toBe("llm");
    expect(calls).toHaveLength(2);
    expect(calls[1].body.max_completion_tokens).toBeLessThanOrEqual(8000 - 2700);
    expect(calls[1].body.max_completion_tokens).toBeGreaterThan(4000);
  });

  it("gives up when the question alone does not fit, or the reply names no numbers", async () => {
    const full = fakeFetch([tooLarge(8000, 15900)]);
    await expect(new OpenAiGrader({ apiKey: KEY, maxTokens: 8000, fetch: full.fn }).grade(input)).rejects.toThrow(/413/);
    expect(full.calls).toHaveLength(1);
    const plain = fakeFetch([{ status: 413, body: "too big" }]);
    await expect(new OpenAiGrader({ apiKey: KEY, fetch: plain.fn }).grade(input)).rejects.toThrow(/413/);
    expect(plain.calls).toHaveLength(1);
  });
});

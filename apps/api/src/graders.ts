import Anthropic from "@anthropic-ai/sdk";
import {
  GRADER_SYSTEM_PROMPT,
  HeuristicGrader,
  buildGraderPrompt,
  parseGraderResponse,
  type GraderInput,
  type LlmGrade,
  type LlmGrader,
} from "@sdc/core";

/** The slice of the SDK we use, so tests can inject a fake. */
export interface MessagesClient {
  messages: {
    create(params: Record<string, unknown>): Promise<{
      stop_reason?: string | null;
      content: Array<{ type: string; text?: string }>;
    }>;
  };
}

export const DEFAULT_MODEL = "claude-opus-5-5";

/**
 * Rubric-anchored grading with Claude. Uses the official SDK, no sampling parameters (not accepted on
 * current models) and no forced tool use; the model returns one JSON object that we validate.
 * Any failure (network, refusal, malformed JSON) throws so the caller can fall back to the heuristic grader.
 */
export class AnthropicGrader implements LlmGrader {
  mode = "llm" as const;
  name: string;
  private client: MessagesClient;
  constructor(
    private model: string = process.env.ANTHROPIC_MODEL || DEFAULT_MODEL,
    client?: MessagesClient,
    private effort: string = process.env.GRADER_EFFORT || "medium",
  ) {
    this.client = client ?? (new Anthropic() as unknown as MessagesClient);
    this.name = `anthropic:${model}`;
  }

  async grade(input: GraderInput): Promise<Record<string, LlmGrade>> {
    const res = await this.client.messages.create({
      model: this.model,
      max_tokens: 16000,
      system: GRADER_SYSTEM_PROMPT,
      output_config: { effort: this.effort },
      messages: [{ role: "user", content: buildGraderPrompt(input) }],
    });
    if (res.stop_reason === "refusal") throw new Error("the model declined to grade this submission");
    if (res.stop_reason === "max_tokens") throw new Error("the grader ran out of output tokens");
    const text = res.content
      .filter((b) => b.type === "text")
      .map((b) => b.text ?? "")
      .join("\n");
    return parseGraderResponse(text, input.criteria);
  }
}

/* ------------------------------------------------------------------------------------------------
 * OpenAI provider (Chat Completions + strict JSON schema output).
 * Plain fetch, so there is no extra dependency and tests can inject a fake.
 * ---------------------------------------------------------------------------------------------- */

export type FetchLike = (
  url: string,
  init: { method: string; headers: Record<string, string>; body: string },
) => Promise<{ ok: boolean; status: number; text(): Promise<string> }>;

/** The least room worth asking for: a rubric's grades take a few hundred tokens. */
const MIN_REPLY_TOKENS = 500;

/**
 * One Chat Completions call, shared by the grader, the probe writer and the photo reader. It retries for the two
 * refusals a smaller request cures:
 *  - a model that does not take the reasoning effort asked for (400): sent once more without it;
 *  - a provider whose per-minute allowance is smaller than the question plus the reply we asked room for (413, as on
 *    Groq's free tier, which counts the whole reply cap as spent): sent once more asking for the room it says is left.
 */
export async function postChat(o: { fetchFn: FetchLike; baseUrl: string; apiKey: string; body: Record<string, unknown> }) {
  const body = { ...o.body };
  const send = async () => {
    const res = await o.fetchFn(`${o.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${o.apiKey}` },
      body: JSON.stringify(body),
    });
    return { ok: res.ok, status: res.status, text: await res.text() };
  };
  let r = await send();
  if (!r.ok && r.status === 400 && body.reasoning_effort && /reasoning_effort/i.test(r.text)) {
    delete body.reasoning_effort;
    r = await send();
  }
  const size = r.status === 413 ? /limit\s+(\d+),\s*requested\s+(\d+)/i.exec(r.text) : null;
  const cap = Number(body.max_completion_tokens);
  if (size && cap) {
    const question = Number(size[2]) - cap;
    // a twentieth kept back: the provider's count of the question can shift a little between two calls
    const room = Math.floor((Number(size[1]) - question) * 0.95);
    if (room >= MIN_REPLY_TOKENS && room < cap) {
      body.max_completion_tokens = room;
      r = await send();
    }
  }
  return r;
}

/** Default grader model: the newest "mini" tier. Chosen by running the same grading prompt on gpt-5-mini,
 *  gpt-5.4-mini and gpt-5.4-nano with a real key (all separated a strong from a weak answer; gpt-5.4-mini used the
 *  fewest output tokens and was fastest). Prices were not checked. Re-test with `npm run check-grader -w @sdc/api`. */
export const DEFAULT_OPENAI_MODEL = "gpt-5.4-mini";

const GRADES_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["grades"],
  properties: {
    grades: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["id", "score", "evidence", "missing"],
        properties: {
          id: { type: "string" },
          score: { type: "number" },
          evidence: { type: "string" },
          missing: { type: "array", items: { type: "string" } },
        },
      },
    },
  },
} as const;

export interface OpenAiOptions {
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  fetch?: FetchLike;
  /** minimal | low | medium | high. Null sends nothing. Default low: rubric grading does not need deep reasoning. */
  reasoningEffort?: string | null;
  /** Cap on output plus reasoning tokens per grading call. */
  maxTokens?: number;
}

export class OpenAiGrader implements LlmGrader {
  mode = "llm" as const;
  name: string;
  /** Token usage of the most recent call (for logs and the check script). */
  usage?: { input: number; output: number; reasoning?: number };
  private apiKey: string;
  private model: string;
  private baseUrl: string;
  private fetchFn: FetchLike;
  private effort: string | null;
  private maxTokens: number;

  constructor(o: OpenAiOptions = {}) {
    // Blank environment values (as in a copied .env.example) mean "use the default".
    this.apiKey = o.apiKey || process.env.OPENAI_API_KEY || "";
    this.model = o.model || process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL;
    this.baseUrl = (o.baseUrl || process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    this.fetchFn = o.fetch ?? (fetch as unknown as FetchLike);
    this.effort = o.reasoningEffort === undefined ? process.env.OPENAI_REASONING_EFFORT || "low" : o.reasoningEffort;
    this.maxTokens = o.maxTokens ?? (Number(process.env.OPENAI_MAX_TOKENS) || 8000);
    this.name = `openai:${this.model}`;
  }

  /** Provider messages sometimes echo the key (for example on a 401). Never let it reach logs or results. */
  private redact(s: string): string {
    let out = s.replace(/sk-[A-Za-z0-9_\-*]{6,}/g, "sk-***");
    if (this.apiKey.length > 8) out = out.split(this.apiKey).join("***");
    return out;
  }

  async grade(input: GraderInput): Promise<Record<string, LlmGrade>> {
    if (!this.apiKey) throw new Error("OPENAI_API_KEY is not set");
    const body: Record<string, unknown> = {
      model: this.model,
      messages: [
        { role: "system", content: GRADER_SYSTEM_PROMPT },
        { role: "user", content: buildGraderPrompt(input) },
      ],
      response_format: { type: "json_schema", json_schema: { name: "rubric_grades", strict: true, schema: GRADES_JSON_SCHEMA } },
      max_completion_tokens: this.maxTokens,
    };
    if (this.effort) body.reasoning_effort = this.effort;

    const r = await postChat({ fetchFn: this.fetchFn, baseUrl: this.baseUrl, apiKey: this.apiKey, body });
    if (!r.ok) {
      let msg = r.text.slice(0, 200);
      try {
        msg = (JSON.parse(r.text) as { error?: { message?: string } }).error?.message ?? msg;
      } catch {
        /* not JSON */
      }
      throw new Error(`OpenAI ${r.status}: ${this.redact(msg)}`);
    }

    const data = JSON.parse(r.text) as {
      choices?: Array<{ finish_reason?: string; message?: { content?: string | null; refusal?: string | null } }>;
      usage?: { prompt_tokens?: number; completion_tokens?: number; completion_tokens_details?: { reasoning_tokens?: number } };
    };
    this.usage = {
      input: data.usage?.prompt_tokens ?? 0,
      output: data.usage?.completion_tokens ?? 0,
      reasoning: data.usage?.completion_tokens_details?.reasoning_tokens,
    };
    console.info(
      `[grader] ${this.name} tokens in=${this.usage.input} out=${this.usage.output}${this.usage.reasoning != null ? ` (reasoning ${this.usage.reasoning})` : ""}`,
    );

    const choice = data.choices?.[0];
    if (!choice) throw new Error("OpenAI returned no choices");
    if (choice.message?.refusal) throw new Error("the model declined to grade this submission");
    if (choice.finish_reason === "length") {
      throw new Error("the grader ran out of output tokens (raise OPENAI_MAX_TOKENS or lower OPENAI_REASONING_EFFORT)");
    }
    return parseGraderResponse(choice.message?.content ?? "", input.criteria);
  }
}

/* ---------------------------------------------------------------------------------------------- */

export type GraderChoice = "auto" | "llm" | "heuristic";
export type Provider = "anthropic" | "openai";

export function hasAnthropicCredentials(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env.ANTHROPIC_API_KEY || env.ANTHROPIC_AUTH_TOKEN);
}

/** GRADER_PROVIDER forces one; otherwise whichever key is present (Anthropic first if both). */
export function chooseProvider(env: NodeJS.ProcessEnv = process.env): Provider | null {
  if (env.GRADER_PROVIDER === "openai" || env.GRADER_PROVIDER === "anthropic") return env.GRADER_PROVIDER;
  if (hasAnthropicCredentials(env)) return "anthropic";
  if (env.OPENAI_API_KEY) return "openai";
  return null;
}

export function chooseGrader(choice: GraderChoice = "auto", env: NodeJS.ProcessEnv = process.env): LlmGrader {
  if (choice === "heuristic") return new HeuristicGrader();
  const provider = chooseProvider(env) ?? (choice === "llm" ? "anthropic" : null);
  if (provider === "openai") return new OpenAiGrader({ apiKey: env.OPENAI_API_KEY, model: env.OPENAI_MODEL || undefined });
  if (provider === "anthropic") return new AnthropicGrader();
  return new HeuristicGrader();
}

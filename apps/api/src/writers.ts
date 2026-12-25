import Anthropic from "@anthropic-ai/sdk";
import type { TextWriter } from "@sdc/core";
import { DEFAULT_OPENAI_MODEL, chooseProvider, postChat, type FetchLike, type MessagesClient } from "./graders";

/** Probes are one sentence, so a small fast model is enough. Override with PROBE_MODEL. */
export const DEFAULT_PROBE_MODEL = "claude-haiku-5-5";

export class AnthropicWriter implements TextWriter {
  name: string;
  private client: MessagesClient;
  constructor(private model: string = process.env.PROBE_MODEL || DEFAULT_PROBE_MODEL, client?: MessagesClient) {
    this.client = client ?? (new Anthropic() as unknown as MessagesClient);
    this.name = `anthropic:${model}`;
  }
  async write(system: string, user: string): Promise<string> {
    const res = await this.client.messages.create({ model: this.model, max_tokens: 300, system, messages: [{ role: "user", content: user }] });
    if (res.stop_reason === "refusal") throw new Error("the model declined");
    return res.content.filter((b) => b.type === "text").map((b) => b.text ?? "").join("\n");
  }
}

export class OpenAiWriter implements TextWriter {
  name: string;
  private model: string;
  private apiKey: string;
  private baseUrl: string;
  private fetchFn: FetchLike;
  constructor(o: { apiKey?: string; model?: string; baseUrl?: string; fetch?: FetchLike } = {}) {
    this.apiKey = o.apiKey || process.env.OPENAI_API_KEY || "";
    this.model = o.model || process.env.PROBE_MODEL || process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL;
    this.baseUrl = (o.baseUrl || process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    this.fetchFn = o.fetch ?? (fetch as unknown as FetchLike);
    this.name = `openai:${this.model}`;
  }
  async write(system: string, user: string): Promise<string> {
    if (!this.apiKey) throw new Error("OPENAI_API_KEY is not set");
    const res = await postChat({
      fetchFn: this.fetchFn,
      baseUrl: this.baseUrl,
      apiKey: this.apiKey,
      body: {
        model: this.model,
        messages: [{ role: "system", content: system }, { role: "user", content: user }],
        // the question is one sentence; the rest is room for a model that thinks before it writes
        max_completion_tokens: 1000,
        // "low" is taken by every model with an effort setting; "minimal" is refused by some (gpt-oss on Groq)
        reasoning_effort: process.env.OPENAI_REASONING_EFFORT || "low",
      },
    });
    // never echo the provider's message: it can contain the key
    if (!res.ok) throw new Error(`OpenAI ${res.status}`);
    const data = JSON.parse(res.text) as { choices?: Array<{ message?: { content?: string | null; refusal?: string | null } }> };
    const m = data.choices?.[0]?.message;
    if (!m || m.refusal) throw new Error("the model declined");
    return m.content ?? "";
  }
}

/** PROBE_LLM=off switches it off; otherwise the same provider rules as the grader. No key means no writer, which is fine. */
export function chooseWriter(env: NodeJS.ProcessEnv = process.env): TextWriter | null {
  if (env.PROBE_LLM === "off") return null;
  const provider = chooseProvider(env);
  if (provider === "openai") return new OpenAiWriter({ apiKey: env.OPENAI_API_KEY });
  if (provider === "anthropic") return new AnthropicWriter();
  return null;
}

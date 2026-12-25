import Anthropic from "@anthropic-ai/sdk";
import { VISION_SYSTEM_PROMPT } from "@sdc/core";
import { DEFAULT_MODEL, DEFAULT_OPENAI_MODEL, chooseProvider, postChat, type FetchLike, type MessagesClient } from "./graders";

export type ImageType = "image/png" | "image/jpeg" | "image/webp";

/** Reads a photo into the reader's raw reply (JSON text). The caller parses and distrusts it. */
export interface VisionReader {
  name?: string;
  read(image: { mediaType: ImageType; base64: string }, prompt: string): Promise<string>;
}

/** The type of an image from its first bytes, so a file's claimed type is never trusted. */
export function sniffImage(bytes: Uint8Array): ImageType | null {
  if (bytes.length > 12 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length > 12 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") return "image/webp";
  return null;
}

export class AnthropicVision implements VisionReader {
  name: string;
  private client: MessagesClient;
  constructor(private model: string = process.env.VISION_MODEL || DEFAULT_MODEL, client?: MessagesClient) {
    this.client = client ?? (new Anthropic() as unknown as MessagesClient);
    this.name = `anthropic:${model}`;
  }
  async read(image: { mediaType: ImageType; base64: string }, prompt: string): Promise<string> {
    const res = await this.client.messages.create({
      model: this.model,
      max_tokens: 4000,
      system: VISION_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: image.mediaType, data: image.base64 } },
            { type: "text", text: prompt },
          ],
        },
      ],
    });
    if (res.stop_reason === "refusal") throw new Error("the model declined");
    if (res.stop_reason === "max_tokens") throw new Error("the reply was cut off");
    return res.content.filter((b) => b.type === "text").map((b) => b.text ?? "").join("\n");
  }
}

export class OpenAiVision implements VisionReader {
  name: string;
  private model: string;
  private apiKey: string;
  private baseUrl: string;
  private fetchFn: FetchLike;
  constructor(o: { apiKey?: string; model?: string; baseUrl?: string; fetch?: FetchLike } = {}) {
    this.apiKey = o.apiKey || process.env.OPENAI_API_KEY || "";
    this.model = o.model || process.env.VISION_MODEL || process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL;
    this.baseUrl = (o.baseUrl || process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    this.fetchFn = o.fetch ?? (fetch as unknown as FetchLike);
    this.name = `openai:${this.model}`;
  }
  async read(image: { mediaType: ImageType; base64: string }, prompt: string): Promise<string> {
    if (!this.apiKey) throw new Error("OPENAI_API_KEY is not set");
    const res = await postChat({
      fetchFn: this.fetchFn,
      baseUrl: this.baseUrl,
      apiKey: this.apiKey,
      body: {
        model: this.model,
        messages: [
          { role: "system", content: VISION_SYSTEM_PROMPT },
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: `data:${image.mediaType};base64,${image.base64}`, detail: "high" } },
            ],
          },
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 6000,
      },
    });
    if (!res.ok) throw new Error(`OpenAI ${res.status}`); // never echo the provider's message: it can contain the key
    const m = (JSON.parse(res.text) as { choices?: Array<{ finish_reason?: string; message?: { content?: string | null; refusal?: string | null } }> }).choices?.[0];
    if (!m?.message || m.message.refusal) throw new Error("the model declined");
    if (m.finish_reason === "length") throw new Error("the reply was cut off");
    return m.message.content ?? "";
  }
}

/**
 * VISION=off disables it. Otherwise the same provider rules as the grader; no key means no reader.
 * On an OpenAI-compatible gateway (OPENAI_BASE_URL) the text model is often one that cannot see pictures, so the
 * reader is offered only when VISION_MODEL names one that can: a button that always fails is worse than none.
 */
export function chooseVision(env: NodeJS.ProcessEnv = process.env): VisionReader | null {
  if (env.VISION === "off") return null;
  const provider = chooseProvider(env);
  if (provider === "openai") {
    if (env.OPENAI_BASE_URL && !env.VISION_MODEL) return null;
    return new OpenAiVision({ apiKey: env.OPENAI_API_KEY, model: env.VISION_MODEL || undefined });
  }
  if (provider === "anthropic") return new AnthropicVision();
  return null;
}

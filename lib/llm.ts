// ─────────────────────────────────────────────────────────────────────────────
// lib/gemini.ts
// API client — now powered by Hugging Face Inference Router
// Model: moonshotai/Kimi-K2-Instruct-0905
// Drop-in replacement: same function signatures, same return types.
// ─────────────────────────────────────────────────────────────────────────────

const HF_MODEL = "moonshotai/Kimi-K2-Instruct-0905";
const HF_API_URL = "https://router.huggingface.co/v1/chat/completions";

export interface GeminiResponse {
  reply: string;
  error?: string;
}

/**
 * Sends a prompt to Hugging Face (Kimi K2) and returns the text reply.
 *
 * @param prompt  - Full prompt string built by buildSalesPrompt()
 * @param apiKey  - Hugging Face token (HF_TOKEN from .env.local)
 * @returns       - { reply } on success, { reply: "", error } on failure
 */
export async function callLLM(
  prompt: string,
  apiKey: string
): Promise<GeminiResponse> {
  try {
    const res = await fetch(HF_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: HF_MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 256,   // short, punchy sales replies
        temperature: 0.85, // slightly creative but grounded
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      console.error("[HF] HTTP error:", res.status, errData);
      return {
        reply: "",
        error: `Hugging Face API error ${res.status}: ${JSON.stringify(errData)}`,
      };
    }

    const data = await res.json();

    // OpenAI-compatible response shape from HF router
    const reply: string =
      data?.choices?.[0]?.message?.content?.trim() || "";

    if (!reply) {
      console.warn("[HF] Empty reply. Full response:", JSON.stringify(data));
      return { reply: "", error: "Model returned an empty response." };
    }

    return { reply };
  } catch (err) {
    console.error("[HF] Network/fetch error:", err);
    return {
      reply: "",
      error: "Failed to reach Hugging Face API. Check your internet connection.",
    };
  }
}
export interface RuntimeAdapterStatus {
  llmConfigured: boolean;
  llmMode: "Deterministic Mode" | "LLM + Deterministic Mode";
  databaseConfigured: boolean;
  storageMode: "Stateless API + Browser sessionStorage (Zero-DB Demo)" | "PostgreSQL / Supabase Connected";
}

export function getRuntimeAdapterStatus(): RuntimeAdapterStatus {
  const llmConfigured = Boolean(process.env.LLM_API_KEY && process.env.LLM_API_KEY.trim().length > 0);
  const databaseConfigured = Boolean(
    process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0
  );

  return {
    llmConfigured,
    llmMode: llmConfigured ? "LLM + Deterministic Mode" : "Deterministic Mode",
    databaseConfigured,
    storageMode: databaseConfigured
      ? "PostgreSQL / Supabase Connected"
      : "Stateless API + Browser sessionStorage (Zero-DB Demo)",
  };
}

/**
 * Optional LLM narrative enrichment helper with strict 8-second timeout
 * and guaranteed deterministic fallback. Never computes numeric risk scores or dates.
 */
export async function optionalLlmEnrichSummary(
  promptText: string,
  fallbackSummary: string
): Promise<{ summary: string; mode: "Deterministic Mode" | "LLM + Deterministic Mode" }> {
  const apiKey = process.env.LLM_API_KEY?.trim();
  const baseUrl = process.env.LLM_API_BASE_URL?.trim() || "https://api.openai.com/v1/chat/completions";
  const model = process.env.LLM_MODEL?.trim() || "gpt-4o-mini";

  if (!apiKey) {
    return { summary: fallbackSummary, mode: "Deterministic Mode" };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: 180,
        temperature: 0.1,
        messages: [
          {
            role: "system",
            content:
              "You are Vendra TPRM Intake Assistant. Summarize vendor compliance gaps in under 32 words citing only provided TPRM-XX rule IDs. Never invent scores or dates.",
          },
          { role: "user", content: promptText.slice(0, 1200) },
        ],
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);
    if (!res.ok) {
      return { summary: fallbackSummary, mode: "Deterministic Mode" };
    }
    const json = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = json.choices?.[0]?.message?.content?.trim();
    if (!content) {
      return { summary: fallbackSummary, mode: "Deterministic Mode" };
    }
    return { summary: content, mode: "LLM + Deterministic Mode" };
  } catch {
    clearTimeout(timer);
    return { summary: fallbackSummary, mode: "Deterministic Mode" };
  }
}


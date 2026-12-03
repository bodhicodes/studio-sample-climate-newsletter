type Draft = { title: string; intro: string };

function responseText(value: unknown, provider: string): string {
  const data = value as Record<string, unknown>;
  if (provider === "openai") {
    const output = Array.isArray(data.output) ? data.output : [];
    return output.flatMap((part) => {
      const content = (part as { content?: unknown }).content;
      return Array.isArray(content) ? content : [];
    }).filter((part) => (part as { type?: string }).type === "output_text")
      .map((part) => String((part as { text?: unknown }).text ?? "")).join("\n");
  }
  const content = Array.isArray(data.content) ? data.content : [];
  return content.filter((part) => (part as { type?: string }).type === "text")
    .map((part) => String((part as { text?: unknown }).text ?? "")).join("\n");
}

export async function draftIntro(reports: unknown): Promise<Draft> {
  const provider = process.env.MODEL_PROVIDER;
  const key = process.env.MODEL_API_KEY;
  const model = process.env.MODEL_NAME;
  if (!key || !model || (provider !== "openai" && provider !== "anthropic")) {
    throw new Error("Set MODEL_PROVIDER, MODEL_API_KEY and MODEL_NAME first");
  }
  const prompt = `You edit a global climate newsletter for readers who work on climate and social impact. Use ONLY the source-checked reports below. Do not add or infer a number, date, policy claim, quotation or source. Write one concise issue title and a short, warm opening note that connects the reports. Return ONLY JSON with string fields "title" and "intro".\n\n${JSON.stringify(reports)}`;
  const openai = provider === "openai";
  const response = await fetch(openai ? "https://api.openai.com/v1/responses" : "https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: openai
      ? { "Content-Type": "application/json", Authorization: `Bearer ${key}` }
      : { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify(openai
      ? { model, input: prompt, store: false }
      : { model, max_tokens: 500, messages: [{ role: "user", content: prompt }] }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`Model request failed (${response.status})`);
  const raw = responseText(await response.json(), provider).trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
  let draft: unknown;
  try { draft = JSON.parse(raw); } catch { throw new Error("Model did not return usable JSON"); }
  const value = draft as Partial<Draft>;
  if (typeof value.title !== "string" || !value.title.trim() || value.title.length > 140 ||
      typeof value.intro !== "string" || !value.intro.trim() || value.intro.length > 1200) {
    throw new Error("Model draft is missing its title or introduction");
  }
  return { title: value.title.trim(), intro: value.intro.trim() };
}

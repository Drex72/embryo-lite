// Groq: fast, free-tier OpenAI-compatible chat. Text only (its chat models can't read photos).
const URL = "https://api.groq.com/openai/v1/chat/completions";
export const GROQ_MODELS = [process.env.GROQ_MODEL ?? "openai/gpt-oss-20b", "openai/gpt-oss-120b"];

export const hasGroq = () => !!process.env.GROQ_API_KEY;

export async function groqJSON<T>(system: string, input: string, schema: object): Promise<T> {
  let last: unknown;
  for (const model of GROQ_MODELS) {
    try {
      const r = await fetch(URL, {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages: [{ role: "system", content: system }, { role: "user", content: input }],
          // Best-effort schema (strict mode would need every field required + additionalProperties:false).
          response_format: { type: "json_schema", json_schema: { name: "reply", schema } },
        }),
        signal: AbortSignal.timeout(20_000),
      });
      const data = await r.json().catch(() => null);
      if (!r.ok) throw new Error(`Groq ${r.status}: ${data?.error?.message ?? r.statusText}`);
      return JSON.parse(data.choices[0].message.content) as T;
    } catch (e) { last = e; }
  }
  throw last;
}

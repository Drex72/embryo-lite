import { GoogleGenAI } from "@google/genai";
import { groqJSON, hasGroq } from "./groq";

// Model IDs from Google AI Studio docs (Nov 2026); override in .env.local if they change.
// First model is preferred; the rest are tried only when Google reports overload/rate limits.
export const TEXT_MODELS = [process.env.GEMINI_TEXT_MODEL ?? "gemini-3.8-flash", "gemini-3.5-flash", "gemini-3.1-flash-lite"];
export const TTS_MODELS = [process.env.GEMINI_TTS_MODEL ?? "gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts", "gemini-3.1-flash-tts-preview"];
export const VOICE = process.env.GEMINI_VOICE ?? "Kore";

let client: GoogleGenAI | undefined;
function gemini() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is missing. Add it to .env.local and restart the dev server.");
  return (client ??= new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1beta", timeout: 30_000, retryOptions: { attempts: 1 } } }));
}

const busy = (e: unknown) => /\b(429|503|504)\b|timed? ?out|abort|overloaded|high demand|unavailable|resource.?exhausted/i.test(String((e as Error)?.message ?? e));

// A model that just reported busy is skipped for a while, so students don't wait on it every request.
// shortcut: per-server-process memory; fine for one dev/server box, move to shared cache if scaled out.
const resting = new Map<string, number>();
const REST_MS = 10 * 60_000;

async function withFallback<R>(models: string[], run: (model: string) => Promise<R>): Promise<R> {
  const ready = models.filter((m) => (resting.get(m) ?? 0) < Date.now());
  let last: unknown;
  for (const m of ready.length ? ready : models) {
    try { return await run(m); } catch (e) {
      last = e;
      if (!busy(e)) throw e;
      resting.set(m, Date.now() + REST_MS);
    }
  }
  if (busy(last)) throw new Error("The AI co-teacher is busy right now. Give it a minute and try again; the scenes still work.");
  throw last;
}

export type Image = { data: string; mime_type: string }; // base64, no data: prefix

// Text questions go to Groq first (fast, generous free tier); photos and any Groq failure use Gemini.
export async function askJSON<T>(system: string, input: string, schema: object, image?: Image): Promise<T> {
  if (!image && hasGroq()) {
    try { return await groqJSON<T>(system, input, schema); }
    catch (e) { console.warn("Groq failed, falling back to Gemini:", (e as Error).message); }
  }
  if (!process.env.GEMINI_API_KEY && hasGroq()) throw new Error("Photo questions need GEMINI_API_KEY in .env.local.");
  const it = await withFallback(TEXT_MODELS, (model) => gemini().interactions.create({
    model,
    system_instruction: system,
    input: image ? [{ type: "text", text: input }, { type: "image", ...image }] : input,
    response_format: { type: "text", mime_type: "application/json", schema },
  }));
  return JSON.parse(it.output_text ?? "{}") as T;
}

// shortcut: in-memory cache, resets on server restart; move to storage when packs grow.
const audioCache = new Map<string, Buffer>();

export async function speech(text: string): Promise<Buffer> {
  const hit = audioCache.get(text);
  if (hit) return hit;
  const it = await withFallback(TTS_MODELS, (model) => gemini().interactions.create({
    model,
    input: text,
    response_format: { type: "audio" },
    generation_config: { speech_config: [{ voice: VOICE }] },
  }));
  const data = it.output_audio?.data;
  if (!data) throw new Error("Gemini returned no audio");
  const wav = Buffer.from(data, "base64");
  if (audioCache.size > 300) audioCache.delete(audioCache.keys().next().value!);
  audioCache.set(text, wav);
  return wav;
}

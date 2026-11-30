import { speech } from "@/lib/gemini";
import { elevenSpeech, hasElevenLabs } from "@/lib/elevenlabs";
import { limit, LIMITS } from "@/lib/limit";
import { packs } from "@/packs";

// Only real walkthrough lines go to ElevenLabs, so the paid voice can't be used to read arbitrary text.
const LESSON_LINES = new Set(packs.flatMap((p) => p.steps.map((s) => s.say.trim())));

const headers = (type: string) => ({ "Content-Type": type, "Cache-Control": "private, max-age=86400" });

// kind "lesson" = fixed walkthrough narration (ElevenLabs, cached on disk); anything else = co-teacher replies (Gemini).
export async function POST(req: Request) {
  const limited = limit(req, "speak", LIMITS.speak);
  if (limited) return limited;
  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim().slice(0, 1200) : "";
  if (!text) return Response.json({ error: "text is required" }, { status: 400 });

  if (body?.kind === "lesson" && hasElevenLabs() && LESSON_LINES.has(text)) {
    try { return new Response(new Uint8Array(await elevenSpeech(text)), { headers: headers("audio/mpeg") }); }
    catch (e) { console.warn("ElevenLabs failed, falling back to Gemini:", (e as Error).message); }
  }
  try {
    return new Response(new Uint8Array(await speech(text)), { headers: headers("audio/wav") });
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 502 });
  }
}

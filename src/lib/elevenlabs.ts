import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

// ElevenLabs narration for lesson steps. Lesson text is fixed, so each line is generated once and kept on disk:
// the free tier's monthly credits are spent once per step, not once per play.
const MODEL = process.env.ELEVENLABS_MODEL ?? "eleven_v4_turbo"; // 0.5 credits/char on the API
const VOICE = process.env.ELEVENLABS_VOICE_ID ?? "Xb7hH8MSUJpSbSDYk0k2"; // "Alice: clear, engaging educator"
// Serverless hosts (Vercel) only allow writes under the OS temp dir.
// shortcut: that cache is per-instance and short-lived, so audio is re-bought after cold starts; move to Blob storage if credits run short.
const DIR = path.join(process.env.VERCEL ? tmpdir() : process.cwd(), ".cache", "voice");

export const hasElevenLabs = () => !!process.env.ELEVENLABS_API_KEY;

export async function elevenSpeech(text: string): Promise<Buffer> {
  const file = path.join(DIR, createHash("sha1").update(`${MODEL}|${VOICE}|${text}`).digest("hex") + ".mp3");
  const hit = await readFile(file).catch(() => null);
  if (hit) return hit;

  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY!, "Content-Type": "application/json" },
    body: JSON.stringify({ text, model_id: MODEL }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!r.ok) throw new Error(`ElevenLabs ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const mp3 = Buffer.from(await r.arrayBuffer());
  // Best effort: a failed cache write must not throw away audio we already paid for.
  await mkdir(DIR, { recursive: true }).then(() => writeFile(file, mp3)).catch(() => {});
  return mp3;
}

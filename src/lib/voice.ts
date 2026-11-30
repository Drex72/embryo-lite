// TTS via /api/speak (lesson steps: ElevenLabs; replies: Gemini), cached per sentence. Falls back to the browser's voice.
export type SpeechKind = "lesson" | "reply";
const cache = new Map<string, Promise<string | null>>();
let audio: HTMLAudioElement | null = null;
let token = 0;

export function prefetch(text?: string, kind: SpeechKind = "reply") {
  if (!text) return Promise.resolve(null);
  const key = `${kind}|${text}`;
  let p = cache.get(key);
  if (!p) {
    p = fetch("/api/speak", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, kind }) })
      .then((r) => (r.ok ? r.blob() : null))
      .then((b) => (b ? URL.createObjectURL(b) : null))
      .catch(() => null);
    p.then((url) => url || cache.delete(key)); // don't cache failures
    cache.set(key, p);
  }
  return p;
}

export function stopSpeaking() {
  token++;
  audio?.pause();
  if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
}

export async function speak(text: string, kind: SpeechKind = "reply"): Promise<void> {
  stopSpeaking();
  const mine = token;
  const url = await prefetch(text, kind);
  if (mine !== token) return;
  return new Promise((resolve) => {
    if (url) {
      audio = new Audio(url);
      audio.onended = audio.onerror = audio.onpause = () => resolve();
      audio.play().catch(() => resolve());
    } else if (typeof speechSynthesis !== "undefined") {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-NG";
      u.onend = u.onerror = () => resolve();
      speechSynthesis.speak(u);
    } else resolve();
  });
}

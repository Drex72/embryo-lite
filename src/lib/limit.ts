// Per-IP request limits for the paid AI routes (Gemini, Groq, ElevenLabs).
// shortcut: counts live in this server instance's memory, so each Vercel instance counts separately and
// a cold start resets them; move to Upstash/Vercel KV or a Vercel Firewall rate-limit rule if abuse gets past it.
type Window = { max: number; ms: number };
const hits = new Map<string, number[]>();

const ipOf = (req: Request) =>
  req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";

/** Returns a 429 response when this IP is over any window for `route`, otherwise records the hit and returns null. */
export function limit(req: Request, route: string, windows: Window[]): Response | null {
  const key = `${route}|${ipOf(req)}`, now = Date.now();
  const longest = Math.max(...windows.map((w) => w.ms));
  const times = (hits.get(key) ?? []).filter((t) => now - t < longest);
  for (const w of windows) {
    const recent = times.filter((t) => now - t < w.ms);
    if (recent.length >= w.max) {
      const retry = Math.ceil((recent[0] + w.ms - now) / 1000);
      return Response.json(
        { error: `Too many requests. Please wait ${retry > 90 ? `${Math.ceil(retry / 60)} minutes` : `${retry} seconds`} and try again.` },
        { status: 429, headers: { "Retry-After": String(retry) } },
      );
    }
  }
  times.push(now);
  hits.set(key, times);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < longest)) hits.delete(k); // keep memory bounded
  return null;
}

const MIN = 60_000, DAY = 24 * 60 * MIN;
export const LIMITS = {
  tutor: [{ max: 15, ms: MIN }, { max: 300, ms: DAY }],
  map: [{ max: 8, ms: MIN }, { max: 100, ms: DAY }],
  speak: [{ max: 40, ms: MIN }, { max: 600, ms: DAY }],
} satisfies Record<string, Window[]>;

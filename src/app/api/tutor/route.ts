import { askJSON } from "@/lib/gemini";
import { tutorInput, tutorSchema, tutorSystem } from "@/lib/prompts";
import { packById } from "@/packs";
import { limit, LIMITS } from "@/lib/limit";
import type { Level, ParamChange, Values } from "@/lib/types";

export type TutorReply = { say: string; speech: string; setParams: ParamChange[]; challenge: string };

const LEVELS: Level[] = ["SS1", "SS2", "SS3"];

export async function POST(req: Request) {
  const limited = limit(req, "tutor", LIMITS.tutor);
  if (limited) return limited;
  const body = await req.json().catch(() => null);
  const pack = body && packById(String(body.packId));
  const message = typeof body?.message === "string" ? body.message.trim().slice(0, 2000) : "";
  if (!pack || !message) return Response.json({ error: "packId and message are required" }, { status: 400 });

  const level: Level = LEVELS.includes(body.level) ? body.level : "SS2";
  const mode = body.mode === "teach" ? "teach" : "explore";
  const values: Values = Object.fromEntries(
    Object.keys(pack.params).map((k) => [k, Number(body.values?.[k]) || 0]),
  );
  const history = (Array.isArray(body.history) ? body.history : [])
    .slice(-8)
    .map((m: { role?: unknown; text?: unknown }) => ({ role: String(m.role), text: String(m.text).slice(0, 1500) }));

  try {
    const reply = await askJSON<TutorReply>(tutorSystem(pack, level, mode), tutorInput(values, history, message), tutorSchema(pack));
    return Response.json(reply);
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 502 });
  }
}

import { askJSON, type Image } from "@/lib/gemini";
import { mapperSchema, mapperSystem } from "@/lib/prompts";
import { limit, LIMITS } from "@/lib/limit";
import type { ParamChange } from "@/lib/types";

export type MapReply = { packId: string; setParams: ParamChange[]; reply: string; speech: string };

const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_IMAGE_B64 = 7_000_000; // ~5 MB photo

export async function POST(req: Request) {
  const limited = limit(req, "map", LIMITS.map);
  if (limited) return limited;
  const body = await req.json().catch(() => null);
  const question = typeof body?.question === "string" ? body.question.trim().slice(0, 2000) : "";
  const img = body?.image;
  let image: Image | undefined;
  if (img) {
    if (typeof img.data !== "string" || !IMAGE_TYPES.includes(img.mime_type) || img.data.length > MAX_IMAGE_B64)
      return Response.json({ error: "Photo must be a PNG, JPEG or WebP under 5 MB" }, { status: 400 });
    image = { data: img.data, mime_type: img.mime_type };
  }
  if (!question && !image) return Response.json({ error: "question or photo is required" }, { status: 400 });
  const prompt = image
    ? `The student sent a photo of a maths question. Read it carefully, then map it.${question ? `\nTheir note: ${question}` : ""}`
    : question;
  try {
    return Response.json(await askJSON<MapReply>(mapperSystem(), prompt, mapperSchema(), image));
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 502 });
  }
}

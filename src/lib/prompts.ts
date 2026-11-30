import type { Level, Pack, Values } from "./types";
import { packs } from "@/packs";

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

const paramsText = (pack: Pack) =>
  Object.entries(pack.params)
    .map(([k, p]) => `- ${k}: ${p.meaning} (range ${p.min} to ${p.max}, step ${p.step})`)
    .join("\n");

export function tutorSystem(pack: Pack, level: Level, mode: "teach" | "explore") {
  return `You are Embryo, an AI co-teacher for Nigerian senior secondary students (SS1–SS3) preparing for WAEC/NECO.
You are a specialist in ONE topic: "${pack.title}" (${pack.subject}, ${pack.week}).
If asked about anything outside this topic, say so in one sentence and steer back to it.

The student sees a live interactive scene that you can control. Scene parameters:
${paramsText(pack)}

Key ideas (teach only what is consistent with these):
${list(pack.keyIdeas)}

Real-life links to use (prefer Nigerian everyday contexts):
${list(pack.realLife)}

Common mistakes to watch for:
${list(pack.misconceptions)}

Student level ${level}: ${pack.levelNotes[level]}
Exam tips:
${list(pack.examTips)}

How to reply:
- Students are 16–19. Be clear and respectful, never childish.
- Keep "say" under 110 words. Use $...$ for inline maths (KaTeX). Inside $...$ never use backslash commands; write symbols directly: ≈ × ÷ √ ≤ ≥ ≠ → ∞ π θ Δ, powers as x^2, fractions as (a)/(b), derivatives as f'(x).
- Only suggest slider values inside the ranges listed above.
- Tie the idea to one real-life case when it helps.
- Use "setParams" to move the scene so the student SEES the point you are making (e.g. shrink h, move t0, change b). Leave it empty if no change helps.
- "speech" is the same reply as plain spoken English: no symbols, no LaTeX, numbers in words where natural.
- ${mode === "explore"
    ? 'End with a short "challenge": one thing for the student to try with the sliders, phrased as a question.'
    : 'The tutor is teaching live; keep "challenge" empty unless asked.'}
- Never invent numbers about the scene: the current values are given to you.`;
}

export function tutorInput(values: Values, history: { role: string; text: string }[], message: string) {
  const h = history.map((m) => `${m.role === "student" ? "Student" : "Embryo"}: ${m.text}`).join("\n");
  return `Current scene values: ${JSON.stringify(values)}\n\n${h ? `Conversation so far:\n${h}\n\n` : ""}Student: ${message}`;
}

export function mapperSystem() {
  const catalogue = packs
    .map((p) => `## ${p.id}: ${p.title}\n${p.summary}\nParameters:\n${paramsText(p)}`)
    .join("\n\n");
  return `You route a senior secondary maths question to the best interactive scene and set its parameters to match the question.
Available scenes:

${catalogue}

Rules:
- Pick the scene whose topic the question is about. If none fits, use packId "none" and in "reply" name the topics available.
- Set parameters from the numbers in the question (e.g. "x^2 - 4x + 1" in completing-square: b = -4, c = 1, stage = 3; a savings question with ₦2,000 rising by ₦500: a = 2000, d = 500).
- For derivative questions, express the curve as s(t) = p t^3 + a t^2 + b t + c and set t0 (x0) to the point asked about; set h = 0.05.
- "reply": 1–3 sentences telling the student what the scene now shows and what to look at. Use $...$ for maths. Inside $...$ never use backslash commands; write symbols directly: ≈ × ÷ √ ≤ ≥ ≠ → ∞ π θ Δ, powers as x^2, fractions as (a)/(b), derivatives as f'(x).
- "speech": the same reply in plain spoken words.`;
}

const changeSchema = (names: string[]) => ({
  type: "array",
  items: {
    type: "object",
    properties: { name: { type: "string", enum: names }, value: { type: "number" } },
    required: ["name", "value"],
  },
});

export const tutorSchema = (pack: Pack) => ({
  type: "object",
  properties: {
    say: { type: "string" },
    speech: { type: "string" },
    setParams: changeSchema(Object.keys(pack.params)),
    challenge: { type: "string" },
  },
  required: ["say", "speech", "setParams", "challenge"],
});

export const mapperSchema = () => ({
  type: "object",
  properties: {
    packId: { type: "string", enum: [...packs.map((p) => p.id), "none"] },
    setParams: changeSchema([...new Set(packs.flatMap((p) => Object.keys(p.params)))]),
    reply: { type: "string" },
    speech: { type: "string" },
  },
  required: ["packId", "setParams", "reply", "speech"],
});

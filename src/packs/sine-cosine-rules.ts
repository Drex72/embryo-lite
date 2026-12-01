import type { Pack } from "@/lib/types";

const rad = "pi/180";
const a = `sqrt(b^2 + c^2 - 2*b*c*cos(A*${rad}))`;
const angB = `acos((${a}^2 + c^2 - b^2) / (2*${a}*c)) * 180/pi`;

export const sineCosineRules: Pack = {
  id: "sine-cosine-rules",
  title: "Sine and Cosine Rules: Fencing a Triangular Plot",
  subject: "Mathematics",
  week: "Week 7 · Trigonometry",
  summary: "A farm plot has two fences from the gate with an angle between them. The cosine rule finds the third side; the sine rule then finds the other angles. At 90° the cosine rule turns into Pythagoras.",
  params: {
    b: { label: "b = AC (m)", min: 20, max: 100, step: 1, value: 60, meaning: "length of side AC in metres (one fence from the gate at A)" },
    c: { label: "c = AB (m)", min: 20, max: 100, step: 1, value: 80, meaning: "length of side AB in metres (the other fence from A)" },
    A: { label: "angle A (degrees)", min: 20, max: 140, step: 1, value: 50, meaning: "the angle at A between the two fences, in degrees" },
  },
  blocks: [
    {
      type: "geo", view: [-50, 100, -8, 100],
      points: [
        { id: "A", x: "0", y: "0" },
        { id: "B", x: "c", y: "0" },
        { id: "C", x: `b*cos(A*${rad})`, y: `b*sin(A*${rad})` },
      ],
      shapes: [
        { kind: "poly", pts: ["A", "B", "C"], id: "plot" },
        { kind: "seg", from: "A", to: "B", label: "c", len: true, unit: " m" },
        { kind: "seg", from: "C", to: "A", label: "b", len: true, unit: " m" },
        { kind: "seg", from: "B", to: "C", label: "a", len: true, unit: " m", color: "var(--c-yellow)", id: "a" },
        { kind: "angle", at: "A", from: "B", to: "C", label: "A = ", id: "angA", color: "var(--c-green)" },
        { kind: "angle", at: "B", from: "C", to: "A", label: "B = ", id: "angB", color: "var(--c-pink)" },
        { kind: "angle", at: "C", from: "A", to: "B", label: "C = ", id: "angC", color: "var(--c-orange)" },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "Third side a (m)", expr: a },
        { label: "Angle B (°)", expr: angB },
        { label: "Angle C (°)", expr: `180 - A - ${angB}` },
        { label: "Area ½bc sin A (m²)", expr: `0.5*b*c*sin(A*${rad})` },
        { label: "a ÷ sin A", expr: `${a} / sin(A*${rad})` },
        { label: "b ÷ sin B", expr: `b / sin(${angB}*${rad})` },
      ],
    },
  ],
  steps: [
    {
      say: "A farmer's plot is a triangle. From the gate at A, one fence runs eighty metres and another runs sixty metres, with fifty degrees between them. How long is the third fence, from B to C?",
      latex: "b = 60,\\; c = 80,\\; A = 50^\\circ,\\; a = ?", set: { b: 60, c: 80, A: 50 }, highlight: "angA",
    },
    {
      say: "Two sides and the angle between them: that calls for the cosine rule. a squared equals b squared plus c squared minus two b c cos A. That gives a squared about three thousand eight hundred and twenty-nine, so a is about sixty-one point nine metres.",
      latex: "a^2 = b^2 + c^2 - 2bc\\cos A = 3600 + 6400 - 9600\\cos 50^\\circ \\Rightarrow a \\approx 61.9", highlight: "a",
    },
    {
      say: "Open the angle to ninety degrees. Cos ninety is zero, so the last term vanishes and the cosine rule becomes Pythagoras: sixty, eighty, one hundred.",
      latex: "A = 90^\\circ: \\; a^2 = b^2 + c^2 \\Rightarrow a = 100", highlight: "a",
      beats: [{ set: { A: 90 }, ms: 3500 }],
    },
    {
      say: "Open it further. Past ninety degrees, cos A is negative, so the minus sign adds length. The third side grows longer than Pythagoras would give.",
      latex: "A > 90^\\circ \\Rightarrow \\cos A < 0 \\Rightarrow a^2 > b^2 + c^2", highlight: "a",
      beats: [{ set: { A: 130 }, ms: 3500 }, { set: { A: 50 }, ms: 2500 }],
    },
    {
      say: "Now the other angles. The sine rule says each side divided by the sine of its opposite angle gives the same number. Check the last two readouts: they match. So sine B is sixty sine fifty over sixty-one point nine, and B is about forty-eight degrees.",
      latex: "\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} \\Rightarrow B \\approx 48.0^\\circ,\\; C \\approx 82.0^\\circ", highlight: "angB",
    },
    {
      say: "The area needs no height. Half b c sine A: half of sixty times eighty times sine fifty is about one thousand eight hundred and thirty-eight square metres.",
      latex: "\\text{Area} = \\tfrac{1}{2}bc\\sin A = \\tfrac{1}{2}(60)(80)\\sin 50^\\circ \\approx 1838.5 \\text{ m}^2", highlight: "plot",
    },
    {
      say: "Which rule when? Two sides and the angle between them, or all three sides: use the cosine rule. A side and its opposite angle, plus one more piece: use the sine rule.",
      latex: "\\text{SAS, SSS} \\to \\cos \\text{ rule} \\qquad \\text{a side with its opposite angle} \\to \\sin \\text{ rule}",
    },
  ],
  keyIdeas: [
    "Cosine rule: a² = b² + c² − 2bc cos A. Use for two sides and the included angle, or three sides.",
    "Sine rule: a/sin A = b/sin B = c/sin C. Use when you know a side and its opposite angle.",
    "Area of a triangle = ½ab sin C, using two sides and the angle between them.",
    "The angles of a triangle add up to 180°.",
    "With the sine rule, finding an angle can have two answers (acute or obtuse): check it fits.",
  ],
  realLife: [
    "Surveyors measure land plots without walking across ponds or buildings.",
    "Finding the distance between two towns from a third town's distances and the angle between the roads.",
    "Roofers work out rafter lengths on sloping roofs.",
    "Navigation: the gap between two ships that left port on different headings.",
  ],
  misconceptions: [
    "Using the cosine rule's angle that is not between the two given sides.",
    "Forgetting to take the square root at the end of the cosine rule.",
    "Calculator in radian mode instead of degree mode.",
    "Pairing a side with an angle that is not opposite it in the sine rule.",
  ],
  levelNotes: {
    SS1: "Labelling a triangle (side a opposite angle A); Pythagoras as the 90° case; area with ½ base × height.",
    SS2: "Sine and cosine rules on single triangles; area as ½ab sin C; choosing the right rule.",
    SS3: "Multi-step problems with bearings and heights, the ambiguous case, and WAEC structured questions.",
  },
  examTips: [
    "WAEC: 'In △PQR, |PQ| = 8 cm, |PR| = 5 cm and ∠QPR = 60°. Find |QR|'. QR² = 64 + 25 − 80 cos 60° = 49, so |QR| = 7 cm.",
    "Write the formula first, then substitute; you get a method mark even if the arithmetic slips.",
    "Keep full calculator values between steps and round only the final answer.",
  ],
};

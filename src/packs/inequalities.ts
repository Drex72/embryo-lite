import type { Pack } from "@/lib/types";

const edge = "(B - base) / rate";

export const inequalities: Pack = {
  id: "inequalities",
  title: "Inequalities: How Far Can ₦2,000 Take You?",
  subject: "Mathematics",
  week: "Week 2 · Inequalities",
  summary: "A ride costs a base fare plus a rate per km, and you have a fixed budget. The trips you can afford are an inequality: cost ≤ budget. Solving it finds the edge; the shaded part of the line is every answer at once.",
  params: {
    base: { label: "Base fare (₦)", min: 0, max: 800, step: 50, value: 300, meaning: "fixed starting fare in naira (y-intercept of the cost line)" },
    rate: { label: "Rate (₦ per km)", min: 50, max: 300, step: 10, value: 150, meaning: "naira charged per km (gradient of the cost line)" },
    B: { label: "Budget (₦)", min: 500, max: 4000, step: 100, value: 2000, meaning: "money available in naira (the horizontal budget line)" },
    x0: { label: "trip length (km, drag the white dot)", min: 0, max: 20, step: 0.5, value: 20, meaning: "trip distance in km where the cost is read; the cost line is drawn up to here" },
  },
  blocks: [
    {
      type: "plot", x: [0, 20], y: [0, 4500], xLabel: "distance x (km)", yLabel: "cost (₦)",
      curves: [
        { expr: "base + rate*x", color: "var(--c-sky)", label: "cost = base + rate·x" },
        { expr: "B", color: "var(--c-yellow)", label: "budget" },
      ],
      point: { curve: 0, x: "x0", drag: "x0", label: "km" },
      trace: "x0",
      area: { curve: 0, from: "0", to: `max(0, min(20, ${edge}))` },
      markers: [{ x: edge, y: "B", label: "edge", id: "edge" }],
    },
    {
      type: "readouts",
      items: [
        { label: "Cost of this trip (₦)", expr: "base + rate*x0" },
        { label: "Change left (₦)", expr: "B - (base + rate*x0)" },
        { label: "Furthest you can go (km)", expr: edge },
        { label: "Rate (₦/km)", expr: "rate" },
      ],
    },
  ],
  steps: [
    {
      say: "A ride costs three hundred naira to start, plus one hundred and fifty naira per kilometre. Watch the cost climb as the trip gets longer.",
      latex: "\\text{cost} = 300 + 150x", set: { base: 300, rate: 150, B: 2000, x0: 0 }, highlight: "point",
      beats: [{ set: { x0: 15 }, ms: 5000, ease: "linear" }],
    },
    {
      say: "You have two thousand naira. The yellow line is your budget. Any trip where the blue line stays on or under the yellow line is affordable. That is an inequality.",
      latex: "300 + 150x \\le 2000",
    },
    {
      say: "Solve it like an equation. Take away three hundred from both sides. Then divide both sides by one hundred and fifty. You can go up to eleven point three three kilometres.",
      latex: "150x \\le 1700 \\;\\Rightarrow\\; x \\le 11.33", highlight: "edge",
    },
    {
      say: "The answer is not one number. It is every distance from zero up to the edge, shaded on the line. Drag the dot past the edge and the change left goes negative.",
      latex: "0 \\le x \\le 11.33", highlight: "area",
      beats: [{ set: { x0: 14 }, ms: 3000, ease: "linear" }, { set: { x0: 11 }, ms: 2000 }],
    },
    {
      say: "Get more money and the edge moves. With three thousand naira, you can go eighteen kilometres.",
      latex: "300 + 150x \\le 3000 \\Rightarrow x \\le 18", highlight: "edge",
      beats: [{ set: { B: 3000 }, ms: 3500 }],
    },
    {
      say: "One rule is different from equations. If you multiply or divide both sides by a negative number, flip the sign. Minus two x greater than six becomes x less than minus three.",
      latex: "-2x > 6 \\;\\Rightarrow\\; x < -3 \\quad (\\text{sign flips})", set: { B: 2000 },
    },
    {
      say: "On a number line, less than or equal to uses a filled dot, because the edge itself is allowed. Strictly less than uses an open circle.",
      latex: "x \\le 11.33 \\;(\\bullet) \\qquad x < 11.33 \\;(\\circ)", highlight: "edge",
    },
  ],
  keyIdeas: [
    "An inequality has a range of answers, not one.",
    "Add, subtract, multiply or divide both sides as in equations, but flip the sign when multiplying or dividing by a negative.",
    "≤ and ≥ include the end point (filled dot); < and > do not (open circle).",
    "Double inequalities like −3 < 2x + 1 ≤ 7 are solved on all three parts at once.",
    "Word problems: 'at most' means ≤, 'at least' means ≥.",
  ],
  realLife: [
    "How far a Bolt or keke ride can go on a fixed budget.",
    "How many data bundles you can buy with the credit left on your line.",
    "A lift that carries at most 8 people or 600 kg.",
    "WAEC grading: a score of at least 75 is an A1.",
  ],
  misconceptions: [
    "Forgetting to flip the sign when dividing by a negative number.",
    "Giving one number as the answer instead of a range.",
    "Mixing up open and filled dots on the number line.",
    "Reading 'at most' as > instead of ≤.",
  ],
  levelNotes: {
    SS1: "Linear inequalities in one variable, solved step by step and shown on a number line.",
    SS2: "Double inequalities, word problems with 'at least / at most', and integer solutions.",
    SS3: "Quadratic inequalities, regions on graphs, and introductory linear programming.",
  },
  examTips: [
    "WAEC: 'Solve 3 − 2x < 7 and show it on a number line'. −2x < 4, so x > −2 (sign flips): open circle at −2, arrow to the right.",
    "WAEC: 'Find the integer values of x for which −1 < 2x + 3 ≤ 7'. Subtract 3: −4 < 2x ≤ 4, so −2 < x ≤ 2: x = −1, 0, 1, 2.",
    "Always state whether the end point is included; examiners take marks off for the wrong dot.",
  ],
};

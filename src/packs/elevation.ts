import type { Pack } from "@/lib/types";

const angle = "atan((M - e) / d) * 180/pi";

export const elevation: Pack = {
  id: "elevation",
  title: "Angles of Elevation: How Tall Is the Mast?",
  subject: "Mathematics",
  week: "Week 7 · Elevation and Depression",
  summary: "Stand some distance from a telecom mast and look up at the top. The line of sight, your eye level and the mast make a right-angled triangle, so tan of the angle gives the height. Looking down from the top gives the same angle: depression.",
  params: {
    d: { label: "your distance from the mast (m)", min: 8, max: 40, step: 0.5, value: 30, meaning: "horizontal distance from the observer to the foot of the mast, in metres" },
    M: { label: "mast height (m)", min: 10, max: 30, step: 0.01, value: 26.67, meaning: "height of the mast in metres" },
    e: { label: "eye height (m)", min: 0, max: 2, step: 0.1, value: 1.5, meaning: "height of the observer's eyes above the ground, in metres" },
  },
  blocks: [
    {
      type: "geo", view: [-4, 44, -3, 34],
      points: [
        { id: "GL", x: "-4", y: "0", hidden: true },
        { id: "GR", x: "44", y: "0", hidden: true },
        { id: "G", x: "0", y: "0", hidden: true },
        { id: "E", x: "0", y: "e", label: "you" },
        { id: "F", x: "d", y: "0", hidden: true },
        { id: "F2", x: "d + 1.2", y: "0", hidden: true },
        { id: "T2", x: "d + 1.2", y: "M", hidden: true },
        { id: "T", x: "d", y: "M", label: "top" },
        { id: "H", x: "d", y: "e", hidden: true },
        { id: "TH", x: "d - 9", y: "M", hidden: true },
      ],
      shapes: [
        { kind: "seg", from: "GL", to: "GR", color: "var(--ink-soft)" },
        { kind: "poly", pts: ["F", "F2", "T2", "T"], color: "var(--c-orange)", id: "mast" },
        { kind: "seg", from: "G", to: "E", color: "var(--ink-strong)" },
        { kind: "seg", from: "E", to: "H", dash: true, color: "var(--ink-soft)", label: "adjacent", len: true, unit: " m", id: "adj" },
        { kind: "seg", from: "H", to: "T", color: "var(--c-green)", label: "opposite", len: true, unit: " m", id: "opp" },
        { kind: "seg", from: "E", to: "T", color: "var(--c-yellow)", len: true, unit: " m", id: "sight" },
        { kind: "seg", from: "T", to: "TH", dash: true, color: "var(--ink-soft)" },
        { kind: "angle", at: "E", from: "H", to: "T", label: "θ = ", id: "elev", r: 40 },
        { kind: "angle", at: "T", from: "TH", to: "E", id: "dep", color: "var(--c-pink)", r: 34 },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "Angle of elevation θ (°)", expr: angle },
        { label: "tan θ = opposite ÷ adjacent", expr: "(M - e) / d" },
        { label: "Mast above eye level (m)", expr: "M - e" },
        { label: "Line of sight (m)", expr: "sqrt(d^2 + (M - e)^2)" },
      ],
    },
  ],
  steps: [
    {
      say: "You stand thirty metres from a telecom mast. Your eyes are one point five metres above the ground. You look up at the top. The angle between looking straight ahead and looking at the top is forty degrees. That is the angle of elevation.",
      latex: "\\theta = 40^\\circ,\\; d = 30 \\text{ m}", set: { d: 30, M: 26.67, e: 1.5 }, highlight: "elev",
    },
    {
      say: "Your eye level, the mast and your line of sight form a right-angled triangle. Thirty metres is the side next to the angle, the adjacent. The part of the mast above your eyes is the side opposite the angle.",
      latex: "\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}", highlight: "opp",
    },
    {
      say: "So the opposite side is thirty times tan forty, about twenty-five point one seven metres. Do not forget your eyes are already one point five metres up. The mast is about twenty-six point seven metres tall.",
      latex: "\\text{opp} = 30\\tan 40^\\circ \\approx 25.17 \\Rightarrow \\text{height} \\approx 25.17 + 1.5 = 26.67 \\text{ m}", highlight: "opp",
    },
    {
      say: "Walk closer and you have to look up more steeply. At twelve metres away the angle of elevation is about sixty-four degrees.",
      latex: "d = 12: \\; \\theta = \\tan^{-1}\\tfrac{25.17}{12} \\approx 64.5^\\circ", highlight: "elev",
      beats: [{ set: { d: 12 }, ms: 4500 }],
    },
    {
      say: "Now someone at the top looks down at you. The angle between their horizontal and their line of sight is the angle of depression. The two horizontals are parallel, so it equals the angle of elevation: alternate angles.",
      latex: "\\text{angle of depression} = \\text{angle of elevation (alternate angles)}", highlight: "dep",
      beats: [{ set: { d: 30 }, ms: 3000 }],
    },
    {
      say: "The line of sight is the hypotenuse. It is the adjacent divided by cos theta: thirty over cos forty, about thirty-nine point two metres.",
      latex: "\\text{line of sight} = \\dfrac{30}{\\cos 40^\\circ} \\approx 39.2 \\text{ m}", highlight: "sight",
    },
  ],
  keyIdeas: [
    "Angle of elevation: measured up from the horizontal to the line of sight.",
    "Angle of depression: measured down from the horizontal; it equals the angle of elevation from the other end (alternate angles).",
    "Use SOH CAH TOA in the right-angled triangle formed by the horizontal, the vertical and the line of sight.",
    "Add the observer's eye height when it is given.",
    "Two observations from different distances give two triangles sharing the same height.",
  ],
  realLife: [
    "Estimating the height of a telecom mast, a tree or a building without climbing it.",
    "A lifeguard on a tower judging how far a swimmer is (depression).",
    "Pilots on approach use a fixed angle of descent to the runway.",
    "Surveyors use a theodolite, which measures angles of elevation precisely.",
  ],
  misconceptions: [
    "Measuring the angle from the vertical instead of the horizontal.",
    "Putting the angle of depression inside the triangle at the wrong corner.",
    "Forgetting to add the observer's eye height.",
    "Using sin or cos when the two known sides are opposite and adjacent (use tan).",
  ],
  levelNotes: {
    SS1: "SOH CAH TOA in right-angled triangles; reading angles of elevation from a sketch.",
    SS2: "Heights and distances with elevation and depression, including eye height.",
    SS3: "Two-observation problems, combined with bearings, and three-dimensional WAEC questions.",
  },
  examTips: [
    "WAEC: 'From a point 20 m from the foot of a tower, the angle of elevation of the top is 30°. Find the height'. h = 20 tan 30° ≈ 11.55 m.",
    "Draw the horizontal line first; then the angle sits between it and the line of sight.",
    "For two observations, write h in terms of each distance and solve the pair as simultaneous equations.",
  ],
};

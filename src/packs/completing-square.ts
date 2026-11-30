import type { Pack } from "@/lib/types";

const f = "x^2 + b*x + c";

export const completingSquare: Pack = {
  id: "completing-square",
  title: "Completing the Square",
  subject: "Mathematics",
  week: "Week 3 · Advanced Algebra",
  summary: "Turn x² + bx + c into (x + p)² + q by literally completing a square of tiles, then read the turning point off the graph.",
  params: {
    b: { label: "b (coefficient of x)", min: -10, max: 10, step: 1, value: 6, meaning: "coefficient of x in x² + bx + c" },
    c: { label: "c (constant)", min: -20, max: 20, step: 1, value: 5, meaning: "constant term in x² + bx + c" },
    stage: {
      label: "Build stage", min: 0, max: 3, step: 0.01, value: 0,
      meaning: "tile animation: 0 = x² and bx strip, 1 = strip cut in half, 2 = half moved to bottom, 3 = missing corner (b/2)² filled",
    },
  },
  blocks: [
    { type: "tiles", b: "b", c: "c", stage: "stage" },
    {
      type: "plot", x: [-10, 10], y: [-30, 30], xLabel: "x", yLabel: "y",
      curves: [{ expr: f, color: "var(--c-sky)", label: "y = x² + bx + c" }],
      markers: [{ x: "-b/2", y: "c - (b/2)^2", label: "turning point", id: "vertex" }],
    },
    {
      type: "readouts",
      items: [
        { label: "Missing piece (b/2)²", expr: "(b/2)^2" },
        { label: "p = b/2", expr: "b/2" },
        { label: "q = c − (b/2)²", expr: "c - (b/2)^2" },
        { label: "Discriminant b² − 4c", expr: "b^2 - 4*c" },
      ],
    },
  ],
  steps: [
    {
      say: "Here is x squared plus six x. Think of x squared as a square tile, x by x, and six x as a long strip, x by six.",
      latex: "x^2 + 6x", set: { b: 6, c: 5, stage: 0 }, highlight: "square",
    },
    {
      say: "Cut the strip exactly in half. Each half is three x.",
      latex: "6x = 3x + 3x", set: { stage: 1 }, highlight: "strip",
    },
    {
      say: "Move one half underneath. Now we almost have a bigger square, with side x plus three.",
      latex: "x^2 + 3x + 3x", set: { stage: 2 }, highlight: "strip",
    },
    {
      say: "But one corner is missing. It is three by three, which is nine. Add the nine to finish the square, and take nine away so nothing changes.",
      latex: "x^2 + 6x = (x+3)^2 - 9", set: { stage: 3 }, highlight: "corner",
    },
    {
      say: "Bring back the plus five. So x squared plus six x plus five equals x plus three, all squared, minus four. The lowest point of the graph is at x equals negative three, y equals negative four.",
      latex: "x^2 + 6x + 5 = (x+3)^2 - 4", highlight: "vertex",
    },
    {
      say: "Your turn. Drag b. Whatever b is, the missing corner is always half of b, squared.",
      latex: "x^2 + bx + c = \\left(x + \\tfrac{b}{2}\\right)^2 - \\left(\\tfrac{b}{2}\\right)^2 + c",
    },
    {
      say: "Now watch b change. As b grows, the two strips get wider and the missing corner grows with them; as b shrinks, the corner shrinks. The piece you add is always half of b, squared, and the turning point slides to minus b over two.",
      latex: "x^2 + bx = \\left(x + \\tfrac{b}{2}\\right)^2 - \\left(\\tfrac{b}{2}\\right)^2",
      set: { b: 6, c: 5, stage: 3 }, highlight: "corner",
      beats: [{ set: { b: 10 }, ms: 4000, ease: "linear" }, { set: { b: 2 }, ms: 6000, ease: "linear" }, { set: { b: 6 }, ms: 3000, ease: "linear" }],
    },
  ],
  keyIdeas: [
    "x² + bx is a square of side x plus a strip of area bx; splitting the strip in half and moving one half leaves a gap of (b/2)².",
    "Completing the square: x² + bx + c = (x + b/2)² − (b/2)² + c.",
    "In the form (x + p)² + q, the turning point of y = x² + bx + c is (−p, q); the minimum value is q because a square is never negative.",
    "Solving: (x + p)² = −q gives x = −p ± √(−q); real roots exist only when −q ≥ 0, i.e. discriminant b² − 4c ≥ 0.",
    "When the coefficient of x² is not 1, factor it out first: ax² + bx + c = a[x² + (b/a)x] + c.",
  ],
  realLife: [
    "A farmer in Oyo fencing a square plot plus an extra strip of land: completing the square tells her the side of the biggest square field she can make.",
    "A ball kicked on a football pitch follows a parabola; completing the square gives the highest point and when it happens.",
    "A small business's profit P = −x² + bx − c (x = price): completing the square gives the price that maximises profit.",
  ],
  misconceptions: [
    "Adding (b/2)² but forgetting to subtract it again, which changes the expression.",
    "Squaring b instead of b/2.",
    "Getting the sign of the turning point wrong: (x + 3)² has its turning point at x = −3, not +3.",
    "Forgetting to factor out the coefficient of x² when it is not 1.",
  ],
  levelNotes: {
    SS1: "Focus on the tile picture and positive b. Use words like 'strip' and 'missing corner' before symbols.",
    SS2: "Connect to the graph: turning point, minimum value, and the form (x + p)² + q.",
    SS3: "Use it to solve quadratics, handle a ≠ 1, and show how completing the square produces the quadratic formula.",
  },
  examTips: [
    "WAEC often asks: 'Express x² + 6x + 5 in the form (x + p)² + q' then 'hence find the minimum value and the value of x at which it occurs'.",
    "Always check by expanding your answer back out.",
    "JAMB-style: 'Find the minimum value of x² − 4x + 7.' x² − 4x + 7 = (x − 2)² + 3, so the minimum is 3, at x = 2.",
  ],
};

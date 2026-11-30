import type { Pack } from "@/lib/types";

const meetX = "(c2 - c1) / (m1 - m2)";

export const simultaneous: Pack = {
  id: "simultaneous",
  title: "Simultaneous Equations: Which Ride Is Cheaper?",
  subject: "Mathematics",
  week: "Week 2 · Simultaneous Linear Equations",
  summary: "Two ride options, each a straight line: fare = base fare + rate × distance. Where the lines cross is the break-even distance, which is the solution of the simultaneous equations. Parallel lines never meet: no solution.",
  params: {
    m1: { label: "Ride A rate (₦ per km)", min: 0, max: 500, step: 10, value: 200, meaning: "gradient of line A: naira per km for ride A" },
    c1: { label: "Ride A base fare (₦)", min: 0, max: 3000, step: 100, value: 500, meaning: "y-intercept of line A: ride A's fixed starting fare" },
    m2: { label: "Ride B rate (₦ per km)", min: 0, max: 500, step: 10, value: 100, meaning: "gradient of line B: naira per km for ride B" },
    c2: { label: "Ride B base fare (₦)", min: 0, max: 3000, step: 100, value: 1500, meaning: "y-intercept of line B: ride B's fixed starting fare" },
    x0: { label: "trip length (km, drag the white dot)", min: 0, max: 20, step: 0.5, value: 20, meaning: "trip distance in km where both fares are read off; the lines are drawn up to here" },
  },
  blocks: [
    {
      type: "plot", x: [0, 20], y: [0, 6000], xLabel: "distance x (km)", yLabel: "fare y (₦)",
      curves: [
        { expr: "m1*x + c1", color: "var(--c-sky)", label: "Ride A" },
        { expr: "m2*x + c2", color: "var(--c-orange)", label: "Ride B" },
      ],
      point: { curve: 0, x: "x0", drag: "x0", label: "km" },
      trace: "x0",
      markers: [{ x: meetX, y: `m1 * ${meetX} + c1`, label: "break-even", id: "meet" }],
    },
    {
      type: "readouts",
      items: [
        { label: "Break-even distance x (km)", expr: meetX },
        { label: "Fare there y (₦)", expr: `m1 * ${meetX} + c1` },
        { label: "Ride A fare at this distance (₦)", expr: "m1*x0 + c1" },
        { label: "Ride B fare at this distance (₦)", expr: "m2*x0 + c2" },
      ],
    },
  ],
  steps: [
    {
      say: "Ride A charges five hundred naira to start, then two hundred naira per kilometre. That is a straight line: the base fare is where it starts, the rate is how steep it is.",
      latex: "y = 200x + 500",
      set: { m1: 200, c1: 500, m2: 100, c2: 1500, x0: 0 }, highlight: "curve",
      beats: [{ set: { x0: 20 }, ms: 9000, ease: "linear" }],
    },
    {
      say: "Ride B starts dearer, at fifteen hundred naira, but only charges one hundred naira per kilometre. A flatter line that starts higher.",
      latex: "y = 100x + 1500", highlight: "curve",
    },
    {
      say: "Where the lines cross, both rides cost the same. That point satisfies both equations at once. It is the solution of the simultaneous equations.",
      latex: "(x, y) = (10,\\ 2500)", set: { x0: 0 }, highlight: "meet",
      beats: [{ set: { x0: 10 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "Algebra gives the same answer. Set the fares equal, collect x terms, and solve: x is ten kilometres. Shorter than ten, take ride A. Longer, take ride B.",
      latex: "200x + 500 = 100x + 1500 \\;\\Rightarrow\\; 100x = 1000 \\;\\Rightarrow\\; x = 10", highlight: "meet",
    },
    {
      say: "Now suppose ride B also charges two hundred per kilometre. Same steepness: the lines are parallel and never meet. No solution. Ride A is always cheaper.",
      latex: "m_1 = m_2,\\; c_1 \\ne c_2 \\;\\Rightarrow\\; \\text{no solution}", set: { m2: 200, x0: 0 }, highlight: "curve",
      beats: [{ set: { x0: 20 }, ms: 8000, ease: "linear" }],
    },
    {
      say: "And if both rates and both base fares are equal, it is the same line twice. Every point is on both: infinitely many solutions.",
      latex: "m_1 = m_2,\\; c_1 = c_2 \\;\\Rightarrow\\; \\text{infinitely many solutions}", set: { m2: 200, c2: 500, x0: 0 }, highlight: "curve",
      beats: [{ set: { x0: 20 }, ms: 6000, ease: "linear" }],
    },
  ],
  keyIdeas: [
    "Each linear equation is a straight line; the solution of a pair is the point where the lines intersect.",
    "Solve by substitution, elimination, or graphically; all give the same point.",
    "Equal gradients with different intercepts means parallel lines, so there is no solution.",
    "Identical lines give infinitely many solutions.",
    "In y = mx + c, m is the gradient (rate) and c is the y-intercept (starting value).",
  ],
  realLife: [
    "Comparing two ride-hailing or keke fares: base fare plus a per-km rate. The break-even distance tells you which to book.",
    "Choosing between two data plans: a monthly fee plus a cost per GB.",
    "A market trader's break-even: cost line versus revenue line.",
    "Buying 3 oranges and 2 mangoes for ₦900, and 1 orange and 4 mangoes for ₦800: find each price.",
  ],
  misconceptions: [
    "Thinking the solution is just x; it is a pair (x, y).",
    "Sign errors when eliminating: subtracting one equation from another changes every sign.",
    "Assuming every pair of equations has exactly one solution.",
    "Confusing gradient with intercept when reading y = mx + c.",
  ],
  levelNotes: {
    SS1: "Plot both lines from a table of values and read off where they cross; check by substituting.",
    SS2: "Elimination and substitution; word problems (prices, ages, fares); interpret the intersection.",
    SS3: "Linear–quadratic pairs, three unknowns, and conditions for no or infinitely many solutions.",
  },
  examTips: [
    "WAEC: 'Solve 2x + 3y = 12 and 3x − y = 7': multiply the second by 3, add to eliminate y, get x = 3, y = 2. Always substitute back to check.",
    "In word problems, write what x and y stand for first, then form the two equations from the two facts given.",
    "JAMB-style: 'Solve x + y = 7 and x − y = 1.' Adding gives 2x = 8, so x = 4 and y = 3. In the CBT, substituting each option into both equations is often faster than solving.",
  ],
};

import type { Pack } from "@/lib/types";

const v = "a*x^2 + b*x + c";
const F = "a*x^3/3 + b*x^2/2 + c*x"; // antiderivative of v
const Fat = (t: string) => `(${F.replace(/x/g, `(${t})`)})`;

export const integration: Pack = {
  id: "integration",
  title: "Integration: Distance from a Speed Graph",
  subject: "Further Mathematics",
  week: "Week 8 · Integration",
  summary: "A bus's speed over time. Fill the area under the speed graph with rectangles; as they get thinner their total becomes the exact distance travelled, which is the definite integral.",
  params: {
    a: { label: "a (t² coefficient)", min: -1, max: 1, step: 0.05, value: -0.3, meaning: "coefficient of t² in speed v(t) = at² + bt + c" },
    b: { label: "b (t coefficient)", min: -4, max: 4, step: 0.1, value: 2, meaning: "coefficient of t" },
    c: { label: "c (starting speed)", min: 0, max: 5, step: 0.5, value: 1, meaning: "speed at t = 0" },
    A: { label: "from t = A", min: 0, max: 8, step: 0.5, value: 0, meaning: "lower limit of integration (start time)" },
    B: { label: "to t = B", min: 0, max: 8, step: 0.5, value: 6, meaning: "upper limit of integration (end time)" },
    n: { label: "n (number of rectangles)", min: 1, max: 50, step: 1, value: 1, meaning: "number of midpoint rectangles approximating the area; larger n approaches the exact integral" },
  },
  blocks: [
    {
      type: "plot", x: [0, 8], y: [-2, 6], xLabel: "time t (min)", yLabel: "speed v (km/min)",
      curves: [{ expr: v, color: "var(--c-sky)", label: "v(t)" }],
      area: { curve: 0, from: "A", to: "B", n: "n" },
    },
    {
      type: "readouts",
      items: [
        { label: "Exact distance (integral)", expr: `${Fat("B")} - ${Fat("A")}` },
        { label: "Average speed", expr: `(${Fat("B")} - ${Fat("A")}) / (B - A)` },
        { label: "Rectangles n", expr: "n" },
        { label: "Time taken B − A", expr: "B - A" },
      ],
    },
  ],
  steps: [
    {
      say: "This curve is a bus's speed on a trip from Ikeja to Yaba. Speed tells us how fast, but the question is how far did it go?",
      latex: "v(t) = -0.3t^2 + 2t + 1",
      set: { a: -0.3, b: 2, c: 1, A: 0, B: 0, n: 1 }, highlight: "curve",
      beats: [{ set: { B: 6 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "If speed were constant, distance is just speed times time: one rectangle. Height is speed, width is time, so the area is the distance. One rectangle is a rough guess.",
      latex: "\\text{distance} = \\text{speed} \\times \\text{time} = \\text{area}", set: { n: 1 }, highlight: "rects",
    },
    {
      say: "Split the trip into four short pieces. In each piece the speed hardly changes, so each thin rectangle is a good estimate. Add them up.",
      latex: "\\text{distance} \\approx \\sum v(t_i)\\,\\Delta t", set: { n: 1 }, highlight: "rects",
      beats: [{ set: { n: 4 }, ms: 3000, ease: "linear" }],
    },
    {
      say: "More rectangles, thinner rectangles. The orange total creeps closer to the true shaded area.",
      latex: "n = 4 \\;\\to\\; 12 \\;\\to\\; 50", set: { n: 4 }, highlight: "rects",
      beats: [{ set: { n: 50 }, ms: 8000, ease: "linear" }],
    },
    {
      say: "In the limit, the sum becomes the integral. The integral of speed from A to B is the exact distance travelled: twenty point four kilometres.",
      latex: "\\int_A^B v(t)\\,dt = \\lim_{n \\to \\infty} \\sum v(t_i)\\,\\Delta t", highlight: "area",
    },
    {
      say: "And here is the shortcut. Integrate each term, raise the power by one and divide by the new power, then subtract: F of B minus F of A. Integration undoes differentiation.",
      latex: "F(t) = -0.1t^3 + t^2 + t,\\quad F(6) - F(0) = 20.4", highlight: "area",
    },
  ],
  keyIdeas: [
    "The definite integral ∫ₐᵇ f(x) dx is the area between the curve and the x-axis from a to b (area below the axis counts as negative).",
    "A Riemann sum Σ f(xᵢ)Δx approximates the area with rectangles; as n → ∞ it becomes the integral.",
    "Power rule: ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, for n ≠ −1.",
    "Fundamental theorem: ∫ₐᵇ f(x) dx = F(b) − F(a) where F′ = f. Integration reverses differentiation.",
    "Area under a speed–time graph is distance; area under a rate graph is the total amount.",
  ],
  realLife: [
    "A bus's distance from its speed over the trip: the area under the speed–time graph.",
    "Total water flowing into a tank from a flow rate in litres per minute.",
    "A shop's total sales over a day from its sales rate per hour.",
    "Total electricity used (kWh) from power drawn over time: what the prepaid meter counts.",
  ],
  misconceptions: [
    "Forgetting + C for indefinite integrals (it cancels in definite integrals).",
    "Treating area below the x-axis as positive when the question wants net area, or vice versa.",
    "Integrating xⁿ as nxⁿ⁻¹ (that is differentiating).",
    "Subtracting in the wrong order: it is F(upper) − F(lower).",
  ],
  levelNotes: {
    SS1: "Area of rectangles and trapeziums under straight-line graphs; distance = speed × time.",
    SS2: "Approximate area under curves with strips; area under speed–time graphs gives distance.",
    SS3: "Power-rule integration, definite integrals with limits, area between a curve and the axis, linking to differentiation.",
  },
  examTips: [
    "WAEC Further Maths: 'Evaluate ∫₁³ (3x² − 2x) dx': integrate to x³ − x², then substitute 3 and 1 and subtract (= 18 − 0 = 18).",
    "For area questions, sketch first and find where the curve crosses the x-axis; split the integral there if part is below.",
    "JAMB-style: 'Evaluate ∫₀² (2x + 1) dx.' [x² + x] from 0 to 2 = (4 + 2) − 0 = 6.",
  ],
};

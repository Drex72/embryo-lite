import type { Pack } from "@/lib/types";

const s = "p*x^3 + a*x^2 + b*x + c";
const at = (t: string) => `(${s.replace(/x/g, `(${t})`)})`;

export const derivative: Pack = {
  id: "derivative",
  title: "The Derivative: Speed from a Distance Graph",
  subject: "Further Mathematics",
  week: "Week 7 · Differential Calculus",
  summary: "A car's distance over time. Shrink the gap h and watch the secant (average speed) become the tangent (instant speed). The speedometer is the derivative.",
  params: {
    p: { label: "p (t³ coefficient)", min: -0.5, max: 0.5, step: 0.01, value: -0.1, meaning: "coefficient of t³ in s(t) = pt³ + at² + bt + c" },
    a: { label: "a (t² coefficient)", min: -2, max: 2, step: 0.05, value: 0.9, meaning: "coefficient of t²" },
    b: { label: "b (t coefficient)", min: -3, max: 3, step: 0.1, value: 0.5, meaning: "coefficient of t" },
    c: { label: "c (starting distance)", min: 0, max: 5, step: 0.5, value: 1, meaning: "constant term: distance at t = 0" },
    x0: { label: "t₀ (drag the white dot)", min: 0, max: 8, step: 0.05, value: 2, meaning: "time t0 where speed is measured (the white dot)" },
    h: { label: "h (gap for the secant)", min: 0.05, max: 4, step: 0.05, value: 3, meaning: "gap h between t0 and t0 + h for the secant; small h approaches the derivative" },
  },
  blocks: [
    {
      type: "plot", x: [0, 8], y: [-2, 20], xLabel: "time t (s)", yLabel: "distance s (m)",
      curves: [{ expr: s, color: "var(--c-sky)", label: "s(t)" }],
      point: { curve: 0, x: "x0", drag: "x0", label: "t₀" },
      tangent: { curve: 0, x: "x0" },
      secant: { curve: 0, x: "x0", h: "h" },
    },
    { type: "gauge", label: "Speedometer = s′(t₀)", slopeOf: s, at: "x0", max: 6, unit: "m/s" },
    {
      type: "readouts",
      items: [
        { label: "Distance s(t₀)", expr: at("x0") },
        { label: "Avg speed (secant)", expr: `(${at("x0+h")} - ${at("x0")}) / h` },
        { label: "Instant speed s′(t₀)", slopeOf: s, at: "x0" },
        { label: "Gap h", expr: "h" },
      ],
    },
  ],
  steps: [
    {
      say: "This curve is a car's distance from home over time. The white dot is the car right now, at time t nought.",
      latex: "s(t) = -0.1t^3 + 0.9t^2 + 0.5t + 1",
      set: { p: -0.1, a: 0.9, b: 0.5, c: 1, x0: 2, h: 3 }, highlight: "point",
      beats: [{ set: { x0: 5 }, ms: 5000, ease: "linear" }, { set: { x0: 2 }, ms: 3000, ease: "linear" }],
    },
    {
      say: "Average speed is distance gained divided by time taken. That is the slope of this pink line, the secant, across a gap h.",
      latex: "\\text{average speed} = \\dfrac{s(t_0 + h) - s(t_0)}{h}", highlight: "secant",
    },
    {
      say: "Now shrink the gap. As h gets smaller, the pink secant swings closer and closer to the yellow line.",
      latex: "h = 3 \\;\\to\\; 1 \\;\\to\\; 0.5", set: { h: 3 }, highlight: "secant",
      beats: [{ set: { h: 0.5 }, ms: 5000, ease: "linear" }],
    },
    {
      say: "In the limit, as h goes to zero, the secant becomes the tangent. Its slope is the speed at this exact instant. That is the derivative.",
      latex: "s'(t_0) = \\lim_{h \\to 0} \\dfrac{s(t_0 + h) - s(t_0)}{h}", set: { h: 0.5 }, highlight: "tangent",
      beats: [{ set: { h: 0.05 }, ms: 4000, ease: "linear" }],
    },
    {
      say: "The speedometer reads that slope. Watch it as the car moves on in time.",
      latex: "s'(t) = -0.3t^2 + 1.8t + 0.5", set: { x0: 2 },
      beats: [{ set: { x0: 5 }, ms: 5000, ease: "linear" }],
    },
    {
      say: "Near t equals six point two five, the slope is zero. The car is stopped for an instant, at the top of the curve. After that the slope is negative, so the car is coming back.",
      latex: "s'(t) = 0 \\;\\Rightarrow\\; \\text{stationary point (maximum)}", set: { x0: 5 }, highlight: "tangent",
      beats: [{ set: { x0: 6.25 }, ms: 4000, ease: "linear" }],
    },
  ],
  keyIdeas: [
    "The gradient of a curve at a point is the gradient of the tangent there.",
    "Secant slope [f(x + h) − f(x)]/h is an average rate; as h → 0 it becomes the derivative f′(x) (first principles).",
    "Power rule: d/dx(xⁿ) = nxⁿ⁻¹; differentiate term by term.",
    "f′(x) = 0 at stationary points; f″(x) < 0 means maximum, f″(x) > 0 means minimum.",
    "Equation of the tangent at (x₁, y₁): y − y₁ = f′(x₁)(x − x₁).",
  ],
  realLife: [
    "A car's speedometer shows the derivative of distance with respect to time.",
    "The rate at which petrol prices are rising at a given week is the derivative of price against time.",
    "A Lagos tank being filled: the rate water level rises is a derivative (related rates).",
    "Marginal cost in a business: the extra cost of producing one more unit.",
  ],
  misconceptions: [
    "Confusing the derivative (the slope) with the y-value of the function.",
    "Setting h = 0 directly in the first-principles fraction (gives 0/0). You simplify first, then let h → 0.",
    "Thinking a negative derivative means 'slowing down' (it means distance is decreasing: moving back).",
    "Forgetting that a constant differentiates to zero.",
  ],
  levelNotes: {
    SS1: "Gradient as steepness: rise over run on straight lines, then 'the steepness of the curve at the dot'.",
    SS2: "Tangent as the line that touches the curve; the power rule for polynomials; speed from distance.",
    SS3: "First principles, stationary points and their nature, equation of tangent and normal, rates of change.",
  },
  examTips: [
    "WAEC Further Maths often asks: 'Differentiate y = 3x² − 2x from first principles': expand f(x + h), cancel, divide by h, then let h → 0.",
    "For stationary points, set dy/dx = 0, solve, then use the second derivative to state maximum or minimum.",
    "JAMB-style: 'If y = 4x³ − 2x + 5, find dy/dx at x = 1.' dy/dx = 12x² − 2, so the gradient at x = 1 is 10.",
  ],
};

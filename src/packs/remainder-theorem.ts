import type { Pack } from "@/lib/types";

const f = "x^3 + p*x^2 + q*x + r";

export const remainderTheorem: Pack = {
  id: "remainder-theorem",
  title: "Remainder and Factor Theorems: Just Plug It In",
  subject: "Further Mathematics",
  week: "Week 2 · Polynomials",
  summary: "Dividing f(x) by (x − a) leaves remainder f(a): the height of the curve at x = a. When that height is zero, (x − a) is a factor and a is a root. The roots also tie back to the coefficients.",
  params: {
    p: { label: "p (x² coefficient)", min: -5, max: 5, step: 1, value: -2, meaning: "coefficient of x² in f(x) = x³ + px² + qx + r" },
    q: { label: "q (x coefficient)", min: -10, max: 10, step: 1, value: -5, meaning: "coefficient of x" },
    r: { label: "r (constant)", min: -12, max: 12, step: 1, value: 6, meaning: "constant term" },
    a: { label: "a (divide by x − a; drag the white dot)", min: -4, max: 5, step: 0.5, value: 2, meaning: "the value a in the divisor (x − a); the dot sits at x = a and its height is the remainder" },
  },
  blocks: [
    {
      type: "plot", x: [-4, 5], y: [-25, 25], xLabel: "x", yLabel: "f(x)",
      curves: [{ expr: f, color: "var(--c-sky)", label: "f(x)" }],
      point: { curve: 0, x: "a", drag: "a", label: "a" },
    },
    {
      type: "readouts",
      items: [
        { label: "Remainder f(a)", expr: f.replace(/x/g, "a") },
        { label: "a", expr: "a" },
        { label: "Sum of roots (−p)", expr: "-p" },
        { label: "Product of roots (−r)", expr: "-r" },
      ],
    },
  ],
  steps: [
    {
      say: "Here is f of x equals x cubed minus two x squared minus five x plus six. Suppose we divide it by x minus two. Long division is slow. The remainder theorem says: just work out f of two.",
      latex: "f(x) \\div (x - a) \\;\\Rightarrow\\; \\text{remainder} = f(a)", set: { p: -2, q: -5, r: 6, a: 2 }, highlight: "point",
    },
    {
      say: "f of two is eight minus eight minus ten plus six, which is minus four. On the graph, the remainder is simply the height of the curve at x equals two.",
      latex: "f(2) = 8 - 8 - 10 + 6 = -4", highlight: "point",
    },
    {
      say: "Slide the dot along. Every position is a different divisor, and the height is its remainder. Watch for where the dot crosses the x axis.",
      latex: "\\text{remainder} = \\text{height of the curve at } x = a",
      beats: [{ set: { a: -3.5 }, ms: 3000 }, { set: { a: 4.5 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "At x equals one the height is zero. Zero remainder means x minus one divides in exactly. That is the factor theorem.",
      latex: "f(1) = 1 - 2 - 5 + 6 = 0 \\;\\Rightarrow\\; (x - 1) \\text{ is a factor}", set: { a: 1 }, highlight: "point",
    },
    {
      say: "The curve also crosses at minus two and at three. So the cubic factorises completely, and its roots are one, minus two and three.",
      latex: "f(x) = (x - 1)(x + 2)(x - 3)", highlight: "point",
      beats: [{ set: { a: -2 }, ms: 2500 }, { set: { a: 3 }, ms: 3000 }],
    },
    {
      say: "The roots are tied to the coefficients. They add up to minus p, which is two. They multiply to minus r, which is minus six. Check: one plus minus two plus three is two.",
      latex: "\\alpha + \\beta + \\gamma = -p = 2, \\qquad \\alpha\\beta\\gamma = -r = -6",
    },
    {
      say: "Change the constant and the whole curve shifts up. Now f of one is four, not zero, so x minus one is no longer a factor.",
      latex: "f(x) = x^3 - 2x^2 - 5x + 10 \\;\\Rightarrow\\; f(1) = 4", set: { a: 1 }, highlight: "point",
      beats: [{ set: { r: 10 }, ms: 3000 }],
    },
  ],
  keyIdeas: [
    "Remainder theorem: f(x) ÷ (x − a) leaves remainder f(a).",
    "Factor theorem: (x − a) is a factor exactly when f(a) = 0.",
    "For a divisor (ax − b), the remainder is f(b/a).",
    "For x³ + px² + qx + r with roots α, β, γ: α + β + γ = −p, αβ + βγ + γα = q, αβγ = −r.",
    "Once one factor is found, divide it out to get a quadratic, then factorise or use the formula.",
  ],
  realLife: [
    "Engineers find where a cubic model of a beam's bend crosses zero to locate rest points.",
    "Designers fit cubic curves through points for car bodies and fonts; roots mark where the curve meets the baseline.",
    "Checking whether a quantity splits evenly into packs (remainder zero) is the same idea with numbers.",
  ],
  misconceptions: [
    "Using f(−a) for a divisor (x − a). For (x − 2), substitute +2.",
    "Thinking a non-zero remainder means a mistake: it just means not a factor.",
    "For (2x − 1), substituting 1 instead of 1/2.",
    "Forgetting the sign pattern in sum and product of roots.",
  ],
  levelNotes: {
    SS1: "Substituting a value into a polynomial; seeing a root as where the graph crosses the x-axis.",
    SS2: "Remainder and factor theorems; finding one factor by trial, then factorising the rest.",
    SS3: "Finding unknown coefficients from given remainders, sums and products of roots, forming equations from roots.",
  },
  examTips: [
    "WAEC: 'If (x − 2) is a factor of x³ + kx² − 4x + 4, find k'. f(2) = 8 + 4k − 8 + 4 = 0, so k = −1.",
    "WAEC: 'Find the remainder when 2x³ − 3x² + x − 5 is divided by (2x − 1)'. Use f(1/2) = 1/4 − 3/4 + 1/2 − 5 = −5.",
    "Try the factors of the constant term (±1, ±2, ±3, ±6) first when hunting for a root.",
  ],
};

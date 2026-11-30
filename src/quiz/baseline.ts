// Quick Diagnostic Baseline Test (Isola Emmanuel's Senior WAEC syllabus, section 3).
// Given before any teaching to separate knowledge gaps from careless calculation.
// Answers are fixed here (worked by hand); the app checks typed answers against them, it never asks an AI to mark.

export type Check =
  | { kind: "num"; values: number[]; tol?: number; exact?: boolean } // order-free list of numbers; exact = must be in surd form
  | { kind: "expr"; expr: string } // expression in x, compared at sample points
  | { kind: "ineq"; accept: string[] } // e.g. "x>5"
  | { kind: "factors"; expr: string }; // product of factors, compared up to sign

export type Part = { label: string; answer: string; check: Check; topic: string; hint?: string };
export type Question = { id: string; section: "A" | "B"; prompt: string; parts: Part[]; working: string };

export const SECTIONS = {
  A: { title: "Mathematics", minutes: 60 },
  B: { title: "Further Mathematics", minutes: 75 },
} as const;

export const baseline: Question[] = [
  {
    id: "A1", section: "A",
    prompt: "Simplify $\\dfrac{2^{n+2} - 2^n}{2^n}$, and express $\\log_{10} 200$ in terms of $x$, where $\\log_{10} 2 = x$.",
    parts: [
      { label: "Simplified value", answer: "3", check: { kind: "num", values: [3] }, topic: "m1" },
      { label: "log₁₀ 200 in terms of x", answer: "x + 2", check: { kind: "expr", expr: "x + 2" }, topic: "m3" },
    ],
    working: "$\\dfrac{2^n(2^2 - 1)}{2^n} = 4 - 1 = 3$.  $\\log 200 = \\log 2 + \\log 100 = x + 2$.",
  },
  {
    id: "A2", section: "A",
    prompt: "Rationalise the denominator and simplify $\\dfrac{\\sqrt5 + 1}{\\sqrt5 - 1}$.",
    parts: [{ label: "Simplified surd", answer: "(3 + √5)/2", check: { kind: "num", values: [(3 + Math.sqrt(5)) / 2], exact: true }, topic: "m3", hint: "Type √ as √ or sqrt, e.g. (3+sqrt5)/2" }],
    working: "Multiply top and bottom by $\\sqrt5 + 1$: $\\dfrac{(\\sqrt5+1)^2}{5 - 1} = \\dfrac{6 + 2\\sqrt5}{4} = \\dfrac{3 + \\sqrt5}{2}$.",
  },
  {
    id: "A3", section: "A",
    prompt: "Solve $2x^2 - 5x - 3 = 0$, and state the range of $x$ for which $3x - 4 > 11$.",
    parts: [
      { label: "Both roots", answer: "x = 3 or x = −½", check: { kind: "num", values: [3, -0.5] }, topic: "m3", hint: "Separate with a comma, e.g. 3, -1/2" },
      { label: "Range of x", answer: "x > 5", check: { kind: "ineq", accept: ["x>5", "5<x"] }, topic: "m2" },
    ],
    working: "$(2x + 1)(x - 3) = 0 \\Rightarrow x = 3$ or $x = -\\tfrac12$.  $3x > 15 \\Rightarrow x > 5$.",
  },
  {
    id: "A4", section: "A",
    prompt: "A ship sails on a bearing of $060^\\circ$ for 12 km, then on a bearing of $150^\\circ$ for 16 km. Sketch the path and find its distance from the starting point.",
    parts: [{ label: "Distance from start (km)", answer: "20 km", check: { kind: "num", values: [20], tol: 0.05 }, topic: "m7" }],
    working: "The turn is $150^\\circ - 60^\\circ = 90^\\circ$, so the legs form a right angle: $d = \\sqrt{12^2 + 16^2} = \\sqrt{400} = 20$ km.",
  },
  {
    id: "A5", section: "A",
    prompt: "Given the scores 4, 7, 8, 8, 9, 10, 12, find the mean, the median, and the probability of picking an even number at random.",
    parts: [
      { label: "Mean", answer: "58/7 ≈ 8.29", check: { kind: "num", values: [58 / 7], tol: 0.01 }, topic: "m9" },
      { label: "Median", answer: "8", check: { kind: "num", values: [8] }, topic: "m9" },
      { label: "P(even)", answer: "5/7", check: { kind: "num", values: [5 / 7], tol: 0.005 }, topic: "m9" },
    ],
    working: "Sum $= 58$, so mean $= \\tfrac{58}{7} \\approx 8.29$. The middle (4th) of 7 ordered scores is 8. Even scores: 4, 8, 8, 10, 12, so $P = \\tfrac57$.",
  },
  {
    id: "B1", section: "B",
    prompt: "Solve for $x$: $9^{x+1} = 27^{2x-1}$.",
    parts: [{ label: "x", answer: "5/4", check: { kind: "num", values: [1.25] }, topic: "f1" }],
    working: "$3^{2(x+1)} = 3^{3(2x-1)} \\Rightarrow 2x + 2 = 6x - 3 \\Rightarrow x = \\tfrac54$.",
  },
  {
    id: "B2", section: "B",
    prompt: "Given $f(x) = 2x^3 - 3x^2 - 11x + 6$, use the Factor Theorem to show that $(x - 3)$ is a factor, and find the remaining linear factors.",
    parts: [
      { label: "f(3) =", answer: "0", check: { kind: "num", values: [0] }, topic: "f2" },
      { label: "Remaining linear factors", answer: "(2x − 1)(x + 2)", check: { kind: "factors", expr: "(2x-1)(x+2)" }, topic: "f2", hint: "e.g. (2x-1)(x+2)" },
    ],
    working: "$f(3) = 54 - 27 - 33 + 6 = 0$, so $(x-3)$ is a factor. Dividing: $f(x) = (x - 3)(2x^2 + 3x - 2) = (x - 3)(2x - 1)(x + 2)$.",
  },
  {
    id: "B3", section: "B",
    prompt: "If $\\alpha$ and $\\beta$ are the roots of $3x^2 + 6x - 9 = 0$, find $\\dfrac1\\alpha + \\dfrac1\\beta$ and $\\alpha^2 + \\beta^2$.",
    parts: [
      { label: "1/α + 1/β", answer: "2/3", check: { kind: "num", values: [2 / 3], tol: 0.002 }, topic: "f2" },
      { label: "α² + β²", answer: "10", check: { kind: "num", values: [10] }, topic: "f2" },
    ],
    working: "$\\alpha + \\beta = -2$, $\\alpha\\beta = -3$. $\\dfrac{\\alpha + \\beta}{\\alpha\\beta} = \\tfrac23$; $(\\alpha + \\beta)^2 - 2\\alpha\\beta = 4 + 6 = 10$.",
  },
  {
    id: "B4", section: "B",
    prompt: "The 3rd term of an AP is 11 and the 7th term is 23. Find the first term, the common difference, and the sum of the first 10 terms.",
    parts: [
      { label: "First term a", answer: "5", check: { kind: "num", values: [5] }, topic: "f3" },
      { label: "Common difference d", answer: "3", check: { kind: "num", values: [3] }, topic: "f3" },
      { label: "S₁₀", answer: "185", check: { kind: "num", values: [185] }, topic: "f3" },
    ],
    working: "$a + 2d = 11$, $a + 6d = 23 \\Rightarrow 4d = 12$, $d = 3$, $a = 5$. $S_{10} = \\tfrac{10}{2}(2 \\cdot 5 + 9 \\cdot 3) = 185$.",
  },
  {
    id: "B5", section: "B",
    prompt: "Differentiate $y = 4x^3 - 6x^2 + 5x - 2$ with respect to $x$, and evaluate $\\displaystyle\\int_1^3 (2x + 1)\\,dx$.",
    parts: [
      { label: "dy/dx", answer: "12x² − 12x + 5", check: { kind: "expr", expr: "12x^2 - 12x + 5" }, topic: "f7" },
      { label: "∫₁³ (2x + 1) dx", answer: "10", check: { kind: "num", values: [10] }, topic: "f8" },
    ],
    working: "$\\dfrac{dy}{dx} = 12x^2 - 12x + 5$.  $\\big[x^2 + x\\big]_1^3 = 12 - 2 = 10$.",
  },
];

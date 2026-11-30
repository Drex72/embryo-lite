import type { Pack } from "@/lib/types";

export const apVsGp: Pack = {
  id: "ap-vs-gp",
  title: "AP vs GP: Adding vs Multiplying",
  subject: "Mathematics",
  week: "Week 4 · Sequences (Further Maths Week 3)",
  summary: "Two ways money grows: add the same amount each month (AP) or multiply by the same ratio (GP). Watch the GP start slow, then overtake.",
  params: {
    a: { label: "a (first term, ₦)", min: 1000, max: 20000, step: 500, value: 5000, meaning: "first term a, in naira" },
    d: { label: "d (AP: add each month, ₦)", min: 0, max: 10000, step: 500, value: 5000, meaning: "AP common difference d, naira added each term" },
    r: { label: "r (GP: multiply each month)", min: 1, max: 2, step: 0.05, value: 1.3, meaning: "GP common ratio r, multiply by r each term" },
    n: { label: "n (number of months)", min: 2, max: 15, step: 1, value: 12, meaning: "number of terms n shown" },
    sum: { label: "Show totals Sₙ (0 = terms, 1 = sums)", min: 0, max: 1, step: 1, value: 0, meaning: "0 shows each term Tn, 1 shows running sum Sn" },
  },
  blocks: [
    { type: "sequence", a: "a", d: "d", r: "r", n: "n", sum: "sum" },
    {
      type: "readouts",
      items: [
        { label: "AP nth term a + (n−1)d", expr: "a + (n-1)*d" },
        { label: "GP nth term arⁿ⁻¹", expr: "a * r^(n-1)" },
        { label: "AP sum n/2·(2a + (n−1)d)", expr: "n/2 * (2*a + (n-1)*d)" },
        { label: "GP sum a(rⁿ − 1)/(r − 1)", expr: "r == 1 ? a*n : a*(r^n - 1)/(r - 1)" },
      ],
    },
  ],
  steps: [
    {
      say: "Two ways to grow money. Blue is an A P: every month you add the same fixed amount, like an ajo contribution. Orange is a G P: every month you multiply by the same number, like a business growing thirty percent a month.",
      latex: "\\text{AP: } a,\\; a+d,\\; a+2d,\\dots \\qquad \\text{GP: } a,\\; ar,\\; ar^2,\\dots",
      set: { a: 5000, d: 5000, r: 1.3, n: 2, sum: 0 },
      beats: [{ set: { n: 12 }, ms: 8000, ease: "linear" }],
    },
    {
      say: "At the start, adding five thousand naira beats growing by thirty percent. The A P is ahead.",
      latex: "T_n^{AP} = a + (n-1)d", set: { n: 4 },
    },
    {
      say: "But multiplying compounds. Each month, the G P grows on top of its own growth. Watch as the months go on.",
      latex: "T_n^{GP} = ar^{\\,n-1}", set: { n: 4 },
      beats: [{ set: { n: 12 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "In month ten the G P overtakes, and after that it never looks back. That is the power of a common ratio bigger than one.",
      latex: "5000(1.3)^{9} \\approx 53{,}020 \\;>\\; 5000 + 9(5000) = 50{,}000", highlight: "crossover",
    },
    {
      say: "Now switch to totals, the sum of n terms. This is how much you have altogether.",
      latex: "S_n^{AP} = \\tfrac{n}{2}\\,[2a + (n-1)d] \\qquad S_n^{GP} = \\dfrac{a(r^n - 1)}{r - 1}", set: { sum: 1 },
    },
    {
      say: "Your turn. Drag the ratio down to one point one. Does the G P still win within fifteen months? What ratio is just enough?",
      latex: "r = 1.1 \\;\\Rightarrow\\; ?", set: { r: 1.1, n: 2, sum: 0 },
      beats: [{ set: { n: 15 }, ms: 8000, ease: "linear" }],
    },
  ],
  keyIdeas: [
    "AP: each term = previous + d. nth term a + (n−1)d; sum n/2[2a + (n−1)d]. Graph of terms is a straight line.",
    "GP: each term = previous × r. nth term arⁿ⁻¹; sum a(rⁿ − 1)/(r − 1) for r ≠ 1. Growth is exponential when r > 1.",
    "A GP with r > 1 always overtakes any AP eventually, even if it starts smaller.",
    "If |r| < 1 the GP shrinks and its sum to infinity is a/(1 − r).",
  ],
  realLife: [
    "Ajo/esusu contributions or a fixed monthly salary increase: AP.",
    "Compound interest on savings, inflation, or a business growing by a percentage each month: GP.",
    "Loan apps charging a percentage per week: debt grows as a GP, which is why it explodes so fast.",
    "Depreciation of a car or phone losing 20% of its value each year: GP with r = 0.8.",
  ],
  misconceptions: [
    "Thinking a percentage increase is an AP (it is a GP: ×1.3, not +30%).",
    "Using n instead of n − 1 in the nth term formula.",
    "Mixing up Tn (one term) and Sn (the total).",
    "Assuming the bigger starting amount always wins.",
  ],
  levelNotes: {
    SS1: "Use the money story and the bars; identify d and r from lists of numbers.",
    SS2: "Use the nth term and sum formulas; find which term first exceeds a value.",
    SS3: "Word problems with compound interest and depreciation, sum to infinity, and logarithms to solve arⁿ⁻¹ > k.",
  },
  examTips: [
    "WAEC: 'The 3rd term of a GP is 18 and the 6th is 486; find r and a': divide the two terms to eliminate a.",
    "For 'which term first exceeds…' set up the inequality and use logarithms; round n up.",
    "JAMB-style: 'Find the sum to infinity of 18 + 6 + 2 + …' r = 1/3, so S∞ = 18/(1 − 1/3) = 27.",
  ],
};

import type { Pack } from "@/lib/types";

export const logarithms: Pack = {
  id: "logarithms",
  title: "Logarithms: The Power You Need",
  subject: "Mathematics",
  week: "Week 3 · Logarithms and Exponential Equations",
  summary: "A logarithm answers 'b to what power gives k?'. The log curve is the power curve reflected in y = x, so every log fact is a power fact seen in a mirror. Exponential equations are solved by taking logs.",
  params: {
    b: { label: "b (base)", min: 1.5, max: 10, step: 0.5, value: 2, meaning: "base b of the power curve y = b^x and the log curve y = log_b x" },
    k: { label: "k (the number you want)", min: 0.25, max: 12, step: 0.25, value: 8, meaning: "target value k; the scene shows x = log_b k, the power that gives k" },
  },
  blocks: [
    {
      type: "plot", x: [-3, 12], y: [-3, 12], xLabel: "x", yLabel: "y",
      curves: [
        { expr: "b^x", color: "var(--c-sky)", label: "y = bˣ" },
        { expr: "log(x, b)", color: "var(--c-yellow)", label: "y = log_b x" },
        { expr: "x", color: "var(--ink-tick)", label: "y = x (mirror)" },
      ],
      point: { curve: 0, x: "log(k, b)", label: "power" },
      markers: [{ x: "k", y: "log(k, b)", label: "log_b k", id: "log" }],
    },
    {
      type: "readouts",
      items: [
        { label: "log_b k (the power)", expr: "log(k, b)" },
        { label: "check: b^(that power)", expr: "b^log(k, b)" },
        { label: "lg k ÷ lg b", expr: "log10(k) / log10(b)" },
        { label: "lg k (base 10)", expr: "log10(k)" },
      ],
    },
  ],
  steps: [
    {
      say: "The blue curve is two to the power x. Powers answer the question: two to the power three is what? Eight.",
      latex: "2^3 = 8", set: { b: 2, k: 8 }, highlight: "point",
    },
    {
      say: "A logarithm asks the reverse. Two to what power gives eight? The answer, three, is log base two of eight.",
      latex: "\\log_2 8 = 3 \\iff 2^3 = 8", highlight: "log",
    },
    {
      say: "The yellow log curve is the blue power curve reflected in the line y equals x. Swap x and y on one, and you get the other. Watch them move together as the base changes.",
      latex: "y = \\log_b x \\iff x = b^y",
      beats: [{ set: { b: 3 }, ms: 2500 }, { set: { b: 5 }, ms: 2500 }, { set: { b: 2 }, ms: 2000 }],
    },
    {
      say: "Two facts you will use all the time. Every base to the power zero is one, so log of one is zero. And b to the power one is b, so log b of b is one.",
      latex: "\\log_b 1 = 0, \\qquad \\log_b b = 1", set: { k: 8 }, highlight: "log",
      beats: [{ set: { k: 1 }, ms: 3000 }, { set: { k: 2 }, ms: 2500 }],
    },
    {
      say: "Multiplying numbers means adding powers, so the log of a product is the sum of the logs. Eight is two times four, and three is one plus two.",
      latex: "\\log_b(MN) = \\log_b M + \\log_b N \\qquad \\log_2 8 = \\log_2 2 + \\log_2 4", set: { k: 8 }, highlight: "log",
    },
    {
      say: "Now an exponential equation. Three to the power x equals ten. Take log base ten of both sides: x times log three equals log ten, which is one. So x is one over log three, about two point one.",
      latex: "3^x = 10 \\Rightarrow x\\log 3 = \\log 10 \\Rightarrow x = \\dfrac{1}{\\log 3} \\approx 2.096", set: { b: 3, k: 10 }, highlight: "point",
    },
    {
      say: "That trick is the change of base rule. Any log can be worked out with the log button on your calculator: log of k divided by log of b.",
      latex: "\\log_b k = \\dfrac{\\lg k}{\\lg b}", set: { b: 3, k: 10 }, highlight: "log",
    },
  ],
  keyIdeas: [
    "log_b k = x means bˣ = k. A log is an index.",
    "log_b 1 = 0, log_b b = 1, log_b bˣ = x.",
    "log(MN) = log M + log N; log(M/N) = log M − log N; log(Mⁿ) = n log M.",
    "Change of base: log_b k = log k / log b.",
    "To solve aˣ = c, take logs: x = log c / log a.",
  ],
  realLife: [
    "The Richter scale for earthquakes and decibels for loudness are logarithmic: each step is 10 times bigger.",
    "pH in chemistry is a logarithm of acid concentration.",
    "Working out how many years until savings double at a fixed interest rate needs a logarithm.",
    "Before calculators, WAEC candidates used four-figure log tables to multiply large numbers by adding logs.",
  ],
  misconceptions: [
    "log(M + N) = log M + log N. False: the law is for products, not sums.",
    "log(M)/log(N) = log(M/N). False: dividing logs is change of base, not the quotient law.",
    "Taking logs of a negative number or zero. The log curve never reaches x ≤ 0.",
    "Forgetting that lg means log base 10.",
  ],
  levelNotes: {
    SS1: "A log as 'the power you need'; converting between index form and log form with whole-number answers.",
    SS2: "The three laws of logarithms; simplifying log expressions; using lg on the calculator.",
    SS3: "Exponential equations, change of base, equations like log₂x + log₂(x − 2) = 3, and log graphs.",
  },
  examTips: [
    "WAEC: 'Simplify log₁₀ 8 + log₁₀ 5 − log₁₀ 4'. Combine: log₁₀(8 × 5 ÷ 4) = log₁₀ 10 = 1.",
    "WAEC: 'Solve 3^(x−1) = 27'. 27 = 3³, so x − 1 = 3 and x = 4. No logs needed when the bases match.",
    "If the bases cannot match, take lg of both sides and give the answer to the number of decimal places asked.",
  ],
};

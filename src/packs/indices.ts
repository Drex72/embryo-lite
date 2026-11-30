import type { Pack } from "@/lib/types";

export const indices: Pack = {
  id: "indices",
  title: "Indices: How a WhatsApp Rumour Doubles",
  subject: "Mathematics",
  week: "Week 1 · Indices",
  summary: "A rumour doubles every hour: y = 2ˣ. Multiplying values means adding the hours, so the laws of indices fall out of the graph. Zero, negative and fractional powers are just points on the same curve.",
  params: {
    a: { label: "a (growth factor each hour)", min: 1.2, max: 3, step: 0.1, value: 2, meaning: "base a in y = a^x: how many times bigger it gets each hour" },
    m: { label: "m (first power)", min: 0, max: 4, step: 1, value: 2, meaning: "first index m, marked on the curve" },
    n: { label: "n (second power)", min: 0, max: 4, step: 1, value: 3, meaning: "second index n, marked on the curve" },
    x0: { label: "x (hours, drag the white dot)", min: -3, max: 8, step: 0.5, value: 7, meaning: "the index x where the white dot sits; the curve is drawn up to here" },
  },
  blocks: [
    {
      type: "plot", x: [-3, 8], y: [-5, 140], xLabel: "hours x", yLabel: "people who have it y",
      curves: [{ expr: "a^x", color: "var(--c-sky)", label: "y = aˣ" }],
      point: { curve: 0, x: "x0", drag: "x0", label: "x" },
      trace: "x0",
      markers: [
        { x: "m", y: "a^m", label: "aᵐ", id: "am" },
        { x: "n", y: "a^n", label: "aⁿ", id: "an" },
        { x: "m+n", y: "a^(m+n)", label: "aᵐ⁺ⁿ", id: "amn" },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "aˣ at the dot", expr: "a^x0" },
        { label: "aᵐ × aⁿ", expr: "a^m * a^n" },
        { label: "a^(m+n)", expr: "a^(m+n)" },
        { label: "aⁿ ÷ aᵐ", expr: "a^n / a^m" },
      ],
    },
  ],
  steps: [
    {
      say: "A rumour starts with one person. Every hour, everyone who has it forwards it on, so the number doubles. After x hours, two to the power x people have it.",
      latex: "y = 2^x", set: { a: 2, m: 2, n: 3, x0: 0 }, highlight: "point",
      beats: [{ set: { x0: 7 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "After two hours, four people. After three hours, eight. The index is just the number of hours.",
      latex: "2^2 = 4, \\qquad 2^3 = 8", set: { x0: 3 }, highlight: "an",
    },
    {
      say: "Now multiply them. Four times eight is thirty-two, and thirty-two is two to the power five. Two hours plus three hours. When you multiply powers of the same base, you add the indices.",
      latex: "a^m \\times a^n = a^{m+n} \\qquad 2^2 \\times 2^3 = 2^5 = 32", set: { x0: 5 }, highlight: "amn",
    },
    {
      say: "Division runs it backwards. Sixteen divided by four is four: four hours take away two hours leaves two. Divide, and you subtract the indices.",
      latex: "\\dfrac{a^n}{a^m} = a^{n-m} \\qquad \\dfrac{2^4}{2^2} = 2^2 = 4", set: { m: 2, n: 4, x0: 2 }, highlight: "an",
    },
    {
      say: "What about zero hours? Only the first person has it. Change the growth factor and watch: every curve passes through one at x equals zero. Anything to the power zero is one.",
      latex: "a^0 = 1", set: { x0: 0 }, highlight: "point",
      beats: [{ set: { a: 3 }, ms: 2500 }, { set: { a: 1.5 }, ms: 2500 }, { set: { a: 2 }, ms: 1500 }],
    },
    {
      say: "Go back in time. One hour before the start, half a person's worth. Two hours before, a quarter. A negative index means one over the power.",
      latex: "a^{-n} = \\dfrac{1}{a^n} \\qquad 2^{-2} = \\dfrac{1}{4}", set: { x0: 0 }, highlight: "point",
      beats: [{ set: { x0: -2 }, ms: 3500, ease: "linear" }],
    },
    {
      say: "Half an hour in, the curve sits at one point four one, which is the square root of two. A fractional index is a root: a to the half is root a.",
      latex: "a^{\\frac{1}{2}} = \\sqrt{a} \\qquad 2^{\\frac{1}{2}} \\approx 1.41", set: { x0: 0.5 }, highlight: "point",
    },
  ],
  keyIdeas: [
    "aᵐ × aⁿ = aᵐ⁺ⁿ and aᵐ ÷ aⁿ = aᵐ⁻ⁿ (same base only).",
    "(aᵐ)ⁿ = aᵐⁿ: a power of a power multiplies the indices.",
    "a⁰ = 1 for any a ≠ 0; a⁻ⁿ = 1/aⁿ.",
    "a^(1/n) = ⁿ√a and a^(m/n) = (ⁿ√a)ᵐ.",
    "To solve equations like 2ˣ = 32, write both sides with the same base and equate the indices.",
  ],
  realLife: [
    "A forwarded WhatsApp message or rumour that doubles each hour.",
    "Bacteria in left-out food doubling every 20 minutes.",
    "Data sizes: 1 GB is 2¹⁰ MB, so phone storage grows in powers of 2.",
    "Population growth projections for Lagos use repeated multiplication.",
  ],
  misconceptions: [
    "Multiplying the indices when multiplying powers: 2² × 2³ is 2⁵, not 2⁶.",
    "Thinking a⁰ = 0. It is 1: a number divided by itself.",
    "Thinking a negative index gives a negative number: 2⁻² is 1/4, still positive.",
    "Adding indices of different bases: 2³ × 3² is not 6⁵.",
  ],
  levelNotes: {
    SS1: "Index as repeated multiplication; the multiply and divide laws; zero index.",
    SS2: "Negative and fractional indices; simplifying expressions; solving 2ˣ = 32 style equations.",
    SS3: "Mixed index laws in one expression, equations reducible to quadratics (e.g. 4ˣ − 3·2ˣ + 2 = 0), links to logarithms.",
  },
  examTips: [
    "WAEC: 'Simplify 27^(2/3) × 9^(−1/2)'. Write everything as powers of 3: 3² × 3⁻¹ = 3.",
    "WAEC: 'Solve 2^(2x+1) = 32'. 32 = 2⁵, so 2x + 1 = 5 and x = 2.",
    "For 4ˣ − 3·2ˣ + 2 = 0, let y = 2ˣ: y² − 3y + 2 = 0 gives y = 1 or 2, so x = 0 or 1.",
  ],
};

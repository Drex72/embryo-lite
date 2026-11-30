import type { Pack } from "@/lib/types";

export const variation: Pack = {
  id: "variation",
  title: "Variation: More Workers, Fewer Days",
  subject: "Mathematics",
  week: "Week 3 · Advanced Algebra",
  summary: "One curve, y = kxⁿ, covers every kind of variation. Change n to switch between direct, inverse, square and inverse-square variation, and watch what happens to y when x doubles.",
  params: {
    k: { label: "k (constant of variation)", min: 0.5, max: 30, step: 0.5, value: 5, meaning: "constant of variation k in y = kxⁿ" },
    n: { label: "n (power: 1 direct, −1 inverse)", min: -2, max: 2, step: 0.5, value: 1, meaning: "power n: 1 = direct, 2 = varies as the square, 0.5 = as the square root, −1 = inverse, −2 = inverse square" },
    x0: { label: "x (drag the white dot)", min: 0.5, max: 10, step: 0.5, value: 2, meaning: "the x-value of the white dot where y is read" },
  },
  blocks: [
    {
      type: "plot", x: [0, 10], y: [0, 50], xLabel: "x", yLabel: "y",
      curves: [{ expr: "k * x^n", color: "var(--c-sky)", label: "y = kxⁿ" }],
      point: { curve: 0, x: "x0", drag: "x0", label: "x" },
      markers: [{ x: "2*x0", y: "k * (2*x0)^n", label: "double x", id: "double" }],
    },
    {
      type: "readouts",
      items: [
        { label: "y at the dot", expr: "k * x0^n" },
        { label: "y when x doubles", expr: "k * (2*x0)^n" },
        { label: "Multiplier when x doubles (2ⁿ)", expr: "2^n" },
        { label: "Constant k", expr: "k" },
      ],
    },
  ],
  steps: [
    {
      say: "Direct variation. Fuel costs the same per litre, so cost is k times litres. A straight line through the origin. Watch the green dot: double x and y doubles too.",
      latex: "y \\propto x \\;\\Rightarrow\\; y = kx = 5x",
      set: { k: 5, n: 1, x0: 2 }, highlight: "double",
      beats: [{ set: { x0: 4 }, ms: 3000, ease: "linear" }, { set: { x0: 8 }, ms: 4000, ease: "linear" }],
    },
    {
      say: "Inverse variation. Twenty-four worker-days to build a fence. Four workers take six days; double the workers to eight and it takes three days. Double x, halve y.",
      latex: "y \\propto \\dfrac{1}{x} \\;\\Rightarrow\\; y = \\dfrac{24}{x},\\quad x = 4 \\Rightarrow y = 6",
      set: { k: 24, n: -1, x0: 4 }, highlight: "double",
      beats: [{ set: { x0: 8 }, ms: 4000, ease: "linear" }, { set: { x0: 2 }, ms: 5000, ease: "linear" }],
    },
    {
      say: "The inverse curve never touches either axis. More workers always help, but each extra worker helps a little less.",
      latex: "xy = k = 24", set: { x0: 1 }, highlight: "curve",
      beats: [{ set: { x0: 10 }, ms: 7000, ease: "linear" }],
    },
    {
      say: "Square variation. The area of a square plot varies as the square of its side. Double the side and the area is four times bigger, not twice.",
      latex: "y \\propto x^2 \\;\\Rightarrow\\; y = 0.5x^2,\\; 2^2 = 4", set: { k: 0.5, n: 2, x0: 3 }, highlight: "double",
      beats: [{ set: { x0: 6 }, ms: 4000, ease: "linear" }],
    },
    {
      say: "Inverse square. Light from a bulb gets weaker with the square of the distance. Double the distance and you get only one quarter of the light.",
      latex: "y \\propto \\dfrac{1}{x^2} \\;\\Rightarrow\\; y = \\dfrac{24}{x^2},\\; 2^{-2} = \\tfrac14", set: { k: 24, n: -2, x0: 2 }, highlight: "double",
      beats: [{ set: { x0: 4 }, ms: 4000, ease: "linear" }],
    },
    {
      say: "The exam method is always the same. Write the equation with k, use the given pair to find k, then substitute. If y varies inversely as x and y is six when x is four, then k is twenty-four, so when x is three, y is eight.",
      latex: "y = \\dfrac{k}{x},\\; 6 = \\dfrac{k}{4} \\Rightarrow k = 24,\\; y = \\dfrac{24}{3} = 8", set: { k: 24, n: -1, x0: 3 }, highlight: "point",
    },
  ],
  keyIdeas: [
    "Direct: y ∝ x means y = kx (straight line through the origin). Inverse: y ∝ 1/x means y = k/x, so xy = k.",
    "Every variation problem: write the equation with k, find k from the given values, then substitute to find the unknown.",
    "When x is multiplied by 2, y is multiplied by 2ⁿ: twice for direct, four times for square, half for inverse, a quarter for inverse square.",
    "Joint variation combines them: y ∝ x²/z means y = kx²/z. Partial variation adds a fixed part: y = a + bx (two constants, so you need two pairs of values).",
  ],
  realLife: [
    "The cost of petrol at a filling station varies directly as the number of litres bought.",
    "Time to finish a building job varies inversely as the number of workers on site.",
    "A keke or taxi fare with a fixed flag-down charge plus a rate per km is partial variation: C = a + bd.",
    "Your prepaid meter units vary directly as the naira amount you load, and a share of ajo money varies inversely as the number of people sharing it.",
  ],
  misconceptions: [
    "Forgetting to find k first and trying to use ratios without a clear equation.",
    "Writing y = k + x for direct variation instead of y = kx.",
    "Thinking inverse variation means 'y = −kx' (a falling straight line). Inverse means y = k/x, a curve.",
    "In joint variation, putting the inverse variable on top: 'y varies directly as x and inversely as the square of z' is y = kx/z², not y = kxz².",
  ],
  levelNotes: {
    SS1: "Direct and inverse proportion with tables and simple word problems; spot the constant ratio or constant product.",
    SS2: "All four types, including joint and partial variation; find k and form the equation; sketch the graphs.",
    SS3: "Mixed exam problems: percentage changes (if x increases by 20%, how does y change?), partial variation with two unknowns, and linking to graphs.",
  },
  examTips: [
    "WAEC-style theory: 'P varies directly as Q and inversely as the square of R. P = 6 when Q = 12 and R = 2. Find P when Q = 18 and R = 3.' P = kQ/R², so 6 = 12k/4 and k = 2; then P = 2 × 18/9 = 4. Show the equation with k: it carries a method mark.",
    "JAMB-style: 'y varies inversely as x². If y = 8 when x = 2, find y when x = 4.' Shortcut: x doubles, so y is multiplied by 2⁻² = 1/4, giving y = 2. Check the options without full working to save time.",
    "Partial variation (y = a + bx) always needs two pairs of values: form two equations and solve simultaneously.",
  ],
};

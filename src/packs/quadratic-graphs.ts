import type { Pack } from "@/lib/types";

const D = "(b^2 - 4*a*c)";
const r1 = `(-b - sqrt(${D})) / (2*a)`;
const r2 = `(-b + sqrt(${D})) / (2*a)`;

export const quadraticGraphs: Pack = {
  id: "quadratic-graphs",
  title: "Quadratic Graphs: Where Does the Ball Land?",
  subject: "Mathematics",
  week: "Week 4 · Sequences, Functions and Graphs",
  summary: "Slide a, b and c on y = ax² + bx + c and watch the parabola move. The roots are where it cuts the x-axis; the discriminant b² − 4ac decides whether it cuts twice, touches once, or misses.",
  params: {
    a: { label: "a (coefficient of x²)", min: -3, max: 3, step: 0.5, value: 1, meaning: "coefficient of x² in y = ax² + bx + c; positive opens up (minimum), negative opens down (maximum); a = 0 is not a quadratic and the roots show —" },
    b: { label: "b (coefficient of x)", min: -8, max: 8, step: 1, value: -2, meaning: "coefficient of x; moves the line of symmetry x = −b/(2a)" },
    c: { label: "c (constant / y-intercept)", min: -8, max: 8, step: 1, value: -3, meaning: "constant term: where the curve cuts the y-axis; raising c lifts the whole curve" },
  },
  blocks: [
    {
      type: "plot", x: [-6, 6], y: [-10, 10], xLabel: "x", yLabel: "y",
      curves: [{ expr: "a*x^2 + b*x + c", color: "var(--c-sky)", label: "y = ax² + bx + c" }],
      markers: [
        { x: r1, y: "0", label: "root", id: "root1" },
        { x: r2, y: "0", label: "root", id: "root2" },
        { x: "-b/(2*a)", y: `c - b^2/(4*a)`, label: "turning point", id: "vertex" },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "Discriminant b² − 4ac", expr: D },
        { label: "Root x₁", expr: r1 },
        { label: "Root x₂", expr: r2 },
        { label: "Sum of roots −b/a", expr: "-b/a" },
        { label: "Product of roots c/a", expr: "c/a" },
      ],
    },
  ],
  steps: [
    {
      say: "This parabola is y equals x squared minus two x minus three. Every quadratic graph is this U shape, or an upside-down U. Where it cuts the x-axis, y is zero.",
      latex: "y = x^2 - 2x - 3",
      set: { a: 1, b: -2, c: -3 }, highlight: "curve",
    },
    {
      say: "It cuts the x-axis at negative one and three. Those are the roots: the solutions of x squared minus two x minus three equals zero. Reading roots off the graph is a classic WAEC question.",
      latex: "x^2 - 2x - 3 = (x+1)(x-3) = 0 \\;\\Rightarrow\\; x = -1 \\text{ or } x = 3", highlight: "root1",
    },
    {
      say: "The lowest point sits exactly halfway between the roots, at x equals one. The line x equals one is the line of symmetry, and the minimum value is negative four.",
      latex: "x = -\\dfrac{b}{2a} = 1,\\quad y_{\\min} = -4", highlight: "vertex",
    },
    {
      say: "Lift the curve by making c equal to one. Now it just touches the axis at x equals one. The discriminant is zero: two equal roots.",
      latex: "b^2 - 4ac = 4 - 4 = 0 \\;\\Rightarrow\\; \\text{equal roots}", set: { c: -3 }, highlight: "vertex",
      beats: [{ set: { c: 1 }, ms: 5000, ease: "linear" }],
    },
    {
      say: "Lift it again to c equals three. The curve misses the axis completely. The discriminant is negative eight, so there are no real roots.",
      latex: "b^2 - 4ac = 4 - 12 = -8 < 0 \\;\\Rightarrow\\; \\text{no real roots}", set: { c: 1 }, highlight: "curve",
      beats: [{ set: { c: 3 }, ms: 4000, ease: "linear" }],
    },
    {
      say: "Make a negative and the U flips into a hill, like the path of a ball. Negative x squared plus two x plus three has a maximum of four, and lands at x equals three.",
      latex: "y = -x^2 + 2x + 3,\\quad \\alpha + \\beta = -\\tfrac{b}{a} = 2,\\quad \\alpha\\beta = \\tfrac{c}{a} = -3", set: { a: -1, b: 2, c: 3 }, highlight: "root1",
    },
  ],
  keyIdeas: [
    "The roots of ax² + bx + c = 0 are the x-values where the graph y = ax² + bx + c cuts the x-axis.",
    "Discriminant b² − 4ac: positive means two distinct real roots, zero means equal roots (the curve touches the axis), negative means no real roots.",
    "a > 0 gives a minimum point, a < 0 gives a maximum point; the line of symmetry is x = −b/(2a).",
    "Sum of roots α + β = −b/a and product αβ = c/a; a quadratic with roots α, β is x² − (α + β)x + αβ = 0.",
    "The y-intercept is c, and the turning point lies exactly midway between the two roots.",
  ],
  realLife: [
    "A football kicked at a pitch in Kano follows a parabola: the roots are where it leaves the ground and where it lands, and the maximum is its highest point.",
    "A market trader's profit against the price she sets is often quadratic: too cheap or too dear both lose money, and the turning point is the best price.",
    "Water from a hose or a fountain at a Lagos park traces a parabola.",
    "Engineers shape satellite dishes and bridge arches as parabolas.",
  ],
  misconceptions: [
    "Reading the roots from where the curve cuts the y-axis instead of the x-axis.",
    "Sign errors in the discriminant: with b = −2, b² is +4, not −4.",
    "Giving the turning point as x = b/(2a) instead of x = −b/(2a).",
    "Plotting from a table of values but joining points with straight lines instead of a smooth curve, and choosing a poor scale (WAEC examiners repeatedly complain about graph drawing and reading).",
  ],
  levelNotes: {
    SS1: "Build a table of values, plot, and read where the curve crosses the x-axis. Focus on the U shape and symmetry.",
    SS2: "Solve quadratics graphically and by formula; read the minimum or maximum value; use the graph to solve related equations like x² − 2x − 3 = 2.",
    SS3: "Use the discriminant for the nature of roots, sum and product of roots, and forming equations from given roots; link to completing the square.",
  },
  examTips: [
    "WAEC-style theory: 'Copy and complete the table for y = x² − 2x − 3 for −2 ≤ x ≤ 4, draw the graph, and use it to find the roots and the minimum value.' Use 2 cm to 1 unit on x, join with a smooth curve, then read x = −1, x = 3 and minimum −4 at x = 1. Marks are given for correct plotting and reading, so show your reading lines.",
    "JAMB-style: 'Find k if x² + kx + 9 = 0 has equal roots.' Equal roots means b² − 4ac = 0, so k² − 36 = 0 and k = ±6. Choose the option with both signs.",
    "JAMB-style: 'If α and β are the roots of 2x² − 5x + 2 = 0, find α + β and αβ.' Sum = −b/a = 5/2 and product = c/a = 1. Do not solve for the roots; the formulas take ten seconds.",
    "To solve x² − 2x − 3 = k from the graph, draw the line y = k and read where it meets the curve.",
  ],
};

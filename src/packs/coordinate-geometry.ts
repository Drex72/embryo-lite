import type { Pack } from "@/lib/types";

const m = "((y2 - y1) / (x2 - x1))";
const mx = "((x1 + x2)/2)", my = "((y1 + y2)/2)";

export const coordinateGeometry: Pack = {
  id: "coordinate-geometry",
  title: "Coordinate Geometry: Meeting Halfway",
  subject: "Mathematics",
  week: "Week 8 · Coordinate Geometry and Spatial Mathematics",
  summary: "Two points on a map grid. Move them and read off the gradient, distance and midpoint of the road between them, the equation of the line, and the perpendicular bisector.",
  params: {
    x1: { label: "A: x₁", min: -8, max: 8, step: 1, value: -3, meaning: "x-coordinate of point A" },
    y1: { label: "A: y₁", min: -8, max: 8, step: 1, value: -3, meaning: "y-coordinate of point A" },
    x2: { label: "B: x₂", min: -8, max: 8, step: 1, value: 3, meaning: "x-coordinate of point B" },
    y2: { label: "B: y₂", min: -8, max: 8, step: 1, value: 5, meaning: "y-coordinate of point B" },
  },
  blocks: [
    {
      type: "plot", x: [-10, 10], y: [-10, 10], xLabel: "x (km east)", yLabel: "y (km north)",
      curves: [
        { expr: `${m}*(x - x1) + y1`, color: "var(--c-sky)", label: "line AB" },
        { expr: `-(x2 - x1)/(y2 - y1)*(x - ${mx}) + ${my}`, color: "var(--c-orange)", label: "perpendicular bisector" },
      ],
      markers: [
        { x: "x1", y: "y1", label: "A", id: "A" },
        { x: "x2", y: "y2", label: "B", id: "B" },
        { x: mx, y: my, label: "midpoint", id: "M" },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "Gradient m = Δy/Δx", expr: m },
        { label: "Distance AB", expr: "sqrt((x2 - x1)^2 + (y2 - y1)^2)" },
        { label: "Midpoint x", expr: mx },
        { label: "Midpoint y", expr: my },
        { label: "y-intercept c", expr: `y1 - ${m}*x1` },
      ],
    },
  ],
  steps: [
    {
      say: "Two friends on a city grid. A is at negative three, negative three. B is at three, five. Each unit is one kilometre. Everything we need comes from these four numbers.",
      latex: "A(-3, -3),\\quad B(3, 5)",
      set: { x1: -3, y1: -3, x2: 3, y2: 5 }, highlight: "A",
    },
    {
      say: "Gradient is rise over run. From A to B we go up eight and across six, so the gradient is eight over six, which is four thirds. Positive: the line climbs to the right.",
      latex: "m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{5 - (-3)}{3 - (-3)} = \\dfrac{8}{6} = \\dfrac{4}{3}", highlight: "curve",
      beats: [{ set: { x1: -6, y1: -7 }, ms: 4000, ease: "linear" }, { set: { x1: -3, y1: -3 }, ms: 3000, ease: "linear" }],
    },
    {
      say: "The distance is Pythagoras. Across six, up eight, so the straight-line distance is the square root of thirty-six plus sixty-four, which is ten kilometres.",
      latex: "AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} = \\sqrt{36 + 64} = 10", highlight: "B",
    },
    {
      say: "To meet halfway, average the coordinates. The midpoint is zero, one. That is where the friends should meet.",
      latex: "M = \\left(\\dfrac{x_1 + x_2}{2},\\ \\dfrac{y_1 + y_2}{2}\\right) = (0,\\ 1)", highlight: "M",
      beats: [{ set: { x1: -7, y1: 3 }, ms: 4000, ease: "linear" }, { set: { x1: -3, y1: -3 }, ms: 4000, ease: "linear" }],
    },
    {
      say: "The equation of the line uses one point and the gradient. y minus y one equals m times x minus x one. That simplifies to y equals four thirds x plus one.",
      latex: "y + 3 = \\tfrac{4}{3}(x + 3) \\;\\Rightarrow\\; y = \\tfrac{4}{3}x + 1 \\;\\Rightarrow\\; 4x - 3y + 3 = 0", highlight: "curve",
    },
    {
      say: "Perpendicular lines have gradients that multiply to negative one. So the orange line through the midpoint has gradient negative three quarters. Every point on it is the same distance from A and B.",
      latex: "m_1 m_2 = -1 \\Rightarrow m_2 = -\\tfrac{3}{4},\\quad y = -\\tfrac{3}{4}x + 1", highlight: "M",
    },
  ],
  keyIdeas: [
    "Gradient m = (y₂ − y₁)/(x₂ − x₁): rise over run. Positive slopes up to the right, negative slopes down, zero is horizontal, a vertical line has undefined gradient.",
    "Distance AB = √[(x₂ − x₁)² + (y₂ − y₁)²] is Pythagoras on the grid.",
    "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2): the average of the coordinates.",
    "Equation of a line: y − y₁ = m(x − x₁), or y = mx + c where c is the y-intercept.",
    "Parallel lines have equal gradients; perpendicular lines have m₁m₂ = −1.",
  ],
  realLife: [
    "Choosing a fair meeting point halfway between two friends in Ikeja and Lekki on a map grid.",
    "Abuja's planned districts are laid out on a grid, so map positions work like coordinates.",
    "A ramp for a wheelchair or a road up a hill: the gradient tells you how steep it is.",
    "Surveyors marking plot boundaries for a new estate use coordinates, distances and perpendicular lines.",
  ],
  misconceptions: [
    "Subtracting in a different order on top and bottom of the gradient: (y₂ − y₁)/(x₁ − x₂) gives the wrong sign.",
    "Subtracting the coordinates for the midpoint instead of adding and halving.",
    "Forgetting that the square of a negative difference is positive in the distance formula.",
    "Thinking perpendicular means 'negative of the gradient'; it is the negative reciprocal: 4/3 becomes −3/4.",
  ],
  levelNotes: {
    SS1: "Plot points, read coordinates, and find the gradient of a line from a graph using rise over run.",
    SS2: "Gradient, distance and midpoint formulas; equation of a line from two points or a point and a gradient.",
    SS3: "Parallel and perpendicular lines, perpendicular bisectors, intercepts, and (Further Maths) the equation of a circle through given points.",
  },
  examTips: [
    "WAEC-style theory: 'P(−3, −3) and Q(3, 5) are two points. Find (a) the gradient of PQ, (b) |PQ|, (c) the equation of the perpendicular bisector of PQ.' m = 4/3, |PQ| = 10, midpoint (0, 1), perpendicular gradient −3/4, so 4y = −3x + 4, i.e. 3x + 4y − 4 = 0. Write the general form if the question asks for it.",
    "JAMB-style: 'Find the equation of the line through (2, 3) parallel to y = 3x − 5.' Parallel means the same gradient 3: y − 3 = 3(x − 2), so y = 3x − 3. Time-saver: the right option must have gradient 3, and (2, 3) must satisfy it; substitute into each option to eliminate wrong answers fast.",
    "JAMB-style: 'Find the distance between (1, 2) and (4, 6).' √(9 + 16) = 5. Spot the 3-4-5 triangle without the calculator.",
  ],
};

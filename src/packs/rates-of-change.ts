import type { Pack } from "@/lib/types";

const A = "pi*(k*x)^2";

export const ratesOfChange: Pack = {
  id: "rates-of-change",
  title: "Rates of Change: A Ripple Spreading in a Pond",
  subject: "Further Mathematics",
  week: "Week 8 · Rates of Change",
  summary: "Drop a stone in a pond: the ripple's radius grows steadily, but its area grows faster and faster. The chain rule links them: dA/dt = dA/dr × dr/dt.",
  params: {
    k: { label: "dr/dt (radius growth, cm/s)", min: 0.5, max: 2.5, step: 0.1, value: 2, meaning: "how fast the ripple's radius grows, in cm per second" },
    x0: { label: "t (seconds, drag the white dot)", min: 0, max: 10, step: 0.05, value: 10, meaning: "time in seconds since the stone hit the water; the area curve is drawn up to here" },
  },
  blocks: [
    {
      type: "plot", x: [0, 10], y: [0, 2000], xLabel: "time t (s)", yLabel: "area A (cm²)",
      curves: [{ expr: A, color: "var(--c-sky)", label: "A = π(kt)²" }],
      point: { curve: 0, x: "x0", drag: "x0", label: "t" },
      tangent: { curve: 0, x: "x0" },
      trace: "x0",
    },
    { type: "gauge", label: "Area growing at dA/dt", slopeOf: A, at: "x0", max: 400, unit: "cm²/s" },
    {
      type: "readouts",
      items: [
        { label: "Radius r = kt (cm)", expr: "k*x0" },
        { label: "Area πr² (cm²)", expr: "pi*(k*x0)^2" },
        { label: "dA/dt (slope)", slopeOf: A, at: "x0" },
        { label: "2πr × dr/dt", expr: "2*pi*k*x0*k" },
      ],
    },
  ],
  steps: [
    {
      say: "A stone drops into a pond. The ripple's radius grows at a steady two centimetres per second. Watch the area of the circle it encloses.",
      latex: "\\dfrac{dr}{dt} = 2 \\text{ cm/s}", set: { k: 2, x0: 0 }, highlight: "point",
      beats: [{ set: { x0: 10 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "The radius grows steadily, but the area does not. The curve gets steeper and steeper. The same extra centimetre of radius adds more and more area as the circle gets bigger.",
      latex: "A = \\pi r^2 = \\pi(2t)^2", set: { x0: 2 }, highlight: "tangent",
      beats: [{ set: { x0: 8 }, ms: 4500, ease: "linear" }],
    },
    {
      say: "How fast is the area growing? Use the chain rule. Area changes with radius at two pi r. Radius changes with time at two. Multiply them.",
      latex: "\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\times \\dfrac{dr}{dt} = 2\\pi r \\times 2",
    },
    {
      say: "At five seconds, the radius is ten centimetres. So the area is growing at two pi times ten times two, forty pi, about one hundred and twenty-six square centimetres per second. That is the slope of the tangent.",
      latex: "t = 5,\\; r = 10: \\quad \\dfrac{dA}{dt} = 40\\pi \\approx 125.7 \\text{ cm}^2/\\text{s}", set: { x0: 5 }, highlight: "tangent",
    },
    {
      say: "Make the ripple spread faster. The rate of area growth goes up with the square of that speed, because dr by dt appears twice.",
      latex: "\\dfrac{dA}{dt} = 2\\pi (kt) \\cdot k = 2\\pi k^2 t",
      beats: [{ set: { k: 2.5 }, ms: 2500 }, { set: { k: 1 }, ms: 2500 }, { set: { k: 2 }, ms: 2000 }],
    },
    {
      say: "Now work backwards. When is the area growing at one hundred square centimetres per second? Four pi r equals one hundred, so r is about seven point nine six, at about four seconds.",
      latex: "4\\pi r = 100 \\Rightarrow r = \\dfrac{25}{\\pi} \\approx 7.96,\\; t \\approx 3.98", set: { x0: 3.98 }, highlight: "tangent",
    },
  ],
  keyIdeas: [
    "A rate of change is a derivative with respect to time: dA/dt, dV/dt, dr/dt.",
    "Chain rule for connected rates: dA/dt = (dA/dr)(dr/dt).",
    "Write the formula linking the quantities first (A = πr², V = 4/3πr³), then differentiate.",
    "Substitute the particular values only after differentiating.",
    "Small changes: δy ≈ (dy/dx) δx.",
  ],
  realLife: [
    "A ripple in a pond or an oil spill spreading on the road.",
    "Water filling a cylindrical tank on a Lagos rooftop: how fast the level rises.",
    "Inflating a balloon: how fast its volume grows as the radius increases.",
    "A ladder sliding down a wall: how fast the top falls as the foot slides out.",
  ],
  misconceptions: [
    "Substituting r = 10 before differentiating, which turns the formula into a constant.",
    "Thinking area grows at the same steady rate as the radius.",
    "Mixing up which rate is given and which is asked for.",
    "Dropping units: rates are 'per second', areas 'cm²'.",
  ],
  levelNotes: {
    SS1: "Rate as change per unit time: speed, filling a bucket; reading steepness from a graph.",
    SS2: "Differentiating area and volume formulas; rates of change with one link.",
    SS3: "Connected rates with the chain rule, small changes and approximations, WAEC word problems.",
  },
  examTips: [
    "WAEC: 'The radius of a circle increases at 0.5 cm/s. Find the rate of increase of its area when r = 4 cm'. dA/dt = 2πr × 0.5 = 4π cm²/s.",
    "For spheres, V = (4/3)πr³ so dV/dr = 4πr²; this appears often.",
    "Write the chain-rule line in full (dA/dt = dA/dr × dr/dt); method marks are given for it.",
  ],
};

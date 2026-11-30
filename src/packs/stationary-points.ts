import type { Pack } from "@/lib/types";

const V = "x*(L - 2*x)^2";

export const stationaryPoints: Pack = {
  id: "stationary-points",
  title: "Stationary Points: The Biggest Box from a Card",
  subject: "Further Mathematics",
  week: "Week 8 · Applications of Calculus",
  summary: "Cut equal squares from the corners of a square card and fold up an open box. The volume rises then falls. At the top the tangent is flat: dV/dx = 0. The second derivative says whether it is a maximum or a minimum.",
  params: {
    L: { label: "L (card side, cm)", min: 8, max: 15, step: 0.5, value: 12, meaning: "side length of the square card in cm" },
    x0: { label: "x (corner cut, cm, drag the white dot)", min: 0, max: 7.5, step: 0.05, value: 1, meaning: "side of the square cut from each corner, in cm; also the box's height" },
  },
  blocks: [
    {
      type: "plot", x: [0, 7.5], y: [-40, 280], xLabel: "corner cut x (cm)", yLabel: "volume V (cm³)",
      curves: [
        { expr: V, color: "var(--c-sky)", label: "V = x(L − 2x)²" },
        { expr: "(L - 2*x)*(L - 6*x)", color: "var(--c-yellow)", label: "dV/dx" },
      ],
      point: { curve: 0, x: "x0", drag: "x0", label: "x" },
      tangent: { curve: 0, x: "x0" },
      markers: [
        { x: "L/6", y: "2*L^3/27", label: "max", id: "max" },
        { x: "L/6", y: "0", label: "dV/dx = 0", id: "zero" },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "Volume at this cut (cm³)", expr: "x0*(L - 2*x0)^2" },
        { label: "dV/dx at this cut", slopeOf: V, at: "x0" },
        { label: "Best cut L/6 (cm)", expr: "L/6" },
        { label: "Biggest volume (cm³)", expr: "2*L^3/27" },
      ],
    },
  ],
  steps: [
    {
      say: "Take a twelve centimetre square card. Cut a square of side x from each corner and fold up the sides. You get an open box with base twelve minus two x and height x.",
      latex: "V = x(12 - 2x)^2", set: { L: 12, x0: 0.5 }, highlight: "point",
    },
    {
      say: "A tiny cut gives a flat tray. A big cut gives a tall, thin box. Watch the volume rise and then fall as the cut grows. Somewhere in between is the biggest box.",
      latex: "V \\text{ rises, peaks, then falls}",
      beats: [{ set: { x0: 5 }, ms: 6000, ease: "linear" }, { set: { x0: 1 }, ms: 2500 }],
    },
    {
      say: "Look at the yellow tangent. Going up the hill it slopes up; going down it slopes down. At the very top it is flat. Its gradient, dV by dx, is zero.",
      latex: "\\dfrac{dV}{dx} = 0 \\text{ at the top}", highlight: "tangent",
      beats: [{ set: { x0: 2 }, ms: 3500 }],
    },
    {
      say: "Expand: V equals four x cubed minus forty-eight x squared plus one hundred and forty-four x. Differentiate and factorise. dV by dx is twelve times x minus two times x minus six. It is zero at x equals two or x equals six.",
      latex: "\\dfrac{dV}{dx} = 12x^2 - 96x + 144 = 12(x - 2)(x - 6) = 0", set: { x0: 2 }, highlight: "zero",
    },
    {
      say: "Which is the maximum? Use the second derivative, twenty-four x minus ninety-six. At x equals two it is minus forty-eight: negative, so a maximum. At six it is positive, a minimum, where the box has no base at all.",
      latex: "\\dfrac{d^2V}{dx^2} = 24x - 96: \\; x = 2 \\Rightarrow -48 < 0 \\;(\\max)", highlight: "max",
    },
    {
      say: "So cut two centimetre squares. The biggest box holds two times eight times eight, which is one hundred and twenty-eight cubic centimetres.",
      latex: "V_{\\max} = 2 \\times 8^2 = 128 \\text{ cm}^3", set: { x0: 2 }, highlight: "max",
    },
    {
      say: "Try a bigger card. The best cut moves, but it is always one sixth of the card's side. Past half the side the card is used up, so that part of the curve is not a real box.",
      latex: "x_{\\text{best}} = \\dfrac{L}{6}, \\quad 0 < x < \\dfrac{L}{2}", highlight: "max",
      beats: [{ set: { L: 15, x0: 2.5 }, ms: 3500 }],
    },
  ],
  keyIdeas: [
    "Stationary points are where dy/dx = 0: the tangent is horizontal.",
    "d²y/dx² < 0 means a maximum; d²y/dx² > 0 means a minimum.",
    "In word problems, write the quantity as a function of one variable first, then differentiate.",
    "Check the answer makes sense in the problem's domain (here 0 < x < L/2).",
    "A stationary point where d²y/dx² = 0 needs a sign check of dy/dx on either side.",
  ],
  realLife: [
    "Packaging: the biggest carton from a fixed sheet of cardboard.",
    "A farmer fencing the largest rectangular pen with a fixed length of wire.",
    "A business choosing the price that gives the most profit.",
    "The highest point of a ball's path, where its vertical speed is zero.",
  ],
  misconceptions: [
    "Stopping at dy/dx = 0 without testing which root is the maximum.",
    "Taking the stationary value (x) as the answer when the question asks for the maximum volume (V).",
    "Keeping a root outside the sensible range (like x = 6 here, which gives no box).",
    "Thinking every stationary point is a turning point.",
  ],
  levelNotes: {
    SS1: "Reading the highest and lowest points from a graph; the idea that the top of a hill is flat.",
    SS2: "Differentiating polynomials, setting dy/dx = 0 and finding the turning points of a quadratic or cubic.",
    SS3: "Second-derivative test, optimisation word problems, and sketching curves from their stationary points.",
  },
  examTips: [
    "WAEC: 'Find the stationary points of y = x³ − 3x² − 9x + 5 and their nature'. dy/dx = 3x² − 6x − 9 = 3(x − 3)(x + 1): x = 3 gives a minimum, x = −1 a maximum.",
    "Always give both coordinates of each stationary point and state max or min.",
    "In optimisation questions, show the second-derivative test even if the answer looks obvious; it carries a mark.",
  ],
};

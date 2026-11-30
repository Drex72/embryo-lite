import type { Pack } from "@/lib/types";

const sin = "A*sin(B*x*pi/180) + D";
const at = (t: string) => `(${sin.replace(/x/g, `(${t})`)})`;
const theta = "(asin((k - D)/A) * 180/pi)"; // principal angle in degrees, NaN when |k − D| > |A|

export const trigGraphs: Pack = {
  id: "trig-graphs",
  title: "Trig Graphs: The Wave in Your Socket",
  subject: "Mathematics",
  week: "Week 7 · Trigonometry and Applications",
  summary: "y = A sin(Bx) + D from 0° to 360°. Stretch it with A (amplitude), squeeze it with B (period), compare it with cos, then draw a horizontal line y = k to solve sin x = k graphically.",
  params: {
    A: { label: "A (amplitude)", min: 0.5, max: 3, step: 0.5, value: 1, meaning: "amplitude A in y = A sin(Bx) + D: the height of the wave above its middle line" },
    B: { label: "B (waves per 360°)", min: 0.5, max: 3, step: 0.5, value: 1, meaning: "B in y = A sin(Bx) + D; the period is 360°/B" },
    D: { label: "D (shift up/down)", min: -2, max: 2, step: 0.5, value: 0, meaning: "vertical shift D: the middle line of the wave is y = D" },
    k: { label: "k (line y = k)", min: -4, max: 4, step: 0.1, value: 0.5, meaning: "height of the horizontal line y = k used to solve A sin(Bx) + D = k graphically; green dots mark the solutions in the first cycle" },
    x0: { label: "x° (drag the white dot)", min: 0, max: 360, step: 5, value: 360, meaning: "angle x in degrees of the white dot on the sine curve" },
  },
  blocks: [
    {
      type: "plot", x: [0, 360], y: [-4, 4], xLabel: "x (degrees)", yLabel: "y",
      curves: [
        { expr: sin, color: "var(--c-sky)", label: "y = A sin Bx + D" },
        { expr: "A*cos(B*x*pi/180) + D", color: "var(--c-orange)", label: "y = A cos Bx + D" },
        { expr: "k", color: "var(--c-pink)", label: "y = k" },
      ],
      point: { curve: 0, x: "x0", drag: "x0", label: "x°" },
      trace: "x0",
      markers: [
        { x: `mod(${theta}, 360)/B`, y: "k", label: "solution", id: "sol1" },
        { x: `(180 - ${theta})/B`, y: "k", label: "solution", id: "sol2" },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "Amplitude A", expr: "A" },
        { label: "Period 360°/B", expr: "360/B" },
        { label: "Maximum D + A", expr: "D + A" },
        { label: "Minimum D − A", expr: "D - A" },
        { label: "sin curve at the dot", expr: at("x0") },
      ],
    },
  ],
  steps: [
    {
      say: "This is y equals sine x, from zero to three hundred and sixty degrees. It rises to one at ninety degrees, falls to negative one at two hundred and seventy, and repeats. The voltage in your wall socket follows this wave.",
      latex: "y = \\sin x,\\quad \\sin 90^\\circ = 1,\\; \\sin 270^\\circ = -1",
      set: { A: 1, B: 1, D: 0, k: 0.5, x0: 0 }, highlight: "point",
      beats: [{ set: { x0: 360 }, ms: 9000, ease: "linear" }],
    },
    {
      say: "Make A two. The wave now reaches two and negative two. A is the amplitude: how high the wave goes above its middle line.",
      latex: "y = 2\\sin x \\;\\Rightarrow\\; \\text{amplitude } 2,\\; \\max 2,\\; \\min -2", set: { A: 2, x0: 0 }, highlight: "curve",
      beats: [{ set: { x0: 360 }, ms: 7000, ease: "linear" }],
    },
    {
      say: "Now make B two. Two full waves fit into three hundred and sixty degrees, so each one takes one hundred and eighty degrees. The period is three sixty divided by B.",
      latex: "y = 2\\sin 2x \\;\\Rightarrow\\; \\text{period} = \\dfrac{360^\\circ}{2} = 180^\\circ", set: { B: 2, x0: 0 }, highlight: "curve",
      beats: [{ set: { x0: 360 }, ms: 7000, ease: "linear" }, { set: { x0: 45 }, ms: 2000, ease: "linear" }],
    },
    {
      say: "Back to the basic waves. Orange is cosine. It is the same wave as sine, just shifted ninety degrees to the left. Cosine starts at its maximum, sine starts at zero.",
      latex: "\\cos x = \\sin(x + 90^\\circ),\\quad \\cos 0^\\circ = 1", set: { A: 1, B: 1, x0: 0 }, highlight: "curve",
      beats: [{ set: { x0: 360 }, ms: 7000, ease: "linear" }],
    },
    {
      say: "To solve sine x equals a half, draw the line y equals a half and read where it cuts the sine curve: thirty degrees and one hundred and fifty degrees. Two answers in one cycle.",
      latex: "\\sin x = 0.5 \\;\\Rightarrow\\; x = 30^\\circ \\text{ or } 180^\\circ - 30^\\circ = 150^\\circ", set: { k: 0.5, x0: 0 }, highlight: "sol1",
      beats: [{ set: { x0: 150 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "Exam style: solve two sine x plus one equals zero. So sine x is negative a half. Move the line down. The solutions are two hundred and ten and three hundred and thirty degrees, in the third and fourth quadrants.",
      latex: "2\\sin x + 1 = 0 \\Rightarrow \\sin x = -\\tfrac12 \\Rightarrow x = 210^\\circ,\\ 330^\\circ", set: { k: -0.5, x0: 180 }, highlight: "sol2",
      beats: [{ set: { x0: 330 }, ms: 5000, ease: "linear" }],
    },
  ],
  keyIdeas: [
    "y = sin x and y = cos x repeat every 360°; both stay between −1 and 1.",
    "For y = A sin(Bx) + D: amplitude is |A|, period is 360°/B, maximum is D + |A|, minimum is D − |A|.",
    "cos x is sin x shifted 90° to the left: cos x = sin(x + 90°).",
    "To solve f(x) = k graphically, draw the line y = k and read the x-values where it meets the curve.",
    "For 0° ≤ x ≤ 360°, sin x = k has solutions x and 180° − x; the CAST quadrant rule tells you where sin, cos and tan are positive.",
  ],
  realLife: [
    "Mains electricity from the grid alternates as a sine wave, fifty cycles per second; the 230 V on your appliance label is an average, not the peak.",
    "The tide at Lagos Bar Beach rises and falls in a roughly sine-shaped pattern about twice a day.",
    "Daylight hours and average temperature in Kano or Abuja rise and fall over the year in a wave.",
    "A seat on a Ferris wheel at an amusement park goes up and down like a sine curve as the wheel turns.",
  ],
  misconceptions: [
    "Giving only one solution to sin x = k when there are two between 0° and 360°.",
    "Mixing up amplitude and period: A changes the height, B changes the width.",
    "Thinking the period of sin 2x is 720° (it is 360°/2 = 180°: the wave is squeezed, not stretched).",
    "Plotting with an awkward scale or joining points with straight lines; WAEC examiners repeatedly report poor graph drawing and reading.",
  ],
  levelNotes: {
    SS1: "Sine, cosine and tangent as ratios in right-angled triangles; values for 30°, 45°, 60° and 90°.",
    SS2: "Complete a table of values, draw y = sin x or y = a sin x + b cos x for 0° ≤ x ≤ 360°, and read solutions and maximum values from the graph.",
    SS3: "Amplitude and period, solving trigonometric equations in a given range, and (Further Maths) radians and compound-angle forms.",
  },
  examTips: [
    "WAEC-style theory: 'Copy and complete the table for y = 2 sin x + 1 for 0° ≤ x ≤ 360° at 30° intervals, draw the graph, and use it to solve 2 sin x + 1 = 0.' Plot carefully, draw the line y = 0, and read x = 210° and 330°. State the scale used: marks are lost for missing scales.",
    "JAMB-style: 'Find the period and maximum value of y = 3 sin 2x + 1.' Period = 360°/2 = 180°, maximum = 1 + 3 = 4. No graph needed.",
    "JAMB-style: 'Solve 2 cos x = 1 for 0° ≤ x ≤ 360°.' cos x = 1/2, so x = 60° or 360° − 60° = 300°. Check an option quickly on the on-screen calculator rather than redrawing.",
  ],
};

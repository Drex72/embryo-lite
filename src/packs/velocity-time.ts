import type { Pack } from "@/lib/types";

// Trapezium journey: accelerate 0→V over [0, t1], cruise to t2, brake to rest at T.
const v = "x <= 0 ? 0 : x <= t1 ? V*x/t1 : x <= t2 ? V : x <= T ? V*(T - x)/(T - t2) : 0";
const t = "min(x0, T)";
const dist = `(${t} <= t1 ? V*${t}^2/(2*t1) : ${t} <= t2 ? V*t1/2 + V*(${t} - t1) : V*t1/2 + V*(t2 - t1) + V*(${t} - t2) - V*(${t} - t2)^2/(2*(T - t2)))`;
const total = "(V*(T + t2 - t1)/2)";
const acc = "x0 < t1 ? V/t1 : x0 < t2 ? 0 : x0 < T ? -V/(T - t2) : 0";

export const velocityTime: Pack = {
  id: "velocity-time",
  title: "Velocity–Time Graphs: A Danfo Between Bus Stops",
  subject: "Further Mathematics",
  week: "Week 10 · Mechanics",
  summary: "A danfo pulls off, cruises, then brakes to the next stop. On its velocity–time graph the gradient is acceleration and the shaded area is distance. Press play and watch the bus and its graph move together, or drag the dot yourself.",
  params: {
    V: { label: "V (top speed, m/s)", min: 5, max: 25, step: 1, value: 15, meaning: "maximum (cruising) velocity V in m/s" },
    t1: { label: "t₁ (end of speeding up, s)", min: 2, max: 18, step: 1, value: 10, meaning: "time t1 in seconds when uniform acceleration from rest ends" },
    t2: { label: "t₂ (start of braking, s)", min: 20, max: 45, step: 1, value: 40, meaning: "time t2 in seconds when constant speed ends and braking starts" },
    T: { label: "T (stops, s)", min: 46, max: 60, step: 1, value: 50, meaning: "time T in seconds when the bus comes to rest" },
    x0: { label: "t (drag the white dot)", min: 0, max: 60, step: 0.5, value: 5, meaning: "time t in seconds of the white dot; the area is shaded from 0 up to this time" },
  },
  blocks: [
    { type: "road", pos: dist, length: total, speed: v.replace(/x/g, "x0"), accel: acc },
    {
      type: "plot", x: [0, 60], y: [0, 30], xLabel: "time t (s)", yLabel: "velocity v (m/s)",
      curves: [{ expr: v, color: "var(--c-sky)", label: "v(t)" }],
      point: { curve: 0, x: "x0", drag: "x0", label: "t" },
      secant: { curve: 0, x: "x0", h: "0.01" },
      area: { curve: 0, from: "0", to: "x0" },
      trace: "x0",
    },
    {
      type: "readouts",
      items: [
        { label: "Time t (s)", expr: "x0" },
        { label: "Velocity now (m/s)", expr: v.replace(/x/g, "x0") },
        { label: "Acceleration now (m/s²)", expr: acc },
        { label: "Distance so far (m)", expr: dist },
        { label: "Total distance (m)", expr: total },
      ],
    },
  ],
  // Each step rewinds or holds the clock, then lets time run (x0 sweeps) while the narration plays.
  steps: [
    {
      say: "Watch the danfo and the graph together. As the clock runs, the bus pulls away from Stop A, cruises, then brakes into Stop B. The graph is drawing the bus's velocity, not its position.",
      latex: "v: 0 \\to 15 \\text{ m/s},\\; \\text{cruise},\\; \\text{then } 0 \\text{ at } t = 50 \\text{ s}",
      set: { V: 15, t1: 10, t2: 40, T: 50, x0: 0 }, highlight: "road",
      beats: [{ set: { x0: 50 }, ms: 11000, ease: "linear" }],
    },
    {
      say: "Rewind. For the first ten seconds the speed lines grow: the bus gains fifteen metres per second in ten seconds. That steady climb is the gradient, and the gradient of a velocity–time graph is acceleration: one point five metres per second squared.",
      latex: "a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{15 - 0}{10 - 0} = 1.5 \\text{ m/s}^2",
      set: { x0: 0 }, highlight: "secant",
      beats: [{ set: { x0: 10 }, ms: 7000, ease: "linear" }],
    },
    {
      say: "Now the line goes flat. The bus is still moving fast, fifteen metres per second, but its speed is no longer changing. Gradient zero means zero acceleration, not zero velocity.",
      latex: "\\text{flat} \\Rightarrow a = 0,\\quad v = 15 \\text{ m/s}",
      set: { x0: 10 }, highlight: "secant",
      beats: [{ set: { x0: 40 }, ms: 8000, ease: "linear" }],
    },
    {
      say: "Brake lights on. The bus loses fifteen metres per second in ten seconds, so the line slopes down. A negative gradient is a deceleration, or retardation, of one point five metres per second squared.",
      latex: "a = \\dfrac{0 - 15}{50 - 40} = -1.5 \\text{ m/s}^2",
      set: { x0: 40 }, highlight: "secant",
      beats: [{ set: { x0: 50 }, ms: 7000, ease: "linear" }],
    },
    {
      say: "Here is the big idea. Watch the shaded area under the graph and the blue strip under the road. They grow together, because the area under a velocity–time graph is the distance travelled. After ten seconds it is a triangle: half times ten times fifteen, seventy-five metres.",
      latex: "s = \\tfrac12 \\times 10 \\times 15 = 75 \\text{ m}",
      set: { x0: 0 }, highlight: "area",
      beats: [{ set: { x0: 10 }, ms: 8000, ease: "linear" }],
    },
    {
      say: "Let the whole trip run. The full shape is a trapezium: half of fifty plus thirty, times fifteen, is six hundred metres, exactly where the bus stops. Average speed is six hundred over fifty, twelve metres per second.",
      latex: "s = \\tfrac12(50 + 30) \\times 15 = 600 \\text{ m},\\quad \\bar v = \\dfrac{600}{50} = 12 \\text{ m/s}",
      set: { x0: 0 }, highlight: "area",
      beats: [{ set: { x0: 50 }, ms: 10000, ease: "linear" }],
    },
    {
      say: "Now a faster driver: top speed twenty, reached in only five seconds. Same stops in time, but the graph is taller and the trapezium bigger, so the bus covers eight hundred and fifty metres.",
      latex: "s = \\tfrac12(50 + 35) \\times 20 = 850 \\text{ m}",
      set: { x0: 0, V: 20, t1: 5 }, highlight: "area",
      beats: [{ set: { x0: 50 }, ms: 10000, ease: "linear" }],
    },
  ],
  keyIdeas: [
    "On a velocity–time graph, the gradient is the acceleration: a = (v − u)/t.",
    "The area under a velocity–time graph is the distance travelled (displacement if areas below the axis count as negative).",
    "A horizontal segment means constant velocity (a = 0), not rest; a negative gradient is deceleration (retardation).",
    "For uniform acceleration: v = u + at, s = ut + ½at², v² = u² + 2as, s = ½(u + v)t.",
    "Average speed = total distance ÷ total time; for a trapezium graph the distance is ½(sum of parallel sides) × height.",
  ],
  realLife: [
    "A danfo or BRT bus between stops: pull away, cruise, brake. The route planner cares about the area (distance) and the gradients (comfort and safety).",
    "An okada rider braking at a junction: the steeper the negative gradient, the harder the stop.",
    "Lifts in tall Lagos office buildings speed up, travel steadily, then slow down: the same trapezium shape.",
    "Road safety: stopping distance is the area under the braking part of the velocity–time graph, which is why speed limits matter.",
  ],
  misconceptions: [
    "Reading a velocity–time graph as if it were a distance–time graph (a flat line does not mean stopped).",
    "Calculating area as if the whole shape were a rectangle instead of splitting into triangles and rectangles or using the trapezium rule.",
    "Dropping the minus sign or the word 'deceleration' when the gradient is negative.",
    "Omitting units (m/s, m/s², m); WAEC chief examiners repeatedly report lost marks for missing units in mechanics.",
  ],
  levelNotes: {
    SS1: "Speed = distance ÷ time; draw and read distance–time and simple velocity–time graphs.",
    SS2: "Gradient as acceleration and area as distance on velocity–time graphs; triangle, rectangle and trapezium areas.",
    SS3: "Equations of uniformly accelerated motion, multi-stage journeys with an unknown time, and (Further Maths) v = ds/dt, a = dv/dt using calculus.",
  },
  examTips: [
    "WAEC Further Maths-style: 'A car starts from rest and accelerates uniformly for 10 s to 15 m/s, travels at that speed, then decelerates uniformly at 1.5 m/s² to rest. The total distance is 600 m. Find the total time.' Braking takes 15 ÷ 1.5 = 10 s; ½(T + (T − 20)) × 15 = 600 gives T = 50 s. Sketch the graph first: it is worth marks and stops you mixing up stages.",
    "JAMB-style (Physics and Maths overlap): 'A body accelerates uniformly from rest to 20 m/s in 5 s. Find the distance covered.' Area of the triangle = ½ × 5 × 20 = 50 m, or s = ½(u + v)t.",
    "JAMB-style: 'On a velocity–time graph a body's velocity falls from 12 m/s to 0 in 4 s. Find its retardation.' Gradient = (0 − 12)/4 = −3 m/s², so the retardation is 3 m/s². Watch whether the options want the signed acceleration or the size of the retardation.",
  ],
};

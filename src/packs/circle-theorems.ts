import type { Pack } from "@/lib/types";

const R = 5, r = "pi/180";
const c = (t: string) => ({ x: `${R}*cos(${t}*${r})`, y: `${R}*sin(${t}*${r})` });
const A = c("alpha"), B = c("beta"), P = c("phi");
// angle APB from the dot product of PA and PB
const dot = `((${A.x})-(${P.x}))*((${B.x})-(${P.x})) + ((${A.y})-(${P.y}))*((${B.y})-(${P.y}))`;
const len = (Q: { x: string; y: string }) => `sqrt(((${Q.x})-(${P.x}))^2 + ((${Q.y})-(${P.y}))^2)`;
const atP = `acos((${dot}) / (${len(A)} * ${len(B)})) * 180/pi`;
const atO = `acos(cos((beta - alpha)*${r})) * 180/pi`;

export const circleTheorems: Pack = {
  id: "circle-theorems",
  title: "Circle Theorems: Drag the Point Round the Circle",
  subject: "Mathematics",
  week: "Week 6 · Circle Theorems",
  summary: "A chord AB makes an angle at the centre and an angle at any point P on the circle. Drag P around: the angle at the circumference never changes and is always half the angle at the centre, until P crosses to the other arc.",
  params: {
    alpha: { label: "position of A (°)", min: 0, max: 359, step: 1, value: 210, meaning: "where A sits on the circle, as an angle in degrees anticlockwise from the right" },
    beta: { label: "position of B (°)", min: 0, max: 359, step: 1, value: 330, meaning: "where B sits on the circle, as an angle in degrees anticlockwise from the right" },
    phi: { label: "position of P (°, drag the white dot)", min: 0, max: 359, step: 1, value: 90, meaning: "where the moving point P sits on the circle, in degrees anticlockwise from the right" },
  },
  blocks: [
    {
      type: "geo", view: [-7.5, 7.5, -7, 7],
      points: [
        { id: "O", x: "0", y: "0", label: "O" },
        { id: "A", ...A, label: "A" },
        { id: "B", ...B, label: "B" },
        { id: "P", ...P, label: "P", drag: { param: "phi", around: "O" } },
      ],
      shapes: [
        { kind: "circle", c: "O", r: String(R) },
        { kind: "seg", from: "A", to: "B", color: "var(--ink-soft)" },
        { kind: "seg", from: "O", to: "A", color: "var(--c-sky)" },
        { kind: "seg", from: "O", to: "B", color: "var(--c-sky)" },
        { kind: "seg", from: "P", to: "A", color: "var(--c-yellow)" },
        { kind: "seg", from: "P", to: "B", color: "var(--c-yellow)" },
        { kind: "angle", at: "O", from: "A", to: "B", id: "centre", color: "var(--c-sky)", r: 26 },
        { kind: "angle", at: "P", from: "A", to: "B", id: "circ", color: "var(--c-yellow)", r: 26 },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "∠AOB at the centre (°)", expr: atO },
        { label: "∠APB at the circumference (°)", expr: atP },
        { label: "Centre ÷ circumference", expr: `(${atO}) / (${atP})` },
        { label: "Opposite angle, 180° − ∠APB", expr: `180 - (${atP})` },
      ],
    },
  ],
  steps: [
    {
      say: "Here is a circle with centre O and a chord A B. The chord makes an angle of one hundred and twenty degrees at the centre, and an angle of sixty degrees at the point P on the circle.",
      latex: "\\angle AOB = 120^\\circ, \\qquad \\angle APB = 60^\\circ", set: { alpha: 210, beta: 330, phi: 90 }, highlight: "centre",
    },
    {
      say: "Move P around the top arc. The yellow angle does not change. Angles standing on the same chord, in the same segment, are equal.",
      latex: "\\text{angles in the same segment are equal}", highlight: "circ",
      beats: [{ set: { phi: 150 }, ms: 3000 }, { set: { phi: 25 }, ms: 4000 }, { set: { phi: 90 }, ms: 2500 }],
    },
    {
      say: "And it is always exactly half of the angle at the centre. The angle at the centre is twice the angle at the circumference.",
      latex: "\\angle AOB = 2\\,\\angle APB", highlight: "centre",
    },
    {
      say: "Move B. The centre angle shrinks to ninety, and the angle at P follows to forty-five. Still half.",
      latex: "\\angle AOB = 90^\\circ \\Rightarrow \\angle APB = 45^\\circ", highlight: "circ",
      beats: [{ set: { beta: 300 }, ms: 3500 }],
    },
    {
      say: "Now make A B a diameter. The centre angle is a straight line, one hundred and eighty degrees, so the angle at P is ninety. The angle in a semicircle is a right angle.",
      latex: "AB \\text{ diameter} \\Rightarrow \\angle APB = 90^\\circ", highlight: "circ",
      beats: [{ set: { beta: 30 }, ms: 4000 }],
    },
    {
      say: "Last one. Put B back and drag P to the lower arc. Now the angle is one hundred and twenty. With sixty from the top arc, they add to one eighty. Opposite angles of a cyclic quadrilateral add up to one hundred and eighty degrees.",
      latex: "\\angle APB_{\\text{top}} + \\angle APB_{\\text{bottom}} = 60^\\circ + 120^\\circ = 180^\\circ", highlight: "circ",
      beats: [{ set: { beta: 330 }, ms: 2500 }, { set: { phi: 270 }, ms: 3500 }],
    },
  ],
  keyIdeas: [
    "The angle at the centre is twice the angle at the circumference standing on the same arc.",
    "Angles in the same segment are equal.",
    "The angle in a semicircle is 90°.",
    "Opposite angles of a cyclic quadrilateral add up to 180°.",
    "A tangent is perpendicular to the radius at the point of contact; tangents from an external point are equal.",
  ],
  realLife: [
    "Seats at a circular stadium arc: all seats on the same arc see the goal mouth at the same angle.",
    "Carpenters find the centre of a round table using the right angle in a semicircle.",
    "Bicycle wheels, gears and round-about road design rely on circle geometry.",
  ],
  misconceptions: [
    "Halving when the angles stand on different arcs.",
    "Using 'twice' the wrong way round: the centre angle is the bigger one.",
    "Assuming a quadrilateral is cyclic without all four corners on the circle.",
    "Not giving the theorem's name as the reason in a proof.",
  ],
  levelNotes: {
    SS1: "Parts of a circle: radius, chord, arc, segment, sector; the angle in a semicircle.",
    SS2: "Centre-twice-circumference, same segment, cyclic quadrilaterals, with reasons.",
    SS3: "Tangent theorems, alternate segment theorem, and multi-step WAEC proofs and calculations.",
  },
  examTips: [
    "WAEC: 'O is the centre, ∠AOB = 140°. Find ∠ACB where C is on the major arc'. ∠ACB = 70°.",
    "Always write the reason beside each angle (e.g. 'angle at centre = 2 × angle at circumference'); reasons carry marks.",
    "If an angle stands on the major arc, the centre angle is the reflex one: 360° minus the minor angle.",
  ],
};

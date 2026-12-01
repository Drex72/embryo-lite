import type { Pack } from "@/lib/types";

const r = "pi/180";
const Px = `d1*sin(t1*${r})`, Py = `d1*cos(t1*${r})`;
const Qx = `${Px} + d2*sin(t2*${r})`, Qy = `${Py} + d2*cos(t2*${r})`;
const brg = `mod(atan2(${Qx}, ${Qy}) * 180/pi + 360, 360)`;

export const bearings: Pack = {
  id: "bearings",
  title: "Bearings: A Boat Trip from Badagry",
  subject: "Mathematics",
  week: "Week 7 · Bearings",
  summary: "A boat sails two legs on given bearings. Bearings are measured clockwise from north in three figures. Draw north at every turning point, find the angle at the turn, then use Pythagoras or the cosine rule to get home.",
  params: {
    d1: { label: "first leg (km)", min: 0, max: 10, step: 0.5, value: 8, meaning: "distance of the first leg in km" },
    t1: { label: "first bearing (°)", min: 0, max: 359, step: 1, value: 60, meaning: "bearing of the first leg in degrees, clockwise from north" },
    d2: { label: "second leg (km)", min: 0, max: 10, step: 0.5, value: 6, meaning: "distance of the second leg in km" },
    t2: { label: "second bearing (°)", min: 0, max: 359, step: 1, value: 150, meaning: "bearing of the second leg in degrees, clockwise from north" },
  },
  blocks: [
    {
      type: "geo", view: [-4, 15, -7, 10],
      points: [
        { id: "O", x: "0", y: "0", label: "Jetty" },
        { id: "NO", x: "0", y: "2.6", label: "N", hidden: true },
        { id: "P", x: Px, y: Py, label: "P" },
        { id: "NP", x: Px, y: `${Py} + 2.6`, label: "N", hidden: true },
        { id: "Q", x: Qx, y: Qy, label: "Q (boat)" },
      ],
      shapes: [
        { kind: "seg", from: "O", to: "NO", arrow: true, color: "var(--ink-soft)" },
        { kind: "seg", from: "P", to: "NP", arrow: true, color: "var(--ink-soft)" },
        { kind: "seg", from: "O", to: "P", len: true, unit: " km", id: "leg1" },
        { kind: "seg", from: "P", to: "Q", len: true, unit: " km", id: "leg2" },
        { kind: "seg", from: "O", to: "Q", len: true, unit: " km", dash: true, color: "var(--c-yellow)", id: "oq" },
        { kind: "angle", at: "O", from: "NO", to: "P", cw: true, id: "b1", color: "var(--c-green)", r: 26 },
        { kind: "angle", at: "P", from: "NP", to: "Q", cw: true, id: "b2", color: "var(--c-pink)", r: 26 },
        { kind: "angle", at: "P", from: "O", to: "Q", id: "turn", color: "var(--c-orange)", r: 18 },
      ],
    },
    {
      type: "readouts",
      items: [
        { label: "Distance home |OQ| (km)", expr: `sqrt((${Qx})^2 + (${Qy})^2)` },
        { label: "Bearing of Q from jetty (°)", expr: brg },
        { label: "Back bearing, Q to jetty (°)", expr: `mod(${brg} + 180, 360)` },
        { label: "Angle at the turn P (°)", expr: `180 - abs(mod(t2 - t1 + 180, 360) - 180)` },
      ],
    },
  ],
  steps: [
    {
      say: "A fishing boat leaves the jetty at Badagry. Bearings are measured from north, turning clockwise, and always written with three figures. The boat sails eight kilometres on a bearing of zero six zero.",
      latex: "\\text{bearing } 060^\\circ = 60^\\circ \\text{ clockwise from N}", set: { d1: 0, t1: 60, d2: 0, t2: 150 }, highlight: "b1",
      beats: [{ set: { d1: 8 }, ms: 4000, ease: "linear" }],
    },
    {
      say: "At P it turns. Draw a new north line at P: every bearing is measured from north at the point where you stand. Now it sails six kilometres on a bearing of one five zero.",
      latex: "\\text{bearing } 150^\\circ \\text{ from P}", highlight: "b2",
      beats: [{ set: { d2: 6 }, ms: 3500, ease: "linear" }],
    },
    {
      say: "What angle did it turn through at P? The bearing back to the jetty from P is two four zero. Two four zero minus one five zero is ninety. A right angle!",
      latex: "\\angle OPQ = 240^\\circ - 150^\\circ = 90^\\circ", highlight: "turn",
    },
    {
      say: "So the distance home is Pythagoras: eight squared plus six squared is one hundred, so ten kilometres.",
      latex: "|OQ| = \\sqrt{8^2 + 6^2} = 10 \\text{ km}", highlight: "oq",
    },
    {
      say: "Bearing of the boat from the jetty: the angle at O is tan inverse of six over eight, about thirty-six point nine degrees. Add it to sixty. The bearing is about zero nine seven.",
      latex: "\\angle POQ = \\tan^{-1}\\tfrac{6}{8} \\approx 36.9^\\circ \\Rightarrow 60^\\circ + 36.9^\\circ \\approx 097^\\circ", highlight: "oq",
    },
    {
      say: "To come home, turn around. The back bearing is the bearing plus one hundred and eighty: about two seven seven.",
      latex: "\\text{back bearing} = 097^\\circ + 180^\\circ = 277^\\circ",
    },
    {
      say: "Change the second bearing and the turn is no longer ninety degrees. Then you need the cosine rule, with the angle at P between the two legs.",
      latex: "|OQ|^2 = 8^2 + 6^2 - 2(8)(6)\\cos\\angle OPQ", highlight: "turn",
      beats: [{ set: { t2: 200 }, ms: 4000 }],
    },
  ],
  keyIdeas: [
    "A bearing is measured clockwise from north and written with three figures: 045°, 120°, 300°.",
    "Draw a north line at every point a bearing is measured from.",
    "Back bearing = bearing ± 180°.",
    "North lines are parallel, so alternate and co-interior angles give the angle at each turn.",
    "Then solve the triangle: Pythagoras if there is a right angle, otherwise the cosine and sine rules.",
  ],
  realLife: [
    "Fishermen and ferry pilots on the Lagos lagoon plot routes by bearing.",
    "Pilots and air traffic control give headings as three-figure bearings.",
    "Hikers and soldiers navigate with a compass and map.",
    "Phone map apps compute distance and direction from GPS points the same way.",
  ],
  misconceptions: [
    "Measuring anticlockwise, or from east instead of north.",
    "Writing 60° instead of 060°.",
    "Using the north line at the start for a bearing taken from a later point.",
    "Forgetting that the back bearing differs by exactly 180°.",
  ],
  levelNotes: {
    SS1: "Compass points, three-figure bearings and drawing simple bearings with a protractor.",
    SS2: "Two-leg journeys, back bearings, and right-angled cases with Pythagoras and SOH CAH TOA.",
    SS3: "General journeys with the sine and cosine rules, scale drawings, and WAEC structured questions.",
  },
  examTips: [
    "WAEC: 'A ship sails 12 km on 060° then 5 km on 150°. Find its distance from the start'. The turn is 90°, so √(144 + 25) = 13 km.",
    "Always sketch with north lines first; most marks are lost by putting the angle in the wrong place.",
    "Give the final bearing in three figures, to the nearest degree unless told otherwise.",
  ],
};

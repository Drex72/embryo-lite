// A Topic Pack = one interactive scene recipe + everything the AI needs to teach it.

export type Param = {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  meaning: string; // plain-English meaning, shown to the AI so it can set it
};

export type Params = Record<string, Param>;
export type Values = Record<string, number>;

export type PlotBlock = {
  type: "plot";
  x: [number, number];
  y: [number, number];
  xLabel?: string;
  yLabel?: string;
  curves: { expr: string; color: string; label: string }[];
  point?: { curve: number; x: string; drag?: string; label?: string };
  tangent?: { curve: number; x: string };
  secant?: { curve: number; x: string; h: string };
  markers?: { x: string; y: string; label: string; id: string }[];
  // Shaded area under a curve from..to; with n, also draws n midpoint rectangles (Riemann sum).
  area?: { curve: number; from: string; to: string; n?: string };
  // Draw curves only up to this x (the rest is a faint ghost), so the graph traces itself as x sweeps.
  trace?: string;
};

export type TilesBlock = { type: "tiles"; b: string; c: string; stage: string };
export type SequenceBlock = { type: "sequence"; a: string; d: string; r: string; n: string; sum: string };
export type GaugeBlock = { type: "gauge"; label: string; slopeOf: string; at: string; max: number; unit: string };
export type ReadoutsBlock = {
  type: "readouts";
  items: ({ label: string; expr: string } | { label: string; slopeOf: string; at: string })[];
};

// A road strip with a danfo whose position/speed come from the same params as the graph.
export type RoadBlock = { type: "road"; pos: string; length: string; speed: string; accel?: string; unit?: string };

// A geometry diagram in its own units (y up). Points are formulas of the params; shapes refer to points by id.
export type GeoPoint = {
  id: string; x: string; y: string; label?: string;
  hidden?: boolean; // no dot, label only (helper points like a north tip)
  drag?: { param: string; around?: string }; // around = centre point id: dragging sets param to the angle in degrees
};
export type GeoShape =
  | { kind: "seg"; from: string; to: string; color?: string; dash?: boolean; arrow?: boolean; id?: string; label?: string; len?: boolean; unit?: string }
  | { kind: "poly"; pts: string[]; color?: string; id?: string }
  | { kind: "circle"; c: string; r: string; color?: string; id?: string }
  // Angle at `at` from ray at→from to ray at→to. cw: measured clockwise (bearings), else the smaller angle.
  | { kind: "angle"; at: string; from: string; to: string; label?: string; color?: string; id?: string; cw?: boolean; r?: number };
export type GeoBlock = { type: "geo"; view: [number, number, number, number]; points: GeoPoint[]; shapes: GeoShape[] };

export type Block = PlotBlock | TilesBlock | SequenceBlock | GaugeBlock | ReadoutsBlock | RoadBlock | GeoBlock;

// One timed move inside a step: params glide to `set` over `ms` (linear = steady sweep, e.g. time passing).
export type Beat = { set: Values; ms: number; ease?: "linear" };

export type Step = {
  say: string; // spoken narration (plain words, no LaTeX)
  latex: string; // equation shown for this step
  set?: Values; // params to animate to
  beats?: Beat[]; // then play these moves in order while the narration runs
  highlight?: string; // element id to glow: tangent, secant, point, corner, vertex, crossover...
};

export type Pack = {
  id: string;
  title: string;
  subject: "Mathematics" | "Further Mathematics";
  week: string;
  summary: string;
  params: Params;
  blocks: Block[];
  steps: Step[];
  // Teaching knowledge the AI is grounded in
  keyIdeas: string[];
  realLife: string[];
  misconceptions: string[];
  levelNotes: { SS1: string; SS2: string; SS3: string };
  examTips: string[];
};

export type Level = "SS1" | "SS2" | "SS3";
export type ParamChange = { name: string; value: number };

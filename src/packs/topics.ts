import type { Pack } from "@/lib/types";
import { packById } from "./index";

// The Academic Clinic 12-week accelerated scheme (Unified Senior Secondary Academic Programme).
// SS1-SS3 sit the same weekly topics; class level only changes depth (pack.levelNotes, co-teacher pitch).
// Each week's topic lists its "areas of focus"; an area with `pack` has a live scene.
// `waec` marks areas on Isola Emmanuel's "highly repeated Senior WAEC topics" list.
export type Area = { title: string; pack?: string; waec?: boolean };
export type Assessment = "Diagnostic assessment" | "Mid-programme assessment" | "Final assessment";
export type Topic = { id: string; subject: Pack["subject"]; week: number; title: string; areas: Area[]; assessment?: Assessment };

const M: Pack["subject"] = "Mathematics", F: Pack["subject"] = "Further Mathematics";
const a = (title: string, extra: Omit<Area, "title"> = {}): Area => ({ title, ...extra });

export const topics: Topic[] = [
  // ── Mathematics ──
  { id: "m1", subject: M, week: 1, title: "Number Systems and Basic Mathematical Operations", assessment: "Diagnostic assessment",
    areas: [a("Fractions, ratios and percentages"), a("Number bases"), a("Binary arithmetic"), a("Modular arithmetic"), a("Indices", { pack: "indices", waec: true })] },
  { id: "m2", subject: M, week: 2, title: "Algebraic Expressions and Equations",
    areas: [a("Simultaneous equations", { pack: "simultaneous" }), a("Expansion and factorisation"), a("Algebraic fractions"), a("Linear equations"),
      a("Inequalities", { pack: "inequalities", waec: true }), a("Change of subject of formulae")] },
  { id: "m3", subject: M, week: 3, title: "Advanced Algebra",
    areas: [a("Quadratic equations: completing the square", { pack: "completing-square", waec: true }), a("Variation", { pack: "variation" }),
      a("Surds", { waec: true }), a("Logarithms", { pack: "logarithms", waec: true }), a("Exponential equations", { pack: "indices", waec: true }), a("Polynomials")] },
  { id: "m4", subject: M, week: 4, title: "Sequences, Functions and Graphs",
    areas: [a("Arithmetic and geometric progressions", { pack: "ap-vs-gp" }), a("Quadratic graphs", { pack: "quadratic-graphs" }),
      a("Function notation, domain and range"), a("Straight-line graphs")] },
  { id: "m5", subject: M, week: 5, title: "Sets, Logic and Matrices",
    areas: [a("Set operations and Venn diagrams"), a("Logical statements and truth tables"), a("Matrix operations and determinants")] },
  { id: "m6", subject: M, week: 6, title: "Geometry and Mensuration", assessment: "Mid-programme assessment",
    areas: [a("Circle theorems", { pack: "circle-theorems", waec: true }), a("Geometric theorems and constructions"), a("Similarity and congruence"),
      a("Areas, volumes and surface areas", { waec: true })] },
  { id: "m7", subject: M, week: 7, title: "Trigonometry and Applications",
    areas: [a("Sine, cosine and tangent graphs", { pack: "trig-graphs" }), a("Special angles and identities"),
      a("Sine and cosine rules", { pack: "sine-cosine-rules", waec: true }), a("Bearings", { pack: "bearings", waec: true }), a("Elevation and depression", { pack: "elevation", waec: true })] },
  { id: "m8", subject: M, week: 8, title: "Coordinate Geometry and Spatial Mathematics",
    areas: [a("Gradient, midpoint and distance", { pack: "coordinate-geometry" }), a("Equations of lines; parallel and perpendicular"),
      a("Longitude, latitude and spherical distance")] },
  { id: "m9", subject: M, week: 9, title: "Statistics and Probability",
    areas: [a("Frequency distributions and ogives", { waec: true }), a("Mean, median and mode", { waec: true }),
      a("Variance and standard deviation"), a("Probability rules", { waec: true })] },
  { id: "m10", subject: M, week: 10, title: "Financial Mathematics and Applied Mathematics",
    areas: [a("Compound interest and depreciation", { pack: "compound-interest" }), a("Annuities"), a("Taxation and percentages"),
      a("Introductory linear programming")] },
  { id: "m11", subject: M, week: 11, title: "Advanced Problem-Solving and Mathematical Applications",
    areas: [a("Integrated multi-step examination problems"), a("Mathematical modelling")] },
  { id: "m12", subject: M, week: 12, title: "Revision and Final Assessment", assessment: "Final assessment",
    areas: [a("Objective questions"), a("Structured theory"), a("Timed examination practice")] },

  // ── Further Mathematics ──
  { id: "f1", subject: F, week: 1, title: "Mathematical Foundations and Set Theory", assessment: "Diagnostic assessment",
    areas: [a("Sets, functions and mappings"), a("Indices, logarithms and surds", { pack: "logarithms", waec: true }), a("Advanced algebraic manipulation")] },
  { id: "f2", subject: F, week: 2, title: "Polynomials and Complex Numbers",
    areas: [a("Remainder and factor theorems", { pack: "remainder-theorem", waec: true }), a("Roots of equations", { waec: true }), a("Polynomial operations"),
      a("Complex numbers"), a("Partial fractions")] },
  { id: "f3", subject: F, week: 3, title: "Sequences, Series and Binomial Theorem",
    areas: [a("Arithmetic and geometric progressions", { pack: "ap-vs-gp", waec: true }), a("Infinite series", { waec: true }),
      a("Permutations and combinations"), a("Binomial expansion")] },
  { id: "f4", subject: F, week: 4, title: "Advanced Trigonometry",
    areas: [a("Trigonometric graphs and equations", { pack: "trig-graphs" }), a("Compound and multiple angles"), a("Radian measure")] },
  { id: "f5", subject: F, week: 5, title: "Coordinate Geometry and Conic Sections",
    areas: [a("Straight lines", { pack: "coordinate-geometry", waec: true }), a("Circles", { waec: true }),
      a("Parabolas, ellipses and hyperbolas"), a("Tangents")] },
  { id: "f6", subject: F, week: 6, title: "Matrices and Linear Transformations", assessment: "Mid-programme assessment",
    areas: [a("Matrix operations and determinants"), a("Inverse matrices and simultaneous equations"), a("Geometric transformations")] },
  { id: "f7", subject: F, week: 7, title: "Differential Calculus",
    areas: [a("Differentiation from first principles", { pack: "derivative", waec: true }), a("Limits and continuity"),
      a("Differentiation rules: product, quotient, chain", { waec: true }), a("Higher derivatives")] },
  { id: "f8", subject: F, week: 8, title: "Applications of Calculus and Integration",
    areas: [a("Definite integrals and area under curves", { pack: "integration", waec: true }), a("Stationary points, maxima and minima", { pack: "stationary-points", waec: true }),
      a("Rates of change", { pack: "rates-of-change", waec: true })] },
  { id: "f9", subject: F, week: 9, title: "Vectors and Three-Dimensional Geometry",
    areas: [a("Magnitude and direction"), a("Scalar and vector products"), a("Vector equations")] },
  { id: "f10", subject: F, week: 10, title: "Mechanics",
    areas: [a("Motion: velocity–time graphs", { pack: "velocity-time" }), a("Forces, equilibrium and moments"), a("Newton's laws and friction"),
      a("Work, energy and momentum"), a("Projectile motion")] },
  { id: "f11", subject: F, week: 11, title: "Statistics and Probability",
    areas: [a("Conditional probability"), a("Probability distributions and expected value"), a("Correlation and regression")] },
  { id: "f12", subject: F, week: 12, title: "Revision and Final Assessment", assessment: "Final assessment",
    areas: [a("Integrated pure maths, statistics, vectors and mechanics"), a("Timed examination practice")] },
];

export const topicById = (id?: string | null) => topics.find((t) => t.id === id);
export const scenes = (t: Topic): Pack[] => t.areas.flatMap((x) => (x.pack ? [packById(x.pack)!] : []));
// A pack can sit in both tracks (e.g. AP/GP); prefer the topic you're already in.
export const topicFor = (packId: string, prefer?: string) =>
  topics.find((t) => t.id === prefer && t.areas.some((x) => x.pack === packId)) ?? topics.find((t) => t.areas.some((x) => x.pack === packId));

import type { Pack } from "@/lib/types";
import { simultaneous } from "./simultaneous";
import { completingSquare } from "./completing-square";
import { variation } from "./variation";
import { apVsGp } from "./ap-vs-gp";
import { quadraticGraphs } from "./quadratic-graphs";
import { trigGraphs } from "./trig-graphs";
import { coordinateGeometry } from "./coordinate-geometry";
import { compoundInterest } from "./compound-interest";
import { derivative } from "./derivative";
import { integration } from "./integration";
import { velocityTime } from "./velocity-time";
import { indices } from "./indices";
import { logarithms } from "./logarithms";
import { inequalities } from "./inequalities";
import { remainderTheorem } from "./remainder-theorem";
import { stationaryPoints } from "./stationary-points";
import { ratesOfChange } from "./rates-of-change";
import { sineCosineRules } from "./sine-cosine-rules";
import { bearings } from "./bearings";
import { elevation } from "./elevation";
import { circleTheorems } from "./circle-theorems";

export const packs: Pack[] = [
  simultaneous, completingSquare, variation, apVsGp, quadraticGraphs, trigGraphs, coordinateGeometry, compoundInterest,
  derivative, integration, velocityTime, indices, logarithms, inequalities, remainderTheorem, stationaryPoints, ratesOfChange,
  sineCosineRules, bearings, elevation, circleTheorems,
];
export const packById = (id: string) => packs.find((p) => p.id === id);

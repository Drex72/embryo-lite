import { compile, derivative, type EvalFunction } from "mathjs";
import type { Pack, ParamChange, Values } from "./types";

// Compiled expressions are cached so slider drags stay at 60fps.
const compiled = new Map<string, EvalFunction>();
const derivs = new Map<string, EvalFunction>();

export function ev(expr: string, scope: Values): number {
  let f = compiled.get(expr);
  if (!f) compiled.set(expr, (f = compile(expr)));
  return Number(f.evaluate({ ...scope }));
}

// Exact symbolic derivative w.r.t. x (other symbols treated as constants).
export function slopeAt(expr: string, scope: Values, x: number): number {
  let f = derivs.get(expr);
  if (!f) derivs.set(expr, (f = derivative(expr, "x").compile()));
  return Number(f.evaluate({ ...scope, x }));
}

export function defaults(pack: Pack): Values {
  return Object.fromEntries(Object.entries(pack.params).map(([k, p]) => [k, p.value]));
}

// Trust boundary: anything the AI (or a mapped question) asks for is filtered and clamped.
export function applyChanges(pack: Pack, values: Values, changes: ParamChange[] = []): Values {
  const next = { ...values };
  for (const { name, value } of changes) {
    const p = pack.params[name];
    if (!p || !Number.isFinite(value)) continue;
    next[name] = Math.min(p.max, Math.max(p.min, value));
  }
  return next;
}

export function fmt(n: number, dp = 2): string {
  if (!Number.isFinite(n)) return "—";
  const r = Number(n.toFixed(dp));
  return Math.abs(r) >= 1000 ? r.toLocaleString("en-NG", { maximumFractionDigits: dp }) : String(r);
}

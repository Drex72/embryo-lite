import type { Values } from "./types";

// Smoothly animate some params from their current values to targets. Returns cancel().
export function tween(from: Values, to: Values, ms: number, onFrame: (v: Values) => void, ease: "inOut" | "linear" = "inOut"): () => void {
  const keys = Object.keys(to);
  const start = performance.now();
  let raf = 0;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    const e = ease === "linear" ? t : t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; // easeInOutQuad
    const v = { ...from };
    for (const k of keys) v[k] = from[k] + (to[k] - from[k]) * e;
    onFrame(v);
    if (t < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

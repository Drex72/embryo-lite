"use client";
import { ev } from "@/lib/engine";
import type { SequenceBlock, Values } from "@/lib/types";

const W = 640, H = 400, P = 44;
const naira = (n: number) =>
  "₦" + (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + "k" : Math.round(n));

// AP (adds the same amount each time) vs GP (multiplies each time), side by side.
export default function Sequence({ block, values, highlight }: { block: SequenceBlock; values: Values; highlight?: string }) {
  const a = ev(block.a, values), d = ev(block.d, values), r = ev(block.r, values);
  const n = Math.round(ev(block.n, values)), sum = ev(block.sum, values) >= 0.5;
  const ap: number[] = [], gp: number[] = [];
  let sa = 0, sg = 0;
  for (let k = 1; k <= n; k++) {
    const t1 = a + (k - 1) * d, t2 = a * r ** (k - 1);
    sa += t1; sg += t2;
    ap.push(sum ? sa : t1); gp.push(sum ? sg : t2);
  }
  const cross = gp.findIndex((g, i) => g > ap[i]);
  const max = Math.max(...ap, ...gp, 1);
  const slot = (W - 2 * P) / n, bw = Math.min(22, slot / 2.6);
  const sy = (v: number) => H - P - (v / max) * (H - 2 * P - 20);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full select-none">
      <defs>
        <filter id="sglow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <line x1={P} x2={W - P} y1={H - P} y2={H - P} stroke="var(--ink-axis)" />
      {ap.map((v, i) => {
        const cx = P + slot * i + slot / 2, isCross = i === cross;
        return (
          <g key={i} filter={isCross && highlight === "crossover" ? "url(#sglow)" : undefined}>
            <rect x={cx - bw - 1} y={sy(v)} width={bw} height={H - P - sy(v)} fill="var(--c-sky-2)" rx="2" />
            <rect x={cx + 1} y={sy(gp[i])} width={bw} height={H - P - sy(gp[i])} fill="var(--c-orange)" rx="2" />
            <text x={cx} y={H - P + 16} fill={isCross ? "var(--c-amber-soft)" : "var(--ink-tick)"} fontSize="11" textAnchor="middle">{i + 1}</text>
            {isCross && <text x={cx} y={sy(Math.max(v, gp[i])) - 8} fill="var(--c-amber-soft)" fontSize="12" textAnchor="middle">GP overtakes</text>}
          </g>
        );
      })}
      <text x={P} y={22} fill="var(--c-sky-2)" fontSize="13">■ AP: +{naira(d)} each time → {naira(ap[n - 1])}</text>
      <text x={P + 300} y={22} fill="var(--c-orange)" fontSize="13">■ GP: ×{r.toFixed(2)} each time → {naira(gp[n - 1])}</text>
      <text x={W - P} y={H - 8} fill="var(--ink-soft)" fontSize="12" textAnchor="end">{sum ? "running total Sₙ" : "nth term Tₙ"} (term number)</text>
    </svg>
  );
}

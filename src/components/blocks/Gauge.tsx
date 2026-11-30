"use client";
import { ev, fmt, slopeAt } from "@/lib/engine";
import type { GaugeBlock, Values } from "@/lib/types";

// Speedometer: the needle IS the derivative at the current point.
export default function Gauge({ block, values }: { block: GaugeBlock; values: Values }) {
  const v = slopeAt(block.slopeOf, values, ev(block.at, values));
  const t = Math.max(-1, Math.min(1, v / block.max)); // -1..1
  const ang = Math.PI * (1 - (t + 1) / 2); // left = -max, right = +max
  const cx = 110, cy = 100, R = 80;
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
      <div className="text-xs text-slate-400">{block.label}</div>
      <svg viewBox="0 0 220 120" className="w-full">
        <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`} fill="none" stroke="var(--ink-track)" strokeWidth="10" />
        <line x1={cx} y1={cy} x2={cx + R * 0.9 * Math.cos(ang)} y2={cy - R * 0.9 * Math.sin(ang)}
          stroke={v < 0 ? "var(--c-red)" : "var(--c-yellow)"} strokeWidth="4" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="6" fill="var(--ink-strong)" />
        <text x={cx - R} y={cy + 16} fill="var(--ink-tick)" fontSize="10" textAnchor="middle">−{block.max}</text>
        <text x={cx + R} y={cy + 16} fill="var(--ink-tick)" fontSize="10" textAnchor="middle">{block.max}</text>
      </svg>
      <div className="text-center text-2xl font-semibold tabular-nums text-slate-100">
        {fmt(v)} <span className="text-sm text-slate-400">{block.unit}</span>
      </div>
    </div>
  );
}

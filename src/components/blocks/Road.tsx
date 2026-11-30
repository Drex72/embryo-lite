"use client";
import { ev, fmt } from "@/lib/engine";
import type { RoadBlock, Values } from "@/lib/types";

const W = 640, H = 180, A = 120, B = 590; // road from stop A to stop B (svg x)
const ROAD = 112, WHEEL_Y = ROAD + 6;
const SKYLINE = [[20, 46], [62, 30], [150, 52], [205, 24], [300, 40], [360, 58], [430, 28], [500, 44], [560, 34], [610, 50]];

// A danfo driving between two bus stops. Everything is computed from the pack's params,
// so it moves in lockstep with the graph: same t, same velocity, same distance.
export default function Road({ block, values, highlight }: { block: RoadBlock; values: Values; highlight?: string }) {
  const len = Math.max(1e-9, ev(block.length, values));
  const pos = Math.min(len, Math.max(0, ev(block.pos, values) || 0));
  const v = ev(block.speed, values) || 0;
  const a = block.accel ? ev(block.accel, values) || 0 : 0;
  const unit = block.unit ?? "m";
  const sx = (m: number) => A + (m / len) * (B - A);
  const x = sx(pos);
  const spin = (pos * 45) % 360; // wheel angle follows distance, so it stops when the bus stops
  const braking = a < -1e-6 && v > 0.01;

  const step = [10, 20, 25, 50, 100, 200, 250, 500, 1000].find((s) => len / s <= 8) ?? 1000;
  const ticks = Array.from({ length: Math.floor(len / step) + 1 }, (_, i) => i * step);
  const stops: [number, string][] = [[0, "Stop A"], [len, "Stop B"]];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full select-none" role="img"
      aria-label={`Danfo at ${fmt(pos)} ${unit} of ${fmt(len)} ${unit}, moving at ${fmt(v)} ${unit}/s`}>
      <defs>
        <filter id="roadglow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {SKYLINE.map(([bx, bh], i) => (
        <rect key={i} x={bx} y={ROAD - 10 - bh} width={34} height={bh} rx={2} fill="var(--ink-grid)" />
      ))}

      <rect x={0} y={ROAD - 8} width={W} height={34} fill="var(--ink-track)" />
      <line x1={0} x2={W} y1={ROAD + 9} y2={ROAD + 9} stroke="var(--ink-tick)" strokeWidth={2} strokeDasharray="14 12" />

      {stops.map(([m, name]) => (
        <g key={name}>
          <line x1={sx(m)} x2={sx(m)} y1={ROAD - 8} y2={ROAD - 62} stroke="var(--ink-soft)" strokeWidth={2} />
          <rect x={sx(m) - 22} y={ROAD - 76} width={44} height={16} rx={3} fill="var(--c-green)" />
          <text x={sx(m)} y={ROAD - 64} fontSize={10} fill="#fff" textAnchor="middle" fontWeight={600}>{name}</text>
        </g>
      ))}

      {/* distance so far: same colour as the shaded area on the graph */}
      <g filter={highlight === "area" ? "url(#roadglow)" : undefined}>
        <rect x={A} y={ROAD + 32} width={Math.max(0, x - A)} height={6} rx={3} fill="var(--c-sky-2)" fillOpacity={0.75} />
        <text x={Math.max(A + 40, x)} y={ROAD + 56} fontSize={12} fill="var(--c-sky)" textAnchor="middle" className="tabular-nums">
          s = {fmt(pos)} {unit}
        </text>
      </g>
      {ticks.map((m) => (
        <g key={m}>
          <line x1={sx(m)} x2={sx(m)} y1={ROAD + 28} y2={ROAD + 31} stroke="var(--ink-tick)" />
          <text x={sx(m)} y={H - 4} fontSize={9} fill="var(--ink-tick)" textAnchor="middle">{m}</text>
        </g>
      ))}

      {/* the danfo: front bumper sits at x */}
      <g transform={`translate(${x - 96} 0)`} filter={highlight === "road" ? "url(#roadglow)" : undefined}>
        {v > 0.2 && [0, 10, 20].map((dy) => (
          <line key={dy} x1={-4} x2={-4 - v * 2.4} y1={ROAD - 36 + dy} y2={ROAD - 36 + dy}
            stroke="var(--ink-soft)" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
        ))}
        <rect x={0} y={ROAD - 50} width={96} height={48} rx={8} fill="var(--c-yellow)" />
        <rect x={0} y={ROAD - 22} width={96} height={5} fill="#1f2937" />
        <rect x={0} y={ROAD - 14} width={96} height={3} fill="#1f2937" />
        {[8, 30, 52].map((wx) => <rect key={wx} x={wx} y={ROAD - 44} width={18} height={14} rx={2} fill="#0b1220" opacity={0.75} />)}
        <path d={`M74 ${ROAD - 44} h14 a4 4 0 0 1 4 4 v12 h-18 z`} fill="#0b1220" opacity={0.75} />
        <rect x={92} y={ROAD - 12} width={4} height={6} rx={1} fill="#fde68a" />
        <rect x={0} y={ROAD - 13} width={4} height={8} rx={1} fill="var(--c-red)" opacity={braking ? 1 : 0.3}
          filter={braking ? "url(#roadglow)" : undefined} />
        {[22, 76].map((cx) => (
          <g key={cx} transform={`rotate(${spin} ${cx} ${WHEEL_Y})`}>
            <circle cx={cx} cy={WHEEL_Y} r={10} fill="#1f2937" />
            <circle cx={cx} cy={WHEEL_Y} r={4.5} fill="var(--ink-tick)" />
            <line x1={cx - 8} x2={cx + 8} y1={WHEEL_Y} y2={WHEEL_Y} stroke="var(--ink-tick)" strokeWidth={1.5} />
          </g>
        ))}
        <text x={48} y={ROAD - 58} fontSize={12} fill="var(--ink-strong)" textAnchor="middle" className="tabular-nums">
          v = {fmt(v)} {unit}/s{braking ? " · braking" : a > 1e-6 && v > 0 ? " · speeding up" : ""}
        </text>
      </g>
    </svg>
  );
}

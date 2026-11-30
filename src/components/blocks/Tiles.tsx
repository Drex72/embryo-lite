"use client";
import { ev, fmt } from "@/lib/engine";
import type { TilesBlock, Values } from "@/lib/types";

// Completing the square, literally: x² + bx becomes (x + b/2)² once the missing corner is added.
const U = 26, X = 7 * U, O = 50;
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function Tiles({ block, values, highlight }: { block: TilesBlock; values: Values; highlight?: string }) {
  const b = ev(block.b, values), c = ev(block.c, values), s = ev(block.stage, values);
  const h = (Math.abs(b) / 2) * U; // half of the b-strip, in px
  const sign = b < 0 ? "−" : "+";
  const half = Math.abs(b) / 2;
  const move = clamp(s - 1);
  // second half travels from the right side to the bottom
  const r2 = {
    x: lerp(O + X + h, O, move), y: lerp(O, O + X, move),
    w: lerp(h, X, move), hgt: lerp(X, h, move),
  };
  const glow = (id: string) => (highlight === id ? "url(#tglow)" : undefined);

  return (
    <svg viewBox="0 0 640 400" className="w-full select-none">
      <defs>
        <filter id="tglow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* x² square */}
      <g filter={glow("square")}>
        <rect x={O} y={O} width={X} height={X} fill="var(--tile-blue)" fillOpacity=".55" stroke="var(--tile-blue-edge)" strokeWidth="2" />
        <text x={O + X / 2} y={O + X / 2 + 8} fill="#fff" fontSize="24" textAnchor="middle">x²</text>
        <text x={O + X / 2} y={O - 10} fill="var(--tile-blue-edge)" fontSize="14" textAnchor="middle">x</text>
        <text x={O - 12} y={O + X / 2} fill="var(--tile-blue-edge)" fontSize="14" textAnchor="middle">x</text>
      </g>
      {/* first half of the bx strip (stays on the right) */}
      <g filter={glow("strip")}>
        <rect x={O + X} y={O} width={h} height={X} fill="var(--tile-green)" fillOpacity=".55" stroke="var(--tile-green-edge)" strokeWidth="2" />
        {h > 20 && <text x={O + X + h / 2} y={O + X / 2} fill="#fff" fontSize="13" textAnchor="middle">{fmt(half)}x</text>}
      </g>
      {/* second half (moves to the bottom) */}
      <g filter={glow("strip")}>
        <rect x={r2.x} y={r2.y} width={r2.w} height={r2.hgt} fill="var(--tile-green)" fillOpacity=".55" stroke="var(--tile-green-edge)" strokeWidth="2" />
        {h > 20 && <text x={r2.x + r2.w / 2} y={r2.y + r2.hgt / 2 + 5} fill="#fff" fontSize="13" textAnchor="middle">{fmt(half)}x</text>}
      </g>
      {/* divider showing bx split in half */}
      {s < 1.05 && <line x1={O + X + h} x2={O + X + h} y1={O} y2={O + X} stroke="#fff" strokeDasharray="5 4" opacity={clamp(s)} />}
      {/* the missing corner */}
      <g opacity={clamp(s - 2)} filter={glow("corner")}>
        <rect x={O + X} y={O + X} width={h} height={h} fill="var(--c-amber)" fillOpacity=".7" stroke="var(--c-amber-soft)" strokeWidth="2" strokeDasharray="6 3" />
        <text x={O + X + h + 10} y={O + X + h / 2 + 5} fill="var(--c-amber-soft)" fontSize="14">
          missing piece ({fmt(half)})² = {fmt(half * half)}
        </text>
      </g>
      <text x={O} y={384} fill="var(--ink-label)" fontSize="16">
        x² {sign} {fmt(Math.abs(b))}x {c >= 0 ? "+" : "−"} {fmt(Math.abs(c))} = (x {sign} {fmt(half)})² − {fmt(half * half)} {c >= 0 ? "+" : "−"} {fmt(Math.abs(c))}
      </text>
    </svg>
  );
}

"use client";
import { useRef } from "react";
import { ev, fmt } from "@/lib/engine";
import type { GeoBlock, Params, Values } from "@/lib/types";

const W = 640, P = 28, DEG = 180 / Math.PI;
type V2 = { x: number; y: number };
const unit = (a: V2, b: V2) => { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1; return { x: dx / l, y: dy / l }; };

// Geometry diagram: triangles, bearings, circles. Every point is a formula of the params,
// so sides and angles are measured from the drawing itself and always agree with the readouts.
export default function Geo({ block, values, params, setValue, highlight }: {
  block: GeoBlock; values: Values; params: Params; highlight?: string; setValue: (name: string, v: number) => void;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const [x0, x1, y0, y1] = block.view;
  const s = (W - 2 * P) / (x1 - x0), H = (y1 - y0) * s + 2 * P;
  const sx = (x: number) => P + (x - x0) * s, sy = (y: number) => H - P - (y - y0) * s;
  const pts = Object.fromEntries(block.points.map((p) => [p.id, { x: ev(p.x, values), y: ev(p.y, values) }]));
  const glow = (id?: string) => (id && highlight === id ? "url(#geoglow)" : undefined);

  const dragPt = block.points.find((p) => p.drag);
  const drag = (e: React.PointerEvent) => {
    if (!dragPt?.drag || !svg.current || !(e.buttons & 1)) return;
    const r = svg.current.getBoundingClientRect(), k = W / r.width;
    const wx = x0 + ((e.clientX - r.left) * k - P) / s, wy = y0 + (H - P - (e.clientY - r.top) * k) / s;
    const { param, around } = dragPt.drag, p = params[param], c = around && pts[around];
    const raw = c ? (Math.atan2(wy - c.y, wx - c.x) * DEG + 360) % 360 : wx;
    setValue(param, Math.min(p.max, Math.max(p.min, Math.round(raw / p.step) * p.step)));
  };

  return (
    <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="max-h-[480px] w-full touch-none select-none" role="img"
      aria-label="Geometry diagram" onPointerDown={drag} onPointerMove={drag}>
      <defs>
        <filter id="geoglow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <marker id="geoarrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0L10,5L0,10z" fill="var(--ink-soft)" />
        </marker>
      </defs>

      {block.shapes.map((sh, i) => {
        if (sh.kind === "poly") {
          const d = sh.pts.map((id, k) => `${k ? "L" : "M"}${sx(pts[id].x)},${sy(pts[id].y)}`).join("") + "Z";
          return <path key={i} d={d} fill={sh.color ?? "var(--c-sky)"} fillOpacity={0.12} filter={glow(sh.id)} />;
        }
        if (sh.kind === "circle") {
          const c = pts[sh.c];
          return <circle key={i} cx={sx(c.x)} cy={sy(c.y)} r={ev(sh.r, values) * s} fill="none" stroke={sh.color ?? "var(--ink-soft)"} strokeWidth={2} filter={glow(sh.id)} />;
        }
        if (sh.kind === "seg") {
          const a = pts[sh.from], b = pts[sh.to], col = sh.color ?? "var(--c-sky)";
          const len = Math.hypot(b.x - a.x, b.y - a.y), u = unit(a, b);
          const mx = (sx(a.x) + sx(b.x)) / 2 + u.y * 14, my = (sy(a.y) + sy(b.y)) / 2 + u.x * 14; // offset off the line
          const text = [sh.label, sh.len ? `${fmt(len)}${sh.unit ?? ""}` : ""].filter(Boolean).join(" = ");
          return (
            <g key={i} filter={glow(sh.id)}>
              <line x1={sx(a.x)} y1={sy(a.y)} x2={sx(b.x)} y2={sy(b.y)} stroke={col} strokeWidth={sh.arrow ? 1.5 : 3}
                strokeDasharray={sh.dash ? "7 6" : undefined} strokeLinecap="round" markerEnd={sh.arrow ? "url(#geoarrow)" : undefined} />
              {text && <text x={mx} y={my + 4} fill={col} fontSize={13} className="tabular-nums"
                textAnchor={Math.abs(u.y) > 0.8 ? (u.y > 0 ? "start" : "end") : "middle"}>{text}</text>}
            </g>
          );
        }
        // angle
        const v = pts[sh.at], u = unit(v, pts[sh.from]), w = unit(v, pts[sh.to]);
        const r = sh.r ?? 30, col = sh.color ?? "var(--c-yellow)";
        let val: number, mid: V2, sweep: number, large = 0;
        if (sh.cw) {
          const tu = Math.atan2(u.y, u.x), tw = Math.atan2(w.y, w.x);
          val = (((tu - tw) * DEG) % 360 + 360) % 360;
          const tm = tu - val / 2 / DEG;
          mid = { x: Math.cos(tm), y: Math.sin(tm) };
          sweep = 1; large = val > 180 ? 1 : 0;
        } else {
          val = Math.acos(Math.max(-1, Math.min(1, u.x * w.x + u.y * w.y))) * DEG;
          const m = { x: u.x + w.x, y: u.y + w.y }, ml = Math.hypot(m.x, m.y);
          mid = ml > 1e-6 ? { x: m.x / ml, y: m.y / ml } : { x: -u.y, y: u.x };
          sweep = u.x * -w.y - -u.y * w.x > 0 ? 1 : 0; // cross product in screen space (y down)
        }
        const px = (d: V2, k: number) => `${sx(v.x) + d.x * k},${sy(v.y) - d.y * k}`;
        const right = !sh.cw && Math.abs(val - 90) < 0.3;
        const shape = right
          ? `M${px(u, 14)}L${sx(v.x) + (u.x + w.x) * 14},${sy(v.y) - (u.y + w.y) * 14}L${px(w, 14)}`
          : `M${px(u, r)}A${r},${r} 0 ${large} ${sweep} ${px(w, r)}`;
        const label = `${sh.label ?? ""}${sh.cw ? String(Math.round(val)).padStart(3, "0") : fmt(val, 1)}°`;
        return (
          <g key={i} filter={glow(sh.id)}>
            <path d={shape} fill="none" stroke={col} strokeWidth={2} />
            <text x={sx(v.x) + mid.x * (r + 22)} y={sy(v.y) - mid.y * (r + 22) + 4} fill={col} fontSize={13} textAnchor="middle" className="tabular-nums">{label}</text>
          </g>
        );
      })}

      {block.points.map((p) => {
        const q = pts[p.id];
        if (!Number.isFinite(q.x) || !Number.isFinite(q.y)) return null;
        return (
          <g key={p.id} filter={glow(p.id)} className={p.drag ? "cursor-grab" : undefined}>
            {!p.hidden && (p.drag
              ? <circle cx={sx(q.x)} cy={sy(q.y)} r={9} fill="var(--ink-pop)" stroke="var(--ink-deep)" strokeWidth={3} />
              : <circle cx={sx(q.x)} cy={sy(q.y)} r={4.5} fill="var(--ink-strong)" />)}
            {p.label && <text x={sx(q.x) + (p.hidden ? 0 : 10)} y={sy(q.y) - (p.hidden ? 6 : 10)} fill="var(--ink-strong)" fontSize={14} fontWeight={600}
              textAnchor={p.hidden ? "middle" : "start"}>{p.label}</text>}
          </g>
        );
      })}
    </svg>
  );
}

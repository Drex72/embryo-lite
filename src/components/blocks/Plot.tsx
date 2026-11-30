"use client";
import { useRef } from "react";
import { ev, fmt, slopeAt } from "@/lib/engine";
import type { Params, PlotBlock, Values } from "@/lib/types";

const W = 640, H = 400, P = 40;

function niceStep(range: number) {
  const raw = range / 10, p = 10 ** Math.floor(Math.log10(raw)), n = raw / p;
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * p;
}

export default function Plot({ block, values, params, setValue, highlight }: {
  block: PlotBlock; values: Values; params: Params; highlight?: string;
  setValue: (name: string, v: number) => void;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const [x0, x1] = block.x, [y0, y1] = block.y;
  const sx = (x: number) => P + ((x - x0) / (x1 - x0)) * (W - 2 * P);
  const sy = (y: number) => H - P - ((y - y0) / (y1 - y0)) * (H - 2 * P);
  const f = (i: number, x: number) => ev(block.curves[i].expr, { ...values, x });
  const glow = (id: string) => (highlight === id ? "url(#glow)" : undefined);

  const traceX = block.trace ? ev(block.trace, values) : x1;
  const path = (i: number, end = x1) => {
    let d = "", pen = false;
    const xe = Math.min(x1, Math.max(x0, end));
    for (let k = 0; k <= 300; k++) {
      const x = x0 + ((xe - x0) * k) / 300, y = f(i, x);
      const ok = Number.isFinite(y) && y > y0 - (y1 - y0) && y < y1 + (y1 - y0);
      d += ok ? `${pen ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}` : "";
      pen = ok;
    }
    return d;
  };

  const line = (x: number, y: number, m: number) =>
    `M${sx(x0)},${sy(y + m * (x0 - x))}L${sx(x1)},${sy(y + m * (x1 - x))}`;

  const pt = block.point && { x: ev(block.point.x, values) };
  const ptY = pt && f(block.point!.curve, pt.x);

  const drag = (e: React.PointerEvent) => {
    const name = block.point?.drag;
    if (!name || !svg.current || !(e.buttons & 1)) return;
    const r = svg.current.getBoundingClientRect();
    const x = x0 + (((e.clientX - r.left) * (W / r.width) - P) / (W - 2 * P)) * (x1 - x0);
    const p = params[name];
    const snapped = Math.round(x / p.step) * p.step;
    setValue(name, Math.min(p.max, Math.max(p.min, snapped)));
  };

  const gx = niceStep(x1 - x0), gy = niceStep(y1 - y0);
  const ticks = (a: number, b: number, s: number) => {
    const out: number[] = [];
    for (let t = Math.ceil(a / s) * s; t <= b + 1e-9; t += s) out.push(Number(t.toFixed(6)));
    return out;
  };

  let tangent = null, secant = null;
  if (block.tangent) {
    const x = ev(block.tangent.x, values), y = f(block.tangent.curve, x);
    const m = slopeAt(block.curves[block.tangent.curve].expr, values, x);
    tangent = { d: line(x, y, m), m, x, y };
  }
  if (block.secant) {
    const xa = ev(block.secant.x, values), h = ev(block.secant.h, values);
    const ya = f(block.secant.curve, xa), yb = f(block.secant.curve, xa + h);
    const m = (yb - ya) / h;
    secant = { d: line(xa, ya, m), m, xb: xa + h, yb };
  }

  let area = null;
  if (block.area) {
    const { curve } = block.area;
    const a = ev(block.area.from, values), b = ev(block.area.to, values);
    let d = `M${sx(a)},${sy(0)}`;
    for (let k = 0; k <= 120; k++) { const x = a + ((b - a) * k) / 120; d += `L${sx(x)},${sy(f(curve, x))}`; }
    d += `L${sx(b)},${sy(0)}Z`;
    const n = block.area.n ? Math.max(1, Math.round(ev(block.area.n, values))) : 0, w = (b - a) / (n || 1);
    const rects = Array.from({ length: n }, (_, i) => ({ x: a + i * w, y: f(curve, a + (i + 0.5) * w) }));
    area = { d, rects, w, total: rects.reduce((s, r) => s + r.y * w, 0) };
  }

  return (
    <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="w-full touch-none select-none"
      onPointerDown={drag} onPointerMove={drag}>
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {ticks(x0, x1, gx).map((t) => (
        <g key={"x" + t}>
          <line x1={sx(t)} x2={sx(t)} y1={P} y2={H - P} stroke="var(--ink-grid)" />
          <text x={sx(t)} y={H - P + 16} fill="var(--ink-tick)" fontSize="11" textAnchor="middle">{t}</text>
        </g>
      ))}
      {ticks(y0, y1, gy).map((t) => (
        <g key={"y" + t}>
          <line x1={P} x2={W - P} y1={sy(t)} y2={sy(t)} stroke="var(--ink-grid)" />
          <text x={P - 6} y={sy(t) + 4} fill="var(--ink-tick)" fontSize="11" textAnchor="end">{t}</text>
        </g>
      ))}
      {x0 <= 0 && x1 >= 0 && <line x1={sx(0)} x2={sx(0)} y1={P} y2={H - P} stroke="var(--ink-axis)" />}
      {y0 <= 0 && y1 >= 0 && <line x1={P} x2={W - P} y1={sy(0)} y2={sy(0)} stroke="var(--ink-axis)" />}
      {block.xLabel && <text x={W - P} y={H - 8} fill="var(--ink-soft)" fontSize="12" textAnchor="end">{block.xLabel}</text>}
      {block.yLabel && <text x={P} y={P - 12} fill="var(--ink-soft)" fontSize="12">{block.yLabel}</text>}

      {area && (
        <g>
          <path d={area.d} fill="var(--c-sky-2)" fillOpacity="0.18" filter={glow("area")} />
          <g filter={glow("rects")}>
            {area.rects.map((r, i) => (
              <rect key={i} x={sx(r.x)} width={sx(r.x + area.w) - sx(r.x)}
                y={Math.min(sy(r.y), sy(0))} height={Math.abs(sy(0) - sy(r.y))}
                fill="var(--c-amber)" fillOpacity="0.35" stroke="var(--c-amber)" strokeWidth="1" />
            ))}
          </g>
          {area.rects.length > 0 && (
            <text x={P + 8} y={P + 16} fill="var(--c-amber)" fontSize="13">
              {area.rects.length} rectangle{area.rects.length > 1 ? "s" : ""} ≈ {fmt(area.total)}
            </text>
          )}
        </g>
      )}

      {block.curves.map((c, i) => (
        <g key={i} filter={glow("curve")}>
          {block.trace && <path d={path(i)} fill="none" stroke={c.color} strokeWidth="2" strokeOpacity="0.18" strokeDasharray="4 5" />}
          <path d={path(i, traceX)} fill="none" stroke={c.color} strokeWidth="3" />
          <text x={W - P - 4} y={P + 16 + i * 16} fill={c.color} fontSize="13" textAnchor="end">{c.label}</text>
        </g>
      ))}

      {secant && (
        <g filter={glow("secant")}>
          <path d={secant.d} stroke="var(--c-pink)" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx={sx(secant.xb)} cy={sy(secant.yb)} r="6" fill="var(--c-pink)" />
          <text x={sx(secant.xb) + 8} y={sy(secant.yb) - 8} fill="var(--c-pink)" fontSize="12">
            secant slope {fmt(secant.m)}
          </text>
        </g>
      )}
      {tangent && (
        <g filter={glow("tangent")}>
          <path d={tangent.d} stroke="var(--c-yellow)" strokeWidth="2.5" />
          <text x={sx(tangent.x) + 10} y={sy(tangent.y) + 22} fill="var(--c-yellow)" fontSize="12">
            tangent slope {fmt(tangent.m)}
          </text>
        </g>
      )}
      {block.markers?.map((m) => {
        const mx = ev(m.x, values), my = ev(m.y, values);
        if (!Number.isFinite(mx) || !Number.isFinite(my)) return null; // e.g. parallel lines never meet
        return (
          <g key={m.id} filter={glow(m.id)}>
            <circle cx={sx(mx)} cy={sy(my)} r="6" fill="var(--c-green)" />
            <text x={sx(mx) + 8} y={sy(my) + 18} fill="var(--c-green)" fontSize="12">
              {m.label} ({fmt(mx)}, {fmt(my)})
            </text>
          </g>
        );
      })}
      {pt && ptY !== undefined && Number.isFinite(ptY) && (
        <g filter={glow("point")} className={block.point?.drag ? "cursor-grab" : ""}>
          <circle cx={sx(pt.x)} cy={sy(ptY)} r="9" fill="var(--ink-pop)" stroke="var(--ink-deep)" strokeWidth="3" />
          {block.point?.label && (
            <text x={sx(pt.x) - 10} y={sy(ptY) - 14} fill="var(--ink-pop)" fontSize="12" textAnchor="end">
              {block.point.label} = {fmt(pt.x)}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}

"use client";
import { ev, fmt, slopeAt } from "@/lib/engine";
import type { ReadoutsBlock, Values } from "@/lib/types";

export default function Readouts({ block, values }: { block: ReadoutsBlock; values: Values }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {block.items.map((it) => {
        const v = "expr" in it ? ev(it.expr, values) : slopeAt(it.slopeOf, values, ev(it.at, values));
        return (
          <div key={it.label} className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2">
            <div className="text-xs text-slate-400">{it.label}</div>
            <div className="text-lg font-semibold tabular-nums text-slate-100">{fmt(v)}</div>
          </div>
        );
      })}
    </div>
  );
}

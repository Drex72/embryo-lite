"use client";
import type { Block, Pack, Values } from "@/lib/types";
import { fmt } from "@/lib/engine";
import Plot from "./blocks/Plot";
import Tiles from "./blocks/Tiles";
import Sequence from "./blocks/Sequence";
import Gauge from "./blocks/Gauge";
import Readouts from "./blocks/Readouts";
import Road from "./blocks/Road";
import Geo from "./blocks/Geo";

type Props = { pack: Pack; values: Values; setValue: (name: string, v: number) => void; highlight?: string };

const isBig = (b: Block) => b.type === "road" || b.type === "geo" || b.type === "plot" || b.type === "tiles" || b.type === "sequence";

function render(b: Block, i: number, { pack, values, setValue, highlight }: Props) {
  switch (b.type) {
    case "plot": return <Plot key={i} block={b} values={values} params={pack.params} setValue={setValue} highlight={highlight} />;
    case "tiles": return <Tiles key={i} block={b} values={values} highlight={highlight} />;
    case "sequence": return <Sequence key={i} block={b} values={values} highlight={highlight} />;
    case "gauge": return <Gauge key={i} block={b} values={values} />;
    case "readouts": return <Readouts key={i} block={b} values={values} />;
    case "road": return <Road key={i} block={b} values={values} highlight={highlight} />;
    case "geo": return <Geo key={i} block={b} values={values} params={pack.params} setValue={setValue} highlight={highlight} />;
  }
}

export default function Scene(props: Props) {
  const big = props.pack.blocks.filter(isBig);
  const small = props.pack.blocks.filter((b) => !isBig(b));
  return (
    <div className="space-y-3">
      <div className={`grid gap-3 ${big.length > 1 ? "2xl:grid-cols-2" : ""}`}>
        {big.map((b, i) => (
          <div key={i} className={`rounded-2xl border border-slate-800 bg-slate-900/40 p-2 ${b.type === "road" ? "2xl:col-span-2" : ""}`}>{render(b, i, props)}</div>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        {small.map((b, i) => <div key={i} className={small.length === 1 ? "md:col-span-2" : ""}>{render(b, i, props)}</div>)}
      </div>
    </div>
  );
}

export function Sliders({ pack, values, setValue }: Props) {
  return (
    <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
      {Object.entries(pack.params).map(([k, p]) => (
        <label key={k} className="block">
          <div className="mb-1 flex justify-between text-xs text-slate-400">
            <span>{p.label}</span>
            <span className="tabular-nums text-slate-200">{fmt(values[k])}</span>
          </div>
          <input type="range" min={p.min} max={p.max} step={p.step} value={values[k]}
            onChange={(e) => setValue(k, Number(e.target.value))} className="w-full accent-sky-400" />
        </label>
      ))}
    </div>
  );
}

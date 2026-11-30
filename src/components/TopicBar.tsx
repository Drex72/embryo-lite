"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CaretDown, CaretRight, CalendarBlank, Check } from "@phosphor-icons/react";
import { scenes, topics, type Topic } from "@/packs/topics";
import type { Level, Pack } from "@/lib/types";
import { WaecTag } from "./Schedule";

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;
const short = (s: Pack["subject"]) => (s === "Mathematics" ? "Maths" : "Further Maths");

// Workspace header: back to the scheme, a topic switcher (both tracks, by week), and this week's scenes as tabs.
export default function TopicBar({ topic, pack, level, onPick, onHome }: {
  topic: Topic; pack: Pack; level: Level; onPick: (t: Topic, p: Pack) => void; onHome: () => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const tabs = scenes(topic);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", close); window.addEventListener("keydown", close);
    return () => { window.removeEventListener("mousedown", close); window.removeEventListener("keydown", close); };
  }, [open]);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-800 px-5 py-2">
      <button onClick={onHome} className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-slate-400 transition-colors hover:text-slate-100">
        <CalendarBlank size={16} /> Scheme · {level}
      </button>
      <CaretRight size={12} className="text-slate-400" />

      <div ref={box} className="relative">
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="listbox"
          className="inline-flex max-w-[22rem] items-center gap-2 rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-50 transition hover:bg-slate-800 active:scale-[0.98]">
          <span className="whitespace-nowrap font-mono text-xs text-slate-400">{short(topic.subject)} wk {topic.week}</span>
          <span className="truncate font-medium">{topic.title}</span>
          <CaretDown size={14} className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div role="listbox" aria-label="Switch topic"
              initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4 }} transition={spring}
              className="absolute left-0 top-full z-30 mt-2 grid max-h-[70dvh] w-[min(42rem,90vw)] origin-top-left gap-2 overflow-y-auto rounded-xl border border-slate-700 bg-slate-900 p-2 shadow-[0_20px_40px_-15px_rgba(2,6,23,0.6)] md:grid-cols-2">
              {(["Mathematics", "Further Mathematics"] as const).map((s) => (
                <div key={s}>
                  <div className="px-2.5 pb-1 pt-1 text-xs text-slate-400">{short(s)}</div>
                  {topics.filter((t) => t.subject === s).map((t) => {
                    const first = scenes(t)[0];
                    return (
                      <button key={t.id} role="option" aria-selected={t.id === topic.id} disabled={!first}
                        onClick={() => { setOpen(false); if (first && t.id !== topic.id) onPick(t, first); }}
                        className="flex w-full items-center gap-3 rounded-lg px-2.5 py-1.5 text-left transition-colors enabled:hover:bg-slate-800 disabled:cursor-default">
                        <span className="w-7 font-mono text-xs text-slate-400">{t.week}</span>
                        <span className={`flex-1 text-sm leading-snug ${first ? "text-slate-100" : "text-slate-400"}`}>{t.title}</span>
                        {t.id === topic.id ? <Check size={14} className="text-sky-400" />
                          : <span className="font-mono text-[11px] text-slate-400">{scenes(t).length || "–"}</span>}
                      </button>
                    );
                  })}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex min-w-0 flex-1 gap-1 overflow-x-auto" aria-label="Subtopics">
        {tabs.map((p, i) => {
          const area = topic.areas.find((x) => x.pack === p.id)!;
          return (
            <button key={p.id} onClick={() => p.id !== pack.id && onPick(topic, p)} aria-current={p.id === pack.id ? "page" : undefined}
              className={`relative inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors ${p.id === pack.id ? "text-slate-50" : "text-slate-400 hover:text-slate-200"}`}>
              {p.id === pack.id && <motion.span layoutId="subtopic-tab" transition={spring} className="absolute inset-0 rounded-lg bg-slate-800" />}
              <span className="relative font-mono text-xs text-slate-400">{i + 1}</span>
              <span className="relative whitespace-nowrap">{area.title}</span>
              {area.waec && <span className="relative"><WaecTag /></span>}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

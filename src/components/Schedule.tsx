"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ClipboardText, Play } from "@phosphor-icons/react";
import { BASELINE_KEY } from "./Quiz";
import { scenes, topics, type Topic } from "@/packs/topics";
import { packById } from "@/packs";
import type { Level, Pack } from "@/lib/types";

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;
const WEEKS = Array.from({ length: 12 }, (_, i) => i + 1);
type Subject = "all" | Pack["subject"];
const LEVEL_FOCUS: Record<Level, string> = {
  SS1: "Foundations: definitions, worked examples and simple one-step questions.",
  SS2: "Core methods: multi-step problems and word problems.",
  SS3: "Exam depth: WAEC/NECO-style structured and timed questions.",
};
const short = (s: Pack["subject"]) => (s === "Mathematics" ? "Maths" : "Further Maths");

// Home: the Academic Clinic 12-week scheme. Every class sits the same weekly topics.
type Baseline = { date: string; correct: number; total: number; slips: number; gaps: string[] };
const readBaseline = (): Baseline | null => { try { return JSON.parse(localStorage.getItem(BASELINE_KEY) ?? "null"); } catch { return null; } };

export default function Schedule({ level, setLevel, onOpen, onQuiz }: {
  level: Level; setLevel: (l: Level) => void; onOpen: (t: Topic, p: Pack) => void; onQuiz: () => void;
}) {
  const [subject, setSubject] = useState<Subject>("all");
  const [last] = useState(readBaseline);
  const shown = topics.filter((t) => subject === "all" || t.subject === subject);
  const live = shown.reduce((n, t) => n + scenes(t).length, 0);
  const waec = shown.reduce((n, t) => n + t.areas.filter((x) => x.waec).length, 0);

  return (
    <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-6 py-8 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-8 lg:self-start">
        <div className="text-xs text-slate-400">Academic Clinic · Unified Senior Secondary Programme</div>
        <h1 className="mt-2 text-3xl font-semibold leading-none tracking-tighter text-balance text-slate-50">12-week scheme of work</h1>
        <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-slate-400">
          SS1, SS2 and SS3 sit the same weekly topics. Your class sets the depth of notes and the co-teacher&apos;s explanations.
        </p>

        <div className="mt-8 space-y-5">
          <Segmented label="Class" value={level} options={["SS1", "SS2", "SS3"]} onChange={setLevel} id="cls" />
          <Segmented label="Subject" value={subject} id="subj" onChange={setSubject}
            options={["all", "Mathematics", "Further Mathematics"]}
            names={{ all: "Both", Mathematics: "Maths", "Further Mathematics": "Further Maths" }} />
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800">
          {[["Topics", shown.length], ["Scenes", live], ["WAEC", waec]].map(([k, v]) => (
            <div key={k} className="bg-slate-950 p-4"><dt className="whitespace-nowrap text-xs text-slate-400">{k}</dt><dd className="mt-1 font-mono text-2xl text-slate-50">{v}</dd></div>
          ))}
        </dl>
        <p className="mt-3 flex items-center gap-2 text-xs text-slate-400"><WaecTag /> on WAEC&apos;s most repeated list</p>

        <div className="mt-8 rounded-xl border border-slate-800 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-100"><ClipboardText size={16} className="text-amber-300" /> Baseline check</div>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            {last ? `Last taken ${new Date(last.date).toLocaleDateString("en-NG")}: ${last.correct}/${last.total} correct, ${last.slips} slips, ${last.gaps.length} topics to revisit.`
              : "10 questions from Isola's syllabus. Take it before Week 1 teaching."}
          </p>
          <button onClick={onQuiz} className="mt-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-100 transition hover:bg-slate-800 active:scale-[0.97]">
            {last ? "Take it again" : "Start baseline check"} <ArrowRight size={14} />
          </button>
        </div>
      </aside>

      <ol className="relative border-l border-slate-800">
        {WEEKS.map((w, wi) => {
          const week = shown.filter((t) => t.week === w);
          const exam = week.find((t) => t.assessment)?.assessment;
          return (
            <motion.li key={`${subject}-${w}`} className="relative pb-8 pl-8 last:pb-0"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.03 * wi }}>
              <span className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${exam ? "bg-amber-400" : "bg-sky-400"}`} />
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-sm text-slate-400">Week {String(w).padStart(2, "0")}</span>
                {exam && <span className="whitespace-nowrap rounded-full border border-amber-500/40 px-2 py-0.5 text-[11px] text-amber-300">{exam}</span>}
                {w === 1 && (
                  <button onClick={onQuiz} className="inline-flex items-center gap-1 whitespace-nowrap text-xs text-sky-300 transition-colors hover:text-sky-200">
                    Take the baseline check <ArrowRight size={12} />
                  </button>
                )}
              </div>
              <div className={`mt-3 grid gap-3 ${week.length > 1 ? "xl:grid-cols-2" : ""}`}>
                {week.map((t) => <TopicCard key={t.id} t={t} level={level} onOpen={onOpen} />)}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

function TopicCard({ t, level, onOpen }: { t: Topic; level: Level; onOpen: (t: Topic, p: Pack) => void }) {
  const first = scenes(t)[0];
  // Same topic for every class; what changes is the focus. Taken from the first scene's notes when there is one.
  const focus = first?.levelNotes[level] ?? LEVEL_FOCUS[level];
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition-colors hover:border-slate-700">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs text-slate-400">{short(t.subject)}</div>
          <h2 className="mt-0.5 text-lg font-semibold leading-snug tracking-tight text-slate-50">{t.title}</h2>
        </div>
        {first && (
          <button onClick={() => onOpen(t, first)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-sky-400 active:scale-[0.97]">
            Open <ArrowRight size={14} weight="bold" />
          </button>
        )}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p key={level} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={spring}
          className="mt-3 text-sm leading-relaxed text-slate-300">
          <span className="font-medium text-sky-300">{level} focus: </span>{focus}
        </motion.p>
      </AnimatePresence>
      <ul className="mt-4 divide-y divide-slate-800 border-t border-slate-800">
        {t.areas.map((x) => {
          const p = x.pack ? packById(x.pack) : undefined;
          const body = (
            <>
              <span className="flex-1">{x.title}</span>
              {x.waec && <WaecTag />}
              {p ? <Play size={14} weight="fill" className="text-sky-400" /> : <span className="shrink-0 whitespace-nowrap text-[11px] text-slate-400">no scene yet</span>}
            </>
          );
          return (
            <li key={x.title}>
              {p ? (
                <button onClick={() => onOpen(t, p)} className="flex w-full items-center gap-3 py-2.5 text-left text-sm text-slate-100 transition-colors hover:text-sky-300">{body}</button>
              ) : (
                <div className="flex items-center gap-3 py-2.5 text-sm text-slate-400">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export function WaecTag() {
  return <span className="shrink-0 whitespace-nowrap rounded border border-emerald-500/40 px-1.5 py-px font-mono text-[10px] tracking-wide text-emerald-300">WAEC</span>;
}

function Segmented<T extends string>({ label, value, options, onChange, names, id }: {
  label: string; value: T; options: T[]; onChange: (v: T) => void; names?: Record<string, string>; id: string;
}) {
  return (
    <div>
      <div className="mb-2 text-xs text-slate-400">{label}</div>
      <div className="flex rounded-xl border border-slate-800 p-1" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button key={o} role="radio" aria-checked={value === o} onClick={() => onChange(o)}
            className={`relative flex-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-sm transition-colors sm:px-3 ${value === o ? "text-slate-50" : "text-slate-400 hover:text-slate-200"}`}>
            {value === o && <motion.span layoutId={`seg-${id}`} transition={spring} className="absolute inset-0 rounded-lg bg-slate-800" />}
            <span className="relative">{names?.[o] ?? o}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

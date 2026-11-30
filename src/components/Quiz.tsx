"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, CheckCircle, Copy, Warning, X, XCircle } from "@phosphor-icons/react";
import { baseline, SECTIONS, type Question } from "@/quiz/baseline";
import { isCorrect } from "@/lib/check";
import { scenes, topicById, type Topic } from "@/packs/topics";
import type { Pack } from "@/lib/types";
import { Rich } from "./Tex";

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;
type Section = keyof typeof SECTIONS;
type Stage = "intro" | "questions" | "review" | "results";
const key = (q: Question, i: number) => `${q.id}.${i}`;
export const BASELINE_KEY = "embryo.baseline";

// Week 1 diagnostic: students type final answers, the app marks them, then each wrong answer is
// sorted into "careless slip" (knew the method) or "knowledge gap" (didn't), as Isola's syllabus asks.
export default function Quiz({ onOpen, onHome }: { onOpen: (t: Topic, p: Pack) => void; onHome: () => void }) {
  const [stage, setStage] = useState<Stage>("intro");
  const [sections, setSections] = useState<Section[]>(["A", "B"]);
  const [name, setName] = useState("");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [knew, setKnew] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const qs = baseline.filter((q) => sections.includes(q.section));
  const parts = qs.flatMap((q) => q.parts.map((p, i) => ({ q, p, k: key(q, i), ok: isCorrect(answers[key(q, i)] ?? "", p.check) })));
  const wrongTyped = parts.filter((x) => !x.ok && (answers[x.k] ?? "").trim());
  const verdict = (x: (typeof parts)[number]) => (x.ok ? "correct" : (answers[x.k] ?? "").trim() && knew[x.k] ? "slip" : "gap");
  const gaps = parts.filter((x) => verdict(x) === "gap"), slips = parts.filter((x) => verdict(x) === "slip");
  const gapTopics = [...new Set(gaps.map((x) => x.p.topic))].map(topicById).filter((t): t is Topic => !!t).sort((a, b) => a.week - b.week);
  const advice = gaps.length >= 4 ? "Refer for extra coaching before Week 2."
    : slips.length >= 3 ? "Mostly careless slips: slow down and check each line of working."
    : "Ready for more challenging exercises.";

  const finish = () => {
    setStage("results");
    try {
      localStorage.setItem(BASELINE_KEY, JSON.stringify({
        date: new Date().toISOString(), name, correct: parts.length - gaps.length - slips.length, total: parts.length,
        slips: slips.length, gaps: gapTopics.map((t) => t.id),
      }));
    } catch { /* private mode: result just isn't remembered */ }
  };

  const summary = () => [
    `Embryo baseline check${name ? ` · ${name}` : ""} · ${new Date().toLocaleDateString("en-NG")}`,
    ...sections.map((s) => { const xs = parts.filter((x) => x.q.section === s); return `${SECTIONS[s].title}: ${xs.filter((x) => x.ok).length}/${xs.length} correct`; }),
    `Careless slips: ${slips.length} · Knowledge gaps: ${gaps.length}`,
    gapTopics.length ? `Start with: ${gapTopics.map((t) => `Week ${t.week} ${t.title}`).join("; ")}` : "No knowledge gaps found.",
    advice,
  ].join("\n");

  const q = qs[idx];
  const input = "w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none transition-colors placeholder:text-slate-400 focus:border-sky-500";
  const primary = "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400 active:scale-[0.97] disabled:opacity-50";
  const ghost = "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 active:scale-[0.97] disabled:opacity-40";

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-8">
      <button onClick={onHome} className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-slate-100">
        <ArrowLeft size={14} /> Scheme of work
      </button>
      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <motion.section key="intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring}>
            <div className="text-xs text-slate-400">Week 1 · Diagnostic assessment</div>
            <h1 className="mt-2 text-4xl font-semibold leading-none tracking-tighter text-slate-50">Baseline check</h1>
            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-slate-400">
              Taken before any teaching, so your teacher can tell what you haven&apos;t learnt yet from what you know but slipped on.
              Work on paper and type only your final answers. Leave a box empty if you don&apos;t know it.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="text-slate-300">Your name <span className="text-slate-400">(optional)</span></span>
                <input value={name} onChange={(e) => setName(e.target.value)} className={input} placeholder="e.g. Tolu Adeyemi" />
              </label>
              <fieldset className="grid gap-2 text-sm">
                <legend className="mb-2 text-slate-300">Sections</legend>
                {(Object.keys(SECTIONS) as Section[]).map((s) => (
                  <label key={s} className="flex items-center gap-3 whitespace-nowrap text-slate-200">
                    <input type="checkbox" className="accent-sky-400" checked={sections.includes(s)}
                      onChange={(e) => setSections(e.target.checked ? ([...sections, s].sort() as Section[]) : sections.filter((x) => x !== s))} />
                    {SECTIONS[s].title} <span className="font-mono text-xs text-slate-400">5 Qs · {SECTIONS[s].minutes} min</span>
                  </label>
                ))}
              </fieldset>
            </div>
            <button disabled={!sections.length} onClick={() => { setIdx(0); setStage("questions"); }} className={`${primary} mt-8`}>
              Start <ArrowRight size={14} weight="bold" />
            </button>
          </motion.section>
        )}

        {stage === "questions" && q && (
          <motion.section key={q.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={spring}>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="whitespace-nowrap">{SECTIONS[q.section].title} · Question {q.id}</span>
              <span className="font-mono">{idx + 1} / {qs.length}</span>
            </div>
            <div className="mt-2 flex gap-1">
              {qs.map((x, i) => <span key={x.id} className={`h-1 flex-1 rounded-full ${i <= idx ? "bg-sky-400" : "bg-slate-800"}`} />)}
            </div>
            <div className="mt-6 text-lg leading-relaxed text-slate-50"><Rich text={q.prompt} /></div>
            <div className="mt-6 grid gap-4">
              {q.parts.map((p, i) => (
                <label key={i} className="grid gap-2 text-sm">
                  <span className="text-slate-300">{p.label}</span>
                  <input value={answers[key(q, i)] ?? ""} onChange={(e) => setAnswers({ ...answers, [key(q, i)]: e.target.value })}
                    className={input} placeholder={p.hint ?? "Your answer"} autoComplete="off" />
                </label>
              ))}
            </div>
            <div className="mt-8 flex justify-between">
              <button disabled={idx === 0} onClick={() => setIdx(idx - 1)} className={ghost}><ArrowLeft size={14} /> Back</button>
              <button onClick={() => (idx < qs.length - 1 ? setIdx(idx + 1) : wrongTyped.length ? setStage("review") : finish())} className={primary}>
                {idx < qs.length - 1 ? "Next" : "Mark my answers"} <ArrowRight size={14} weight="bold" />
              </button>
            </div>
          </motion.section>
        )}

        {stage === "review" && (
          <motion.section key="review" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring}>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-50">Be honest: did you know how?</h1>
            <p className="mt-3 max-w-[60ch] text-sm text-slate-400">These answers were wrong. For each, say whether you knew the method and slipped, or didn&apos;t know how to do it.</p>
            <ul className="mt-6 divide-y divide-slate-800 border-y border-slate-800">
              {wrongTyped.map((x) => (
                <li key={x.k} className="flex flex-wrap items-center gap-4 py-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm text-slate-200">{x.q.id} · {x.p.label}</div>
                    <div className="mt-0.5 text-xs text-slate-400">You wrote <span className="font-mono text-slate-300">{answers[x.k]}</span></div>
                  </div>
                  <div className="flex rounded-lg border border-slate-700 p-0.5 text-sm">
                    {([[true, "Knew it, slipped"], [false, "Didn't know how"]] as const).map(([v, label]) => (
                      <button key={label} onClick={() => setKnew((p) => ({ ...p, [x.k]: v }))} aria-pressed={knew[x.k] === v}
                        className={`whitespace-nowrap rounded-md px-3 py-1 transition-colors ${knew[x.k] === v ? "bg-slate-700 text-slate-50" : "text-slate-400 hover:text-slate-200"}`}>
                        {label}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <button disabled={wrongTyped.some((x) => knew[x.k] === undefined)} onClick={finish} className={`${primary} mt-6`}>
              See my results <ArrowRight size={14} weight="bold" />
            </button>
          </motion.section>
        )}

        {stage === "results" && (
          <motion.section key="results" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={spring}>
            <div className="text-xs text-slate-400">Baseline check{name && ` · ${name}`}</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-50">{advice}</h1>

            <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800">
              {([["Correct", parts.length - gaps.length - slips.length, "text-emerald-300"], ["Careless slips", slips.length, "text-amber-300"], ["Knowledge gaps", gaps.length, "text-rose-300"]] as const).map(([k, v, c]) => (
                <div key={k} className="bg-slate-950 p-4">
                  <dt className="whitespace-nowrap text-xs text-slate-400">{k}</dt>
                  <dd className={`mt-1 font-mono text-3xl ${c}`}>{v}<span className="text-base text-slate-400">/{parts.length}</span></dd>
                </div>
              ))}
            </dl>

            {gapTopics.length > 0 && (
              <div className="mt-8">
                <h2 className="text-sm font-medium text-slate-200">Start with these topics</h2>
                <ul className="mt-3 divide-y divide-slate-800 border-y border-slate-800">
                  {gapTopics.map((t) => {
                    const first = scenes(t)[0];
                    return (
                      <li key={t.id} className="flex items-center gap-4 py-3 text-sm">
                        <span className="w-24 shrink-0 whitespace-nowrap font-mono text-xs text-slate-400">{t.subject === "Mathematics" ? "Maths" : "F. Maths"} wk {t.week}</span>
                        <span className="min-w-0 flex-1 text-slate-100">{t.title}</span>
                        {first ? <button onClick={() => onOpen(t, first)} className={ghost}>Open <ArrowRight size={12} /></button>
                          : <span className="whitespace-nowrap text-xs text-slate-400">no scene yet</span>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="mt-8">
              <h2 className="text-sm font-medium text-slate-200">Every answer, with working</h2>
              <ul className="mt-3 space-y-3">
                {qs.map((qq) => (
                  <li key={qq.id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                    <div className="text-sm text-slate-300"><span className="mr-2 font-mono text-slate-400">{qq.id}</span><Rich text={qq.prompt} /></div>
                    <ul className="mt-3 grid gap-1.5">
                      {parts.filter((x) => x.q.id === qq.id).map((x) => {
                        const v = verdict(x);
                        return (
                          <li key={x.k} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                            {v === "correct" ? <CheckCircle size={16} weight="fill" className="text-emerald-400" />
                              : v === "slip" ? <Warning size={16} weight="fill" className="text-amber-400" /> : <XCircle size={16} weight="fill" className="text-rose-400" />}
                            <span className="text-slate-300">{x.p.label}</span>
                            <span className="font-mono text-slate-400">{(answers[x.k] ?? "").trim() || "blank"}</span>
                            {!x.ok && <span className="whitespace-nowrap text-slate-400">answer: <span className="text-slate-100">{x.p.answer}</span></span>}
                          </li>
                        );
                      })}
                    </ul>
                    <details className="mt-3 text-sm text-slate-400">
                      <summary className="cursor-pointer select-none text-sky-300">Show working</summary>
                      <div className="mt-2 leading-relaxed text-slate-300"><Rich text={qq.working} /></div>
                    </details>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => navigator.clipboard?.writeText(summary()).then(() => setCopied(true))} className={primary}>
                {copied ? <Check size={14} weight="bold" /> : <Copy size={14} />} {copied ? "Copied" : "Copy summary for teacher"}
              </button>
              <button onClick={() => { setAnswers({}); setKnew({}); setCopied(false); setStage("intro"); }} className={ghost}><X size={14} /> Start again</button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";
import { memo, useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import {
  ArrowLeft, ArrowRight, CalendarBlank, ChalkboardTeacher, ChatCircleDots, Check, ClipboardText, CursorClick, Moon, Play, Student, Sun,
} from "@phosphor-icons/react";
import { getTheme, setTheme, type Theme } from "@/lib/theme";
import type { Level } from "@/lib/types";

export type Start = "quiz" | "lesson" | "scheme";
export type OnboardingResult = { mode: "teach" | "explore"; level: Level; start: Start };

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;
const STEPS = 4;

// Live preview: a tangent sliding along a distance curve, driven by a motion value (no React re-renders).
const s = (t: number) => -0.1 * t ** 3 + 0.9 * t ** 2 + 0.5 * t + 1;
const ds = (t: number) => -0.3 * t ** 2 + 1.8 * t + 0.5;
const px = (t: number) => 24 + (t / 8) * 296;
const py = (y: number) => 236 - (y / 16) * 196;
const curve = Array.from({ length: 81 }, (_, k) => {
  const t = (k / 80) * 7.6;
  return `${k ? "L" : "M"}${px(t).toFixed(1)},${py(s(t)).toFixed(1)}`;
}).join("");

const TangentPreview = memo(function TangentPreview() {
  const t = useMotionValue(0.6);
  useEffect(() => {
    const c = animate(t, [0.6, 6.9], { duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" });
    return () => c.stop();
  }, [t]);
  const tangent = useTransform(t, (v) => {
    const m = ds(v), a = v - 1.6, b = v + 1.6;
    return `M${px(a)},${py(s(v) + m * (a - v))}L${px(b)},${py(s(v) + m * (b - v))}`;
  });
  const cx = useTransform(t, px);
  const cy = useTransform(t, (v) => py(s(v)));
  const slope = useTransform(t, (v) => `slope ${ds(v).toFixed(2)} m/s`);
  return (
    <svg viewBox="0 0 340 260" className="w-full" aria-hidden>
      {[0, 4, 8, 12, 16].map((y) => <line key={y} x1={24} x2={320} y1={py(y)} y2={py(y)} stroke="var(--ink-grid)" />)}
      <path d={curve} fill="none" stroke="var(--c-sky)" strokeWidth="3" />
      <motion.path d={tangent} stroke="var(--c-yellow)" strokeWidth="2.5" />
      <motion.circle cx={cx} cy={cy} r="7" fill="var(--ink-pop)" stroke="var(--ink-deep)" strokeWidth="3" />
      <motion.text x={24} y={28} fill="var(--c-yellow)" fontSize="13" fontFamily="var(--font-geist-mono)">{slope}</motion.text>
    </svg>
  );
});

function Choice({ selected, onClick, icon, title, body }: {
  selected: boolean; onClick: () => void; icon: React.ReactNode; title: string; body: string;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={selected}
      className={`relative flex gap-3 rounded-2xl border p-4 text-left transition-colors active:scale-[0.98] ${
        selected ? "border-sky-500 bg-sky-950/60" : "border-slate-800 hover:border-slate-700 hover:bg-slate-800/40"}`}>
      <span className="mt-0.5 text-sky-400">{icon}</span>
      <span>
        <span className="block font-medium text-slate-50">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-slate-400">{body}</span>
      </span>
      {selected && (
        <motion.span layoutId="choice-check" transition={spring}
          className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-sky-500 text-slate-950">
          <Check size={12} weight="bold" />
        </motion.span>
      )}
    </button>
  );
}

export default function Onboarding({ onDone }: { onDone: (r: OnboardingResult | null) => void }) {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<"teach" | "explore">();
  const [level, setLevel] = useState<Level>("SS2");
  const [theme, setThemeState] = useState<Theme>(getTheme);
  const [start, setStart] = useState<Start>();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onDone(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  const pickTheme = (t: Theme) => { setTheme(t); setThemeState(t); };
  const canNext = step !== 0 || !!mode;
  // Learners start with the baseline check; teachers with the scheme. Either can be changed on the last page.
  const pick = start ?? (mode === "explore" ? "quiz" : "scheme");
  const next = () => (step < STEPS - 1 ? setStep(step + 1) : onDone({ mode: mode ?? "teach", level, start: pick }));

  const pages = [
    <div key="welcome">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-400">Welcome to Embryo</p>
      <h2 id="onb-title" className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-50 md:text-4xl">
        Maths you can watch move.
      </h2>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-slate-400">
        Every scene is a live calculation. Drag a point or nudge a slider and the graph, the numbers and the working all update together.
      </p>
      <p className="mt-7 text-sm font-medium text-slate-200">Who is at the keyboard?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Choice selected={mode === "teach"} onClick={() => setMode("teach")} icon={<ChalkboardTeacher size={22} />}
          title="I'm teaching" body="Run the lesson on a screen. Narrated steps, with an AI co-teacher backing you up." />
        <Choice selected={mode === "explore"} onClick={() => setMode("explore")} icon={<Student size={22} />}
          title="I'm learning" body="Try things on your own. The co-teacher explains and sets you challenges." />
      </div>
    </div>,

    <div key="setup">
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50">Set it up for your class.</h2>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-slate-400">You can change both of these later from the top bar.</p>
      <p className="mt-7 text-sm font-medium text-slate-200">Class level</p>
      <p className="mt-1 text-sm text-slate-400">The co-teacher pitches every explanation to this level.</p>
      <div className="mt-3 inline-flex rounded-xl border border-slate-800 p-1">
        {(["SS1", "SS2", "SS3"] as const).map((l) => (
          <button key={l} type="button" onClick={() => setLevel(l)} aria-pressed={level === l}
            className={`relative rounded-lg px-5 py-2 text-sm font-medium transition-colors ${level === l ? "text-slate-50" : "text-slate-400 hover:text-slate-200"}`}>
            {level === l && <motion.span layoutId="level-pill" transition={spring} className="absolute inset-0 rounded-lg bg-slate-800" />}
            <span className="relative">{l}</span>
          </button>
        ))}
      </div>
      <p className="mt-7 text-sm font-medium text-slate-200">Appearance</p>
      <p className="mt-1 text-sm text-slate-400">Light mode reads better on a bright projector.</p>
      <div className="mt-3 grid max-w-md gap-3 sm:grid-cols-2">
        <Choice selected={theme === "dark"} onClick={() => pickTheme("dark")} icon={<Moon size={20} />} title="Dark" body="Easy on the eyes at night." />
        <Choice selected={theme === "light"} onClick={() => pickTheme("light")} icon={<Sun size={20} />} title="Light" body="Crisp in a bright classroom." />
      </div>
    </div>,

    <div key="how">
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50">How it fits together.</h2>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-slate-400">Three places. You&apos;ll move between them all the time.</p>
      <ol className="mt-6 divide-y divide-slate-800 border-y border-slate-800">
        {[
          { icon: <CalendarBlank size={22} />, title: "The scheme", body: "The Academic Clinic 12-week plan for Maths and Further Maths. Every class sits the same topics; your class level sets the depth." },
          { icon: <CursorClick size={22} />, title: "A topic's workspace", body: "Open a topic to get its live scene. Teach plays a narrated walkthrough (Space to play, arrows to step). Explore hands you the controls." },
          { icon: <ChatCircleDots size={22} />, title: "The co-teacher", body: "Ask why about anything on screen, or photograph a question. It explains with everyday Nigerian examples and can move the scene to show you." },
        ].map((r, i) => (
          <motion.li key={r.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.08 * i }}
            className="flex gap-4 py-4">
            <span className="mt-0.5 font-mono text-xs text-slate-400">{i + 1}</span>
            <span className="mt-0.5 text-sky-400">{r.icon}</span>
            <span>
              <span className="block font-medium text-slate-50">{r.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-slate-400">{r.body}</span>
            </span>
          </motion.li>
        ))}
      </ol>
    </div>,

    <div key="start">
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50">Where do you want to start?</h2>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-slate-400">Nothing is locked. You can reach all three from the scheme at any time.</p>
      <div className="mt-6 grid gap-3">
        <Choice selected={pick === "quiz"} onClick={() => setStart("quiz")} icon={<ClipboardText size={22} />}
          title={mode === "explore" ? "Take the baseline check (recommended)" : "Run the baseline check"}
          body="10 WAEC-style questions across Maths and Further Maths. Shows which topics to start with and whether mistakes are slips or gaps." />
        <Choice selected={pick === "lesson"} onClick={() => setStart("lesson")} icon={<Play size={22} />}
          title="Watch a first lesson" body="Simultaneous equations: which ride is cheaper? A two-minute narrated scene to see how it works." />
        <Choice selected={pick === "scheme"} onClick={() => setStart("scheme")} icon={<CalendarBlank size={22} />}
          title={mode === "teach" ? "Browse the scheme (recommended)" : "Browse the scheme"} body="See all 12 weeks and open any topic that has a scene." />
      </div>
    </div>,
  ];

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div role="dialog" aria-modal="true" aria-labelledby="onb-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={spring}
        className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900 shadow-[0_40px_90px_-40px_rgba(2,6,23,0.55)] md:grid-cols-[1.15fr_1fr]">
        <div className="flex min-h-[560px] flex-col p-7 md:p-10">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold tracking-tight text-slate-50">Embryo<span className="text-sky-400">.</span></div>
            <button type="button" onClick={() => onDone(null)} className="text-sm text-slate-400 hover:text-slate-200">Skip setup</button>
          </div>
          <div className="mt-6 flex gap-1.5" aria-label={`Step ${step + 1} of ${STEPS}`}>
            {Array.from({ length: STEPS }, (_, i) => (
              <div key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-slate-800">
                <motion.div className="h-full origin-left rounded-full bg-sky-500" initial={false}
                  animate={{ scaleX: i <= step ? 1 : 0 }} transition={spring} />
              </div>
            ))}
          </div>

          <div className="relative mt-9 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={spring}>
                {pages[step]}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-400 hover:text-slate-200 disabled:invisible">
              <ArrowLeft size={16} /> Back
            </button>
            <button type="button" onClick={next} disabled={!canNext}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 transition-transform hover:bg-sky-400 active:scale-[0.98] disabled:opacity-40">
              {step === STEPS - 1 ? (pick === "quiz" ? "Start the check" : pick === "lesson" ? "Play the lesson" : "Go to the scheme") : step === 0 && !mode ? "Choose one to continue" : "Continue"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="relative hidden flex-col justify-between border-l border-slate-800 bg-slate-950 p-10 md:flex">
          <p className="max-w-[30ch] text-sm leading-relaxed text-slate-400">
            A car&apos;s distance over time. The yellow tangent&apos;s slope is its speed at that instant: the derivative, live.
          </p>
          <TangentPreview />
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Computed in your browser, every frame
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

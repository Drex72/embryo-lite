"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import {
  CaretLeft, CaretRight, Camera, Moon, Pause, Play, Question, SpeakerHigh, SpeakerSlash, Sun, Target, WarningCircle, X,
} from "@phosphor-icons/react";
import { getTheme, setTheme } from "@/lib/theme";
import Onboarding, { type OnboardingResult } from "./Onboarding";
import { packById, packs } from "@/packs";
import Schedule from "./Schedule";
import Quiz from "./Quiz";
import TopicBar from "./TopicBar";
import { scenes, topicById, topicFor, type Topic } from "@/packs/topics";
import { applyChanges, defaults } from "@/lib/engine";
import { tween } from "@/lib/tween";
import { prefetch, speak, stopSpeaking } from "@/lib/voice";
import type { Level, Pack, ParamChange, Values } from "@/lib/types";
import Scene, { Sliders } from "./Scene";
import { Rich, Tex } from "./Tex";

type Msg = { role: "student" | "tutor"; text: string; challenge?: string; error?: boolean; photo?: string };
const spring = { type: "spring", stiffness: 100, damping: 20 } as const;
const EXPLORE_PROMPTS = [
  ["What am I seeing?", "Explain what the scene is showing right now, using the current numbers."],
  ["Give me a challenge", "Give me one challenge to try with the sliders, then wait for me."],
  ["Real-life example", "Give me a Nigerian real-life example of this."],
  ["Quiz me", "Ask me one WAEC-style question on this and wait for my answer."],
] as const;
const ONBOARDED = "embryo.onboarded";
const noSubscribe = () => () => {};
const readOnboarded = () => { try { return localStorage.getItem(ONBOARDED) === "1"; } catch { return true; } };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const post = async (url: string, body: unknown) => {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error ?? "Request failed");
  return data;
};

type Photo = { data: string; mime_type: string; url: string };
// Phone photos are huge; shrink to ≤1600px JPEG before upload.
const toJpeg = async (file: File): Promise<Photo> => {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const url = c.toDataURL("image/jpeg", 0.85);
  return { data: url.split(",")[1], mime_type: "image/jpeg", url };
};

export default function Studio() {
  // URL is the shareable address: "/" = scheme of work, "?pack=<id>" = that subtopic's workspace.
  const sp = useSearchParams();
  const urlPack = sp.get("pack"), urlTopic = sp.get("topic"), urlQuiz = sp.get("quiz");
  const linked = packById(urlPack ?? "");
  const [pack, setPack] = useState<Pack>(linked ?? packs[0]);
  const [values, setValues] = useState<Values>(() => defaults(linked ?? packs[0]));
  const [step, setStep] = useState(-1);
  const [highlight, setHighlight] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [mode, setMode] = useState<"teach" | "explore">("teach");
  const [level, setLevel] = useState<Level>("SS2");
  const [view, setView] = useState<"schedule" | "workspace" | "quiz">(urlQuiz ? "quiz" : linked ? "workspace" : "schedule");
  const [topic, setTopic] = useState<Topic | undefined>(() => topicFor((linked ?? packs[0]).id, urlTopic ?? undefined));
  const [chat, setChat] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [question, setQuestion] = useState("");
  const [input, setInput] = useState("");
  const [photo, setPhoto] = useState<Photo>();
  // First visit shows onboarding; null = follow storage, true/false = user opened/closed it.
  const firstVisit = useSyncExternalStore(noSubscribe, () => !readOnboarded(), () => false);
  const [onboarding, setOnboarding] = useState<boolean | null>(null);
  const showOnboarding = onboarding ?? firstVisit;
  const fileInput = useRef<HTMLInputElement>(null);
  const attach = async (file?: File | null) => {
    if (!file?.type.startsWith("image/")) return;
    try { setPhoto(await toJpeg(file)); }
    catch { setChat((c) => [...c, { role: "tutor", text: "Couldn't read that photo. Try a PNG or JPEG.", error: true }]); }
  };

  const valuesRef = useRef(values);
  const cancelTween = useRef<() => void>(() => {});
  const playingRef = useRef(false);
  const stepToken = useRef(0);
  const chatEnd = useRef<HTMLDivElement>(null);

  const update = (v: Values) => { valuesRef.current = v; setValues(v); };
  const setValue = (name: string, v: number) => { cancelTween.current(); update({ ...valuesRef.current, [name]: v }); };

  // Animate only the params that actually change (clamped to their ranges).
  const animateTo = (p: Pack, changes: ParamChange[], ms = 900, ease?: "linear") => {
    cancelTween.current();
    const from = valuesRef.current, target = applyChanges(p, from, changes);
    const to = Object.fromEntries(Object.entries(target).filter(([k, v]) => v !== from[k]));
    if (!Object.keys(to).length) return Promise.resolve();
    cancelTween.current = tween(from, to, ms, update, ease === "linear" ? "linear" : "inOut");
    return sleep(ms);
  };
  const toChanges = (v: Values = {}) => Object.entries(v).map(([name, value]) => ({ name, value }));

  const stopAll = () => { stepToken.current++; playingRef.current = false; setPlaying(false); stopSpeaking(); cancelTween.current(); };

  const loadPack = (p: Pack, changes: ParamChange[] = [], push = true, inTopic?: Topic) => {
    stopAll();
    const t = inTopic ?? topicFor(p.id, topic?.id);
    setTopic(t);
    const href = `?topic=${t?.id ?? ""}&pack=${p.id}`;
    if (push && location.search !== href) history.pushState(null, "", href);
    setPack(p); update(applyChanges(p, defaults(p), changes)); setView("workspace");
    setStep(-1); setHighlight(undefined); setChat([]);
  };

  const openQuiz = () => { stopAll(); setView("quiz"); history.pushState(null, "", "?quiz=baseline"); };
  const home = () => { stopAll(); setView("schedule"); if (location.search) history.pushState(null, "", location.pathname); };

  // Back/Forward (and any other URL change): follow ?pack= without pushing a new entry.
  const urlKey = `${urlQuiz}|${urlTopic}|${urlPack}`;
  const [seenUrl, setSeenUrl] = useState(urlKey);
  if (urlKey !== seenUrl) {
    setSeenUrl(urlKey);
    const p = packById(urlPack ?? "");
    const t = p && topicFor(p.id, urlTopic ?? undefined);
    if (urlQuiz) setView("quiz");
    else if (!p) setView("schedule");
    else if (p.id !== pack.id || t?.id !== topic?.id || view !== "workspace") { setTopic(t); setPack(p); update(applyChanges(p, defaults(p), [])); setView("workspace"); setStep(-1); setHighlight(undefined); setChat([]); }
  }
  useEffect(() => {
    const onPop = () => stopAll(); // Back/Forward leaves the current lesson
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  });

  const goStep = async (i: number) => {
    const s = pack.steps[i];
    if (!s) return;
    setStep(i); setHighlight(s.highlight);
    if (voiceOn) prefetch(pack.steps[i + 1]?.say, "lesson");
    // Merge every earlier step's set so jumping (or a cancelled tween) still lands on the right scene.
    const scene = Object.assign({}, ...pack.steps.slice(0, i + 1).map((x) => x.set));
    const mine = ++stepToken.current;
    const moves = async () => {
      await animateTo(pack, toChanges(scene));
      for (const b of s.beats ?? []) {
        if (mine !== stepToken.current) return; // user jumped or stopped
        await animateTo(pack, toChanges(b.set), b.ms, b.ease);
      }
    };
    await Promise.all([moves(), voiceOn ? speak(s.say, "lesson") : sleep(0)]);
  };

  const play = async () => {
    if (playingRef.current) return stopAll();
    playingRef.current = true; setPlaying(true);
    const start = step < 0 || step >= pack.steps.length - 1 ? 0 : step + 1;
    for (let i = start; i < pack.steps.length && playingRef.current; i++) {
      await goStep(i);
      await sleep(voiceOn ? 500 : 3000); // without voice, give time to read
    }
    playingRef.current = false; setPlaying(false);
  };
  const jump = (i: number) => { stopAll(); goStep(Math.max(0, Math.min(pack.steps.length - 1, i))); };

  const say = (text: string, speech?: string) => voiceOn && speak(speech || text.replace(/\$/g, ""));

  const askTutor = async (message: string) => {
    if (!message.trim() || busy) return;
    const history = chat.map(({ role, text }) => ({ role, text }));
    setChat((c) => [...c, { role: "student", text: message }]);
    setInput(""); setBusy(true); stopSpeaking();
    try {
      const r = await post("/api/tutor", { packId: pack.id, level, mode, values: valuesRef.current, message, history });
      setChat((c) => [...c, { role: "tutor", text: r.say, challenge: r.challenge || undefined }]);
      animateTo(pack, r.setParams ?? []);
      say(r.say, r.speech);
    } catch (e) {
      setChat((c) => [...c, { role: "tutor", text: (e as Error).message, error: true }]);
    } finally { setBusy(false); }
  };

  const mapQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if ((!q && !photo) || busy) return;
    setBusy(true); stopSpeaking();
    try {
      const r = await post("/api/map", { question: q, image: photo && { data: photo.data, mime_type: photo.mime_type } });
      const p = packById(r.packId);
      if (p) { loadPack(p, r.setParams ?? []); setQuestion(""); setPhoto(undefined); }
      setChat((c) => [...(p ? [] : c), { role: "student", text: q || "Photo question", photo: photo?.url }, { role: "tutor", text: r.reply }]);
      say(r.reply, r.speech);
    } catch (err) {
      setChat((c) => [...c, { role: "tutor", text: (err as Error).message, error: true }]);
    } finally { setBusy(false); }
  };

  // Teach-mode shortcuts: ← → steps, space play/pause.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (mode !== "teach" || (e.target as HTMLElement).closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") jump(step + 1);
      else if (e.key === "ArrowLeft") jump(step - 1);
      else if (e.key === " ") { e.preventDefault(); play(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Braces matter: newer browsers return a Promise from scrollIntoView, which React would treat as a cleanup.
  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [chat]);

  const current = pack.steps[step];
  const btn = "inline-flex shrink-0 items-center whitespace-nowrap justify-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-sm transition hover:bg-slate-800 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100";

  const finishOnboarding = (r: OnboardingResult | null) => {
    try { localStorage.setItem(ONBOARDED, "1"); } catch { /* private mode: onboarding shows again next visit */ }
    setOnboarding(false);
    if (!r) return;
    setMode(r.mode); setLevel(r.level);
    if (r.start === "quiz") openQuiz();
    else if (r.start === "lesson") { setMode("teach"); const t = topicById("m2")!; loadPack(scenes(t)[0], [], true, t); }
    else home();
  };

  return (
    <div className="flex h-[100dvh] flex-col bg-slate-950 text-slate-200">
      <AnimatePresence>{showOnboarding && <Onboarding onDone={finishOnboarding} />}</AnimatePresence>

      <header className="flex flex-wrap items-center gap-3 border-b border-slate-800 px-4 py-2.5">
        <button onClick={home} aria-label="Scheme of work"
          className="text-lg font-semibold tracking-tight text-slate-50">Embryo<span className="text-sky-400">.</span></button>
        <form onSubmit={mapQuestion} className="order-last flex min-w-0 flex-1 basis-full items-center gap-2 md:order-none md:basis-0">
          <input ref={fileInput} type="file" accept="image/*" capture="environment" hidden
            onChange={(e) => { attach(e.target.files?.[0]); e.target.value = ""; }} />
          <button type="button" onClick={() => fileInput.current?.click()} aria-label="Attach a photo of a question"
            title="Photo of a question (or paste one)" className={`${btn} px-2.5`}><Camera size={18} /></button>
          <AnimatePresence>
            {photo && (
              <motion.span className="relative shrink-0" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }} transition={spring}>
                {/* eslint-disable-next-line @next/next/no-img-element -- local data URL preview */}
                <img src={photo.url} alt="Attached question photo" className="h-8 w-12 rounded border border-sky-500 object-cover" />
                <button type="button" onClick={() => setPhoto(undefined)} aria-label="Remove photo"
                  className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-slate-200 text-slate-900">
                  <X size={10} weight="bold" />
                </button>
              </motion.span>
            )}
          </AnimatePresence>
          <input value={question} onChange={(e) => setQuestion(e.target.value)}
            onPaste={(e) => { const f = [...e.clipboardData.files].find((x) => x.type.startsWith("image/")); if (f) { e.preventDefault(); attach(f); } }}
            placeholder={photo ? "Add a note (optional), then Show me" : 'Type any question or paste a photo, e.g. "Express x² − 4x + 1 as (x + p)² + q"'}
            className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm outline-none transition-colors placeholder:text-slate-400 focus:border-sky-500" />
          <button disabled={busy} className="relative shrink-0 overflow-hidden whitespace-nowrap rounded-lg bg-sky-500 px-3 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-sky-400 active:scale-[0.97] disabled:opacity-60">
            {busy ? "Thinking…" : "Show me"}
          </button>
        </form>
        <div className="flex shrink-0 rounded-lg border border-slate-700 p-0.5 text-sm">
          {(["teach", "explore"] as const).map((m) => (
            <button key={m} onClick={() => { if (m === "explore") stopAll(); setMode(m); }} aria-pressed={mode === m}
              className={`relative whitespace-nowrap rounded-md px-3 py-1 capitalize transition-colors ${mode === m ? "text-slate-50" : "text-slate-400 hover:text-slate-200"}`}>
              {mode === m && <motion.span layoutId="mode-pill" transition={spring} className="absolute inset-0 rounded-md bg-slate-700" />}
              <span className="relative">{m}</span>
            </button>
          ))}
        </div>
        <select value={level} onChange={(e) => setLevel(e.target.value as Level)} aria-label="Student level"
          className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-sm">
          {(["SS1", "SS2", "SS3"] as const).map((l) => <option key={l}>{l}</option>)}
        </select>
        <button onClick={() => { if (voiceOn) stopSpeaking(); setVoiceOn(!voiceOn); }} className={btn} aria-pressed={voiceOn}
          aria-label={voiceOn ? "Voice on" : "Voice off"}>
          {voiceOn ? <SpeakerHigh size={18} /> : <SpeakerSlash size={18} />}
          <span className="hidden sm:inline">{voiceOn ? "Voice" : "Muted"}</span>
        </button>
        <button onClick={() => setTheme(getTheme() === "light" ? "dark" : "light")} className={`${btn} px-2.5`} aria-label="Switch light or dark mode">
          <Moon size={18} className="light:hidden" />
          <Sun size={18} className="hidden light:block" />
        </button>
        <button onClick={() => setOnboarding(true)} className={`${btn} px-2.5`} aria-label="Show the welcome tour"><Question size={18} /></button>
      </header>

      {view === "workspace" && topic && <TopicBar topic={topic} pack={pack} level={level} onPick={(t, p) => loadPack(p, [], true, t)} onHome={home} />}

      {view === "quiz" ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Quiz onOpen={(t, p) => loadPack(p, [], true, t)} onHome={home} />
        </div>
      ) : view === "schedule" ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Schedule level={level} setLevel={setLevel} onOpen={(t, p) => loadPack(p, [], true, t)} onQuiz={openQuiz} />
        </div>
      ) : (
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">

        <main className="min-w-0 flex-1 p-4 sm:p-5 lg:overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div key={pack.id} className="space-y-4"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring}>
              <div>
                <div className="truncate text-xs text-slate-400">{topic ? `${topic.subject} · Week ${topic.week} · ${topic.title}` : pack.subject}</div>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-50">{pack.title}</h1>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-400">{pack.summary}</p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p key={level} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={spring}
                    className="mt-2 max-w-3xl rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-sm text-slate-300">
                    <span className="font-medium text-sky-300">At {level}: </span>{pack.levelNotes[level]}
                  </motion.p>
                </AnimatePresence>
              </div>
              <Scene pack={pack} values={values} setValue={setValue} highlight={highlight} />
              {mode === "explore" ? (
                <div className="rounded-2xl border border-sky-900/60 bg-slate-900/40 p-4">
                  <div className="mb-3 text-sm font-medium text-slate-100">Your controls <span className="font-normal text-slate-400">· drag a slider or the white dot, then ask why</span></div>
                  <Sliders pack={pack} values={values} setValue={setValue} />
                </div>
              ) : (
                <details className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                  <summary className="cursor-pointer select-none text-sm text-slate-300">Adjust values by hand</summary>
                  <div className="mt-3"><Sliders pack={pack} values={values} setValue={setValue} /></div>
                </details>
              )}
              <LevelNotes pack={pack} level={level} />
            </motion.div>
          </AnimatePresence>
        </main>

        <section className="flex min-h-[32rem] w-full shrink-0 flex-col border-t border-slate-800 lg:min-h-0 lg:w-[400px] lg:border-l lg:border-t-0">
          <AnimatePresence mode="wait" initial={false}>
          {mode === "teach" ? (
          <motion.div key="teach" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring}>
          <div className="border-b border-slate-800 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-slate-400">
                Walkthrough
                {playing && (
                  <span className="relative flex h-2 w-2" aria-label="Playing">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
                  </span>
                )}
              </span>
              <span className="text-xs tabular-nums text-slate-400">{step + 1} / {pack.steps.length}</span>
            </div>
            <div className="flex min-h-24 items-center justify-center overflow-hidden rounded-xl bg-slate-900 px-3 py-4 text-lg text-slate-50">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={`${pack.id}-${step}`} className="max-w-full overflow-x-auto"
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
                  {current ? <Tex tex={current.latex} display />
                    : <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">Press <Play size={14} weight="fill" /> or Space to start the lesson</span>}
                </motion.div>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {current && (
                <motion.p key={`${pack.id}-say-${step}`} className="mt-2 text-sm leading-relaxed text-slate-300"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  {current.say}
                </motion.p>
              )}
            </AnimatePresence>
            <div className="mt-3 flex gap-2">
              <button onClick={() => jump(step - 1)} disabled={step <= 0} className={btn} aria-label="Previous step"><CaretLeft size={16} /></button>
              <button onClick={play} className={`${btn} flex-1 border-sky-600 text-sky-300`}>
                {playing ? <><Pause size={16} weight="fill" /> Pause</> : <><Play size={16} weight="fill" /> {step >= 0 ? "Continue" : "Play lesson"}</>}
              </button>
              <button onClick={() => jump(step + 1)} disabled={step >= pack.steps.length - 1} className={btn} aria-label="Next step"><CaretRight size={16} /></button>
            </div>
            <div className="mt-3 flex gap-1">
              {pack.steps.map((_, i) => (
                <button key={i} onClick={() => jump(i)} aria-label={`Step ${i + 1}`}
                  className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <motion.span className="absolute inset-0 origin-left rounded-full bg-sky-400" initial={false}
                    animate={{ scaleX: i <= step ? 1 : 0, opacity: i === step ? 1 : 0.45 }} transition={spring} />
                </button>
              ))}
            </div>
          </div>
          </motion.div>
          ) : (
          <motion.div key="explore" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring}
            className="border-b border-slate-800 p-4">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Explore · try this</div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Move things yourself. When something surprises you, tap a question and the co-teacher will explain or set you a challenge.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {EXPLORE_PROMPTS.map(([label, ask]) => (
                <button key={label} onClick={() => askTutor(ask)} disabled={busy}
                  className="whitespace-nowrap rounded-full border border-slate-700 px-3 py-1.5 text-sm text-slate-200 transition hover:border-sky-600 hover:text-sky-200 active:scale-[0.97] disabled:opacity-50">
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
          )}
          </AnimatePresence>

          <div className={`flex min-h-0 flex-col ${mode === "explore" ? "flex-1" : "max-h-72 flex-1"}`}>
            <div className="px-4 pt-3 text-[11px] uppercase tracking-wider text-slate-400">Co-teacher · {level}</div>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {!chat.length && !busy && (
                <p className="leading-relaxed text-slate-400">
                  Ask “why?” about anything on screen. The co-teacher knows this topic, links it to real life, and can move the sliders to show you.
                </p>
              )}
              <AnimatePresence initial={false}>
                {chat.map((m, i) => (
                  <motion.div key={i} layout initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={spring}
                    className={m.role === "student" ? "ml-8 origin-right rounded-xl bg-sky-950/60 px-3 py-2"
                      : m.error ? "mr-4 flex gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-rose-300 light:text-rose-700"
                      : "mr-4 leading-relaxed text-slate-200"}>
                    {m.error && <WarningCircle size={18} className="mt-0.5 shrink-0" />}
                    <div>
                      {/* eslint-disable-next-line @next/next/no-img-element -- local data URL preview */}
                      {m.photo && <img src={m.photo} alt="Question photo" className="mb-2 max-h-28 rounded-lg border border-slate-700" />}
                      <Rich text={m.text} />
                    </div>
                    {m.challenge && (
                      <div className="mt-2 flex gap-2 rounded-lg border border-amber-700/50 bg-amber-950/30 px-3 py-2 text-amber-200">
                        <Target size={18} className="mt-0.5 shrink-0" /> <span><Rich text={m.challenge} /></span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              {busy && (
                <div className="mr-10 space-y-2" aria-label="Co-teacher is thinking">
                  <div className="shimmer h-3 w-11/12 rounded" />
                  <div className="shimmer h-3 w-4/5 rounded" />
                  <div className="shimmer h-3 w-3/5 rounded" />
                </div>
              )}
              <div ref={chatEnd} />
            </div>
            <form onSubmit={(e) => { e.preventDefault(); askTutor(input); }} className="flex gap-2 border-t border-slate-800 p-3">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask the co-teacher…"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none transition-colors placeholder:text-slate-400 focus:border-sky-500" />
              <button disabled={busy} className="whitespace-nowrap rounded-lg bg-sky-500 px-3 text-sm font-medium text-slate-950 transition hover:bg-sky-400 active:scale-[0.97] disabled:opacity-60">Ask</button>
            </form>
          </div>
        </section>
      </div>
      )}
    </div>
  );
}

// What the notes under the scene cover changes with the class: SS1 builds intuition, SS2 the method, SS3 exam technique.
const LEVEL_SECTIONS: Record<Level, [string, keyof Pick<Pack, "keyIdeas" | "realLife" | "misconceptions" | "examTips">][]> = {
  SS1: [["Key ideas", "keyIdeas"], ["Where you'll see it", "realLife"]],
  SS2: [["Key ideas", "keyIdeas"], ["Common mistakes", "misconceptions"]],
  SS3: [["WAEC & JAMB practice", "examTips"], ["Common mistakes", "misconceptions"]],
};

function LevelNotes({ pack, level }: { pack: Pack; level: Level }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={level} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={spring}
        className="grid gap-3 md:grid-cols-2">
        {LEVEL_SECTIONS[level].map(([title, k]) => (
          <section key={k} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <h2 className="flex items-center gap-2 text-sm font-medium text-slate-100">
              {title} <span className="rounded-full border border-slate-700 px-2 py-px font-mono text-[10px] text-slate-400">{level}</span>
            </h2>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-300">
              {pack[k].map((x) => <li key={x} className="border-l-2 border-slate-700 pl-3"><Rich text={x} /></li>)}
            </ul>
          </section>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

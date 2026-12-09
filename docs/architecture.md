# Architecture

[Docs home](./README.md) · Prev: [Setup and deploy](./setup.md) · Next: [Writing a scene](./scenes.md)

## The one idea

**A scene is data, not code.** Each lesson is a `Pack` object made of:

- parameters (`params`);
- visual blocks that are formulas of those parameters (`blocks`);
- a scripted walkthrough (`steps`);
- teaching notes the AI is grounded in.

A handful of generic React components render any pack. New lessons almost never need new components.

```
Pack (src/packs/*.ts)
  ├─ params ──► sliders ──► values {a: 2, b: -4, …}
  ├─ blocks ──► Scene ──► Plot / Geo / Tiles / Sequence / Road / Gauge / Readouts
  │              (every block evaluates mathjs strings against the same values)
  ├─ steps  ──► walkthrough: say (voice) + latex + set/beats (animate values) + highlight
  └─ notes  ──► level notes on screen + AI system prompt
```

## Folder map

```
src/
├─ app/
│  ├─ page.tsx            Renders <Studio/> (client, inside Suspense for ?pack= reads)
│  ├─ layout.tsx          Fonts, theme script, metadata
│  ├─ globals.css         Tailwind v4 + colour tokens (--c-sky, --c-orange…) + light/dark themes
│  └─ api/
│     ├─ tutor/route.ts   POST: co-teacher reply for the current pack
│     ├─ map/route.ts     POST: route a typed/photographed question to a pack + params
│     └─ speak/route.ts   POST: text → audio (ElevenLabs for lesson lines, Gemini otherwise)
├─ components/
│  ├─ Studio.tsx          App shell and state: views, URL sync, walkthrough player, chat
│  ├─ Schedule.tsx        Home: the 12-week scheme of work
│  ├─ TopicBar.tsx        Workspace header: back, topic switcher, scene tabs
│  ├─ Scene.tsx           Lays out a pack's blocks; also exports <Sliders/>
│  ├─ Onboarding.tsx      First-visit flow
│  ├─ Quiz.tsx            Baseline diagnostic UI
│  ├─ Tex.tsx             KaTeX rendering ($…$ inline maths)
│  └─ blocks/             One component per block type (see Writing a scene)
├─ lib/
│  ├─ types.ts            Pack, Block, Step, Param… (the contract, so read this first)
│  ├─ engine.ts           mathjs eval/derivative with caching, applyChanges (clamping), fmt
│  ├─ tween.ts            Animate values between states
│  ├─ prompts.ts          AI system prompts + JSON schemas built from pack data
│  ├─ gemini.ts           askJSON (Groq first, Gemini fallback), Gemini TTS, model fallback
│  ├─ groq.ts             Groq chat completions (JSON schema output)
│  ├─ elevenlabs.ts       ElevenLabs TTS with disk cache
│  ├─ voice.ts            Client: fetch/cache/play audio, browser speech fallback
│  ├─ limit.ts            Per-IP rate limits for the AI routes
│  ├─ check.ts            Quiz answer checking (numbers, expressions, inequalities, factors)
│  └─ theme.ts            Light/dark theme persistence
├─ packs/
│  ├─ index.ts            Registry: every pack must be listed here
│  ├─ topics.ts           The 12-week scheme; areas point to packs by id
│  └─ <topic>.ts          One file per scene
└─ quiz/
   └─ baseline.ts         Baseline questions, answers and check rules (hand-worked)
```

## State and URLs

All UI state lives in `Studio.tsx` (React state, no store library). The URL is the shareable address:

| URL | View |
|-----|------|
| `/` | Scheme of work |
| `/?topic=m2&pack=simultaneous` | That topic's workspace on that scene |
| `/?quiz=baseline` | Baseline quiz |

Back and Forward are handled with `history.pushState` plus a listener. Changing pages stops narration and animation.

`localStorage` keys:

| Key | Holds |
|-----|-------|
| `embryo.onboarded` | Onboarding has been seen |
| `embryo.baseline` | Last quiz result |
| Theme key (in `theme.ts`) | Light/dark theme |

There are no accounts and no database.

## Rendering maths

- **Expressions** are mathjs strings such as `"m1*x + c1"`. `engine.ts` compiles each one once and caches it, so dragging stays at 60fps.
- **Derivatives:** `slopeAt(expr)` takes the exact symbolic derivative with respect to `x`.
- **Degrees:** trig in packs is written in degrees as `sin(t*pi/180)`.
- **Parentheses:** when you build expression strings in TypeScript, wrap the pieces you join in parentheses, for example `` `(${dot}) / (${len})` ``. A missing pair caused a NaN bug once.

## The AI layer

| Route | Input | Output | Model path |
|-------|-------|--------|------------|
| `/api/tutor` | packId, level, mode, values, last 8 messages, message | `{say, speech, setParams, challenge}` | Groq → Gemini fallback |
| `/api/map` | question text and/or photo | `{packId, setParams, reply, speech}` | Groq for text; Gemini for photos |
| `/api/speak` | text, kind | audio | see [Voice](#voice) |

- **Prompts are generated from pack data** (`prompts.ts`). The tutor prompt contains the pack's params (with their `meaning`), key ideas, real-life links, misconceptions, level notes and exam tips. The mapper prompt lists every pack's summary and params. So a new pack is automatically known to the AI; there is no prompt to edit.
- **Structured output:** replies are JSON constrained by a schema whose `setParams.name` enum is that pack's param names.
- **Trust boundary:** whatever the AI returns goes through `applyChanges`, which drops unknown params and clamps values to each param's min/max. The AI cannot break a scene.
- **Fallbacks:** Gemini tries a list of models. A model that reports overload rests for 10 minutes. If all are busy, the user sees a friendly "busy" message, and the scenes keep working.

## Voice

`voice.ts` (client) calls `/api/speak` and caches one blob URL per sentence. If the call fails it uses the browser's `speechSynthesis`.

| Kind | Engine | Caching |
|------|--------|---------|
| `"lesson"` (walkthrough lines) | ElevenLabs | Disk: `.cache/voice` locally, OS temp dir on Vercel. Each line is paid for once per server instance |
| Anything else (co-teacher replies) | Gemini TTS | In memory |

ElevenLabs is **only** used for text that exactly matches a real step `say` line in some pack. Nobody can make the paid voice read arbitrary text.

## Safety limits

`limit.ts` applies per-IP sliding windows to every AI route:

| Route | Per minute | Per day |
|-------|------------|---------|
| tutor | 15 | 300 |
| map | 8 | 100 |
| speak | 40 | 600 |

The other guards:

- inputs are length-capped;
- photos must be PNG, JPEG or WebP under 5 MB;
- the level and mode values are whitelisted.

## Quiz marking

The quiz never uses AI. `quiz/baseline.ts` holds hand-worked answers with a `check` rule:

| Rule | How it marks |
|------|--------------|
| `num` | An order-free list of numbers, with a tolerance and an optional surd-only flag |
| `expr` | Compared at sample x values |
| `ineq` | Exact accepted forms |
| `factors` | The product is compared up to sign |

`check.ts` first normalises what students type: √, ², ×, "x = 3 or −1/2", units.

Next: [Writing a scene](./scenes.md)

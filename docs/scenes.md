# Writing a scene

[Docs home](./README.md) · Prev: [Architecture](./architecture.md) · Next: [Status and roadmap](./roadmap.md)

Writing scenes is the main way Embryo grows. A scene is one TypeScript file that exports a `Pack` (the type is in [`src/lib/types.ts`](../src/lib/types.ts)). Copy a close existing pack and change it; that is faster than starting blank.

| If your topic is… | Copy |
|-------------------|------|
| A graph with sliders | `simultaneous.ts`, `quadratic-graphs.ts` |
| Calculus (tangent, area, gauge) | `derivative.ts`, `integration.ts`, `stationary-points.ts` |
| Motion over time | `velocity-time.ts` (graph + road) |
| Geometry (triangles, angles, circles) | `sine-cosine-rules.ts`, `bearings.ts`, `circle-theorems.ts` |
| Sequences | `ap-vs-gp.ts` |

## Three steps to ship a scene

1. **Write** `src/packs/my-topic.ts` and export `const myTopic: Pack = { … }`.
2. **Register** it in `src/packs/index.ts`: import it and add it to the `packs` array.
3. **Map** it in `src/packs/topics.ts`: on the matching area, set `a("Area title", { pack: "my-topic", waec: true })`.

That's all. The AI tutor, the question router, the voice whitelist and the scheme page all read from these two lists, so nothing else needs editing.

Rules for mapping:

- Give a pack to at most one area per topic. Two areas in the same topic pointing at one pack produce duplicate tabs.
- A pack *may* appear in both tracks (Maths and Further Maths). `topicFor` prefers the topic you're already in.

## Anatomy of a pack

```ts
export const myTopic: Pack = {
  id: "my-topic",                       // URL id, kebab-case, unique
  title: "Topic: The Hook in Plain Words",
  subject: "Mathematics",               // or "Further Mathematics"
  week: "Week 3 · Advanced Algebra",
  summary: "One paragraph. The question router reads this to decide if a question belongs here.",
  params: {
    b: { label: "coefficient b", min: -10, max: 10, step: 1, value: -4,
         meaning: "x coefficient in x^2 + bx + c" },  // the AI reads `meaning`, so make it precise
  },
  blocks: [ /* what to draw, see below */ ],
  steps:  [ /* the narrated walkthrough, see below */ ],
  keyIdeas: [...], realLife: [...], misconceptions: [...], examTips: [...],
  levelNotes: { SS1: "intuition…", SS2: "method…", SS3: "exam technique…" },
};
```

### Params

Params are the only state a scene has, and every slider is one param. Pick ranges where every value draws something sensible. Students *will* drag to the ends, and so will the AI, because values are clamped to these ranges.

### Blocks

Every string field below is a **mathjs expression** evaluated against the current param values (and `x` for curves). Write trig in degrees as `sin(t*pi/180)`.

| Block | Draws | Key fields |
|-------|-------|------------|
| `plot` | Axes and curves y = f(x) | `x`, `y` ranges; `curves[{expr,color,label}]`; optional `point` (draggable dot on a curve), `tangent`, `secant`, `markers[{x,y,label,id}]`, `area` (shaded, `n` for Riemann rectangles), `trace` (draw curves only up to this x) |
| `geo` | Geometry diagram, y up, uniform scale | `view: [x0,x1,y0,y1]`; `points[{id,x,y,label,hidden,drag}]`; `shapes`: `seg` (with optional `len` to show length, `arrow`, `dash`), `poly`, `circle`, `angle` (`cw: true` for bearings) |
| `tiles` | Completing-the-square algebra tiles | `b`, `c`, `stage` |
| `sequence` | AP vs GP bars | `a`, `d`, `r`, `n`, `sum` |
| `road` | Danfo on a road synced to a motion graph | `pos`, `length`, `speed`, `accel` |
| `gauge` | Speedometer showing a derivative | `slopeOf`, `at`, `max`, `unit` |
| `readouts` | Labelled live numbers | `items[{label, expr}]` or `{label, slopeOf, at}` |

The big blocks (`plot`, `geo`, `tiles`, `sequence`, `road`) go in the main area. `gauge` and `readouts` sit underneath.

Draggable points:

- `plot.point.drag = "x0"` slides the dot along the curve and sets `x0`.
- `geo` point `drag: { param: "phi", around: "O" }` sets `phi` to the angle in degrees around point `O`.
- `geo` point `drag: { param }` with no `around` sets the param to the x coordinate.

Drag values snap to the param's `step` and clamp to its range.

### Steps (the walkthrough)

```ts
{
  say: "Plain spoken words. No symbols, numbers as words where natural.",
  latex: "y = 200x + 500",             // shown on screen (KaTeX); escape backslashes in TS strings
  set: { m1: 200, x0: 0 },             // animate params here first
  beats: [{ set: { x0: 20 }, ms: 9000, ease: "linear" }],  // then play these moves while speaking
  highlight: "curve",                   // id to glow
}
```

- **`set` is cumulative.** Jumping to step 5 replays the `set`s of steps 0–5, so every step lands on the right picture. Only put in `set` what changes.
- **`beats`** run in order while the narration plays. Use `ease: "linear"` for "time passing" sweeps.
- **`highlight` ids:**
  - `plot`: `curve`, `point`, `tangent`, `secant`, `area`, `rects`, or any marker `id`.
  - `tiles`: `square`, `strip`, `corner`.
  - `sequence`: `crossover`.
  - `road`: `road`.
  - `geo`: any shape `id`.
- **Changing a `say` line** changes the voice cache key, so ElevenLabs will generate (and charge for) that line again. Edit narration deliberately.

### Teaching notes

`keyIdeas`, `realLife`, `misconceptions`, `examTips` and `levelNotes` are shown under the scene, filtered by class level (SS1 intuition → SS3 exam technique). They are also pasted into the co-teacher's system prompt, so the AI only teaches what they say. Use Nigerian everyday contexts (naira, danfo, NEPA, market prices) and WAEC phrasing.

## Checklist before you push

- [ ] `npx tsc --noEmit` and `npm run lint` pass.
- [ ] Play the walkthrough end to end with voice off. Every step lands on the right picture, and the `latex` matches what's drawn.
- [ ] Drag every slider to its min and max. Nothing shows NaN, and nothing flies off-screen. NaN usually means a missing pair of brackets in an expression string.
- [ ] Work the readout numbers out by hand (or in a script) for at least two settings.
- [ ] Check it on a phone-width window (375px).
- [ ] Ask the co-teacher one question, and type one question in "Ask anything". Both should land on your scene.

## When you need a new block type

Only add one if no existing block can draw the idea. A good case was `geo`, added for triangles, bearings and circles. To add one:

1. Add the type to the `Block` union in `src/lib/types.ts`.
2. Write `src/components/blocks/MyBlock.tsx`. Evaluate expressions with `ev()` from `engine.ts`, and draw in SVG using the colour tokens (`var(--c-sky)` etc.).
3. Add a `case` in `render()` in `src/components/Scene.tsx`, and add it to `isBig` if it's a main-area visual.

Next: [Status and roadmap](./roadmap.md)

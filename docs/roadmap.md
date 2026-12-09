# Status and roadmap

[Docs home](./README.md) · Prev: [Writing a scene](./scenes.md)

## Done

- **Engine:** pack format, 7 block types (`plot`, `geo`, `tiles`, `sequence`, `road`, `gauge`, `readouts`), a walkthrough player with voice, beats and highlights, draggable points, and light/dark themes.
- **Flows:** onboarding, the 12-week scheme (Maths and Further Maths), topic workspaces with scene tabs, and teach/explore modes. Content changes with the SS1/SS2/SS3 level.
- **AI:** a topic-locked co-teacher that can move sliders, and question routing from text or a photo.
- **Voice:** ElevenLabs for lesson narration, Gemini for replies, and browser speech as the fallback.
- **Baseline quiz:** Week 1 diagnostic, marked deterministically, with a careless-slip vs knowledge-gap review.
- **Ops:** deployed on Vercel with auto-deploy from `main`, per-IP rate limits on every AI route, and the paid voice locked to real lesson lines.

### The 21 scenes

| Pack id | Scene | Scheme area(s) |
|---------|-------|----------------|
| `indices` | How a WhatsApp rumour doubles | M1 Indices; M3 Exponential equations |
| `simultaneous` | Which ride is cheaper? | M2 Simultaneous equations |
| `inequalities` | How far can ₦2,000 take you? | M2 Inequalities |
| `completing-square` | Completing the square (algebra tiles) | M3 Quadratic equations |
| `variation` | More workers, fewer days | M3 Variation |
| `logarithms` | The power you need | M3 Logarithms; F1 Indices, logs and surds |
| `ap-vs-gp` | Adding vs multiplying | M4 AP/GP; F3 AP/GP |
| `quadratic-graphs` | Where does the ball land? | M4 Quadratic graphs |
| `circle-theorems` | Drag the point round the circle | M6 Circle theorems |
| `trig-graphs` | The wave in your socket | M7 Trig graphs; F4 Trig graphs |
| `sine-cosine-rules` | Fencing a triangular plot | M7 Sine and cosine rules |
| `bearings` | A boat trip from Badagry | M7 Bearings |
| `elevation` | How tall is the mast? | M7 Elevation and depression |
| `coordinate-geometry` | Meeting halfway | M8 Gradient, midpoint, distance; F5 Straight lines |
| `compound-interest` | Savings snowball, phones lose value | M10 Compound interest |
| `remainder-theorem` | Just plug it in | F2 Remainder and factor theorems |
| `derivative` | Speed from a distance graph | F7 First principles |
| `integration` | Distance from a speed graph | F8 Definite integrals |
| `stationary-points` | The biggest box from a card | F8 Stationary points |
| `rates-of-change` | A ripple spreading in a pond | F8 Rates of change |
| `velocity-time` | A danfo between bus stops | F10 Velocity–time graphs |

**Coverage:** 26 of the 91 scheme areas have a scene, and 17 of the 26 WAEC-flagged areas are covered.

## Next up (in priority order)

1. **The remaining WAEC-flagged areas.** These come up most in the exam:
   - **Statistics batch:** frequency distributions and ogives; mean, median and mode; probability rules. These need a histogram/ogive mode, probably a new `bars` block or an extension of `plot`.
   - Areas, volumes and surface areas. This needs a simple 3D/isometric block.
   - Surds; infinite series (GP sum to infinity, which can reuse `sequence`); circles (F5, which can reuse `geo`); differentiation rules (product, quotient, chain); roots of equations (F2, sum and product of roots).
2. **The other scheme areas.** Number bases, matrices, sets/Venn, vectors, mechanics (forces, projectiles), linear programming, and so on. Many fit `plot` or `geo`.
3. **More quizzes:** mid-programme (Week 6) and final (Week 12) assessments, in the same format as `src/quiz/baseline.ts`.
4. **Tests:** at least a script that loads every pack and checks that each readout and each step evaluates to a finite number at default, min and max params. That catches most scene bugs.

## Known shortcuts

Each of these is marked in the code with `shortcut:`. They are fine at today's traffic; upgrade them when the condition in the "Upgrade when" column appears.

| Where | Shortcut | Upgrade when |
|-------|----------|--------------|
| `lib/limit.ts` | Rate-limit counters live in memory, so each Vercel instance counts separately | Abuse gets through → Upstash/Vercel KV or a Vercel Firewall rule |
| `lib/elevenlabs.ts` | Voice cache is in the instance temp dir, so lines are re-bought after cold starts | ElevenLabs credits run short → Vercel Blob, or pre-generate audio into `public/` |
| `lib/gemini.ts` | Model "resting" list and Gemini audio cache are per-process memory | Scaling out → shared cache |
| `components/Studio.tsx` | ~475 lines; holds all app state | It gets in the way → split the walkthrough player and the chat into hooks/components |
| Everywhere | No accounts and no server-side progress; the quiz result lives in localStorage | Teachers need class dashboards → add auth + a DB |

## Security notes

- The repo is **public**. Keys live only in `.env.local` (gitignored) and in Vercel env vars.
- All AI calls are server-side. AI output is clamped by `applyChanges` before it touches a scene.
- Rotate the Gemini, Groq and ElevenLabs keys if they were ever shared. Update Vercel afterwards.

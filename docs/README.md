# Embryo docs

Start here and read in order. Each page links to the next.

| # | Page | Read it to learn |
|---|------|------------------|
| 1 | [Product](./product.md) | What Embryo is, who it's for, the end goal, how a lesson feels |
| 2 | [Setup and deploy](./setup.md) | Run it locally, environment keys, Vercel deploys |
| 3 | [Architecture](./architecture.md) | Folder map, data flow, the AI and voice layers, safety limits |
| 4 | [Writing a scene](./scenes.md) | How to add a new interactive lesson (the main way the app grows) |
| 5 | [Status and roadmap](./roadmap.md) | What's done, what's left, known shortcuts and where they'll bite |

## Five-minute version

- **What:** an interactive maths classroom for Nigerian SS1–SS3 students preparing for WAEC/NECO. Every topic is a live scene. Sliders and draggable points drive graphs and diagrams, and a narrated walkthrough teaches the topic step by step. An AI co-teacher answers questions and moves the scene to show its answer.
- **Stack:** Next.js 16 (App Router), React 19, Tailwind v4, mathjs, KaTeX, motion. The AI services are Groq (text), Gemini (photos and voice) and ElevenLabs (lesson narration). There is no database.
- **Live:** https://embryo-lite.vercel.app. It auto-deploys from `main` on GitHub (`Drex72/embryo-lite`).
- **Growing it:** to add a scene, write one file in `src/packs/`, register it in `src/packs/index.ts`, and point a scheme area at it in `src/packs/topics.ts`. See [Writing a scene](./scenes.md).

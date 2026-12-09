# Embryo

An interactive maths classroom for Nigerian SS1–SS3 students preparing for WAEC/NECO. Every topic is a live scene built around a Nigerian real-life story: drag a slider or a point and the graph, the diagram and the numbers all move together. A narrated walkthrough teaches each scene step by step, and an AI co-teacher answers "why?" by moving the scene to show you.

**Live:** https://embryo-lite.vercel.app

## Quick start

```bash
npm install
cp .env.example .env.local   # optional: add AI keys
npm run dev                  # http://localhost:3000
```

Scenes, walkthroughs and the quiz work without any keys. The keys switch on the AI co-teacher and the natural voices.

## Docs

Read in order:

1. [Product](./docs/product.md): what it is, who it's for, the end goal
2. [Setup and deploy](./docs/setup.md): environment keys, scripts, Vercel
3. [Architecture](./docs/architecture.md): folder map, data flow, AI, voice, limits
4. [Writing a scene](./docs/scenes.md): add a new lesson in three steps
5. [Status and roadmap](./docs/roadmap.md): what's done, what's next, known shortcuts

## Stack

Next.js 16 (App Router) · React 19 · Tailwind v4 · mathjs · KaTeX · motion · Groq / Gemini / ElevenLabs. There is no database.

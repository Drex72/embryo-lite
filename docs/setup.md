# Setup and deploy

[Docs home](./README.md) · Prev: [Product](./product.md) · Next: [Architecture](./architecture.md)

## Run it locally

You need Node 20+.

```bash
npm install
cp .env.example .env.local   # then fill in the keys below
npm run dev                  # http://localhost:3000
```

The scenes, walkthroughs and quiz work with **no keys at all**. Voice then falls back to the browser's built-in speech. Keys only switch on the AI co-teacher, question routing and natural voices.

| Variable | Needed for | Where to get it |
|----------|------------|-----------------|
| `GEMINI_API_KEY` | Photo questions, co-teacher voice, text fallback | https://aistudio.google.com/apikey |
| `GROQ_API_KEY` | Fast text replies (co-teacher, typed questions). Recommended | https://console.groq.com/keys |
| `ELEVENLABS_API_KEY` | Lesson narration voice. Optional | ElevenLabs dashboard |

There are optional model and voice overrides in [`.env.example`](../.env.example).

**Never commit `.env.local`, and never prefix a key with `NEXT_PUBLIC_`.** All AI calls run server-side in `src/app/api/*`. The GitHub repo is public.

## Scripts

| Command | Does |
|---------|------|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (also type-checks) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check only |

There is no test suite yet. Check changes in the browser: open the scene, play the walkthrough, drag every slider to both ends.

## Next.js 16 warning

This is Next.js 16, which differs from older Next.js versions. Before writing framework code (routing, data fetching, config), read the matching guide in `node_modules/next/dist/docs/`. [`AGENTS.md`](../AGENTS.md) says the same for AI coding tools.

## Deploy

- **Host:** Vercel project `embryo-lite` in the `drex72s-projects` scope.
- **Live URL:** https://embryo-lite.vercel.app
- **How:** every push to `main` on `github.com/Drex72/embryo-lite` deploys automatically, and pull requests get preview URLs.
- **Env vars:** set in Vercel → Project → Settings → Environment Variables (same names as `.env.local`). If a key is rotated, update it there too.
- **Filesystem:** Vercel functions can only write to the OS temp dir. The ElevenLabs cache handles this already (see [Architecture](./architecture.md#voice)).

Next: [Architecture](./architecture.md)

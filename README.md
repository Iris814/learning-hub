# Learning Hub — Iris

A personal, interactive learning hub for **Python · ML · NLP · SQL**, built to be interview-ready.
Concepts run live in the browser; heavier models are guided VS Code projects on real Kaggle data.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173 (or 5180 via the preview config)
```

## Build
```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

## Deploy
Static SPA — deploys anywhere. Config included for both:
- **Vercel:** `npx vercel` (uses `vercel.json` for SPA routing). Or connect the repo at vercel.com.
- **Netlify:** drag `dist/` to app.netlify.com, or `npx netlify deploy --prod --dir=dist` (uses `public/_redirects`).

## What's inside
- **115 lessons/questions** across 4 sections (`src/data/curriculum.js`).
- **Live runtimes:** Python via Pyodide (`src/runtime/pyodideClient.js`), SQL via DuckDB-WASM with seeded sample tables (`src/runtime/duckdbClient.js`).
- **Authored teaching bodies** (teach → runnable example → exercise → solution → Q&A) in `src/data/lessonBodies.js`.
- **ML Model Zoo:** 12 VS Code projects, each with a verified Kaggle dataset.
- **SQL:** 43 real, source-linked interview questions from fintech/tech companies + a runnable pattern playground.
- **Extras:** interactive churn predictor, model selector, ⌘K search, progress tracking (localStorage), unified Interview Prep page, and a SQL↔pandas↔Python glossary.

## Stack
Vite + React + React Router, plain CSS with the Iris brand tokens (`src/styles/tokens.css`).
No backend — everything runs client-side.

<div align="center">

# Learning Hub

### Learn by doing — Python · ML · NLP · SQL

An interactive learning hub where you **run real code in the browser**, build classic ML models as guided VS Code projects, and drill **real interview questions** asked by fintech & tech companies. Built as a personal study tool *and* a portfolio piece — wrapped in an 8-bit pixel-arcade theme.

[![Live Demo](https://img.shields.io/badge/PLAY-Live_Demo-2dd4bf?style=for-the-badge&labelColor=10182f)](https://iris814.github.io/learning-hub/)
&nbsp;
![React](https://img.shields.io/badge/React-19-2dd4bf?style=for-the-badge&labelColor=10182f)
![Vite](https://img.shields.io/badge/Vite-8-ffd23f?style=for-the-badge&labelColor=10182f)
![Pyodide](https://img.shields.io/badge/Python-Pyodide-ff5da2?style=for-the-badge&labelColor=10182f)
![DuckDB](https://img.shields.io/badge/SQL-DuckDB_WASM-ffd23f?style=for-the-badge&labelColor=10182f)

**[iris814.github.io/learning-hub](https://iris814.github.io/learning-hub/)** &nbsp;·&nbsp; no install, runs entirely in your browser

</div>

---

## What is this?

A single home for everything I'm learning across four disciplines — **115 lessons & questions** — designed to make me interview-ready. The twist: it's not a passive reading site. **Concepts run live in the browser** (real Python via Pyodide, real SQL via DuckDB-WASM), heavier models are guided **VS Code projects on verified Kaggle datasets**, and completed lessons are **tracked locally** so you can see how far you've gotten.

## Highlights

| Feature | What it does |
|---|---|
| **Run Python in the browser** | A real interpreter (numpy / pandas / scikit-learn / matplotlib) — edit, run, see output *and* plots, no setup |
| **Run SQL in the browser** | DuckDB-WASM with a seeded sample schema — practice window functions live and see result tables |
| **Live churn predictor** | Drag sliders → watch the predicted probability and per-feature contributions update in real time |
| **Real interview questions** | 43 SQL questions actually asked by Stripe, PayPal, Robinhood, Amazon, Meta, Airbnb, Uber & more — every one **source-linked** |
| **Model selector** | "Which model when?" — filter by problem type, jump to the matching hands-on project |
| **Progress tracking** | Mark lessons complete and see how far you've gotten — saved locally |
| **Instant search** | Fuzzy-find any lesson or question from anywhere (`Cmd/Ctrl + K`) |

## The four tracks

- **Python (27)** — from reading code to *writing* long, structured programs, plus coding-interview patterns
- **Machine Learning (26)** — concepts in-browser + a **12-model classic zoo** you build in VS Code (Linear/Logistic/KNN/Naive Bayes/Trees/Random Forest/XGBoost/SVM/K-Means/PCA), each on a verified Kaggle dataset
- **NLP & Deep Learning (19)** — zero to Transformers: text → TF-IDF → embeddings → PyTorch → BERT
- **SQL (43)** — a hard, window-heavy interview bank of real, source-linked company questions + a runnable practice playground

Every lesson follows the same loop: **Learn → See it (runnable example) → Now you (exercise + solution) → Key takeaways → Interview Q&A.**

## Tech stack

`React 19` · `React Router` · `Vite` · plain CSS (8-bit pixel-arcade theme) · `Pyodide` (in-browser Python) · `DuckDB-WASM` + `Apache Arrow` (in-browser SQL) · `CodeMirror 6` (editors) · deployed on **GitHub Pages** via GitHub Actions. No backend — everything runs client-side.

## Run locally

```bash
git clone https://github.com/Iris814/learning-hub.git
cd learning-hub
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Project structure

```
src/
├─ data/          curriculum.js (115 lessons) · lessonBodies.js · sqlStarters.js
├─ runtime/       pyodideClient.js · duckdbClient.js (seeded sample schema)
├─ components/    PythonCell · SqlCell · ChurnDemo · ModelSelector · SearchDialog · …
├─ pages/         Home · Section · Lesson · Interview · Glossary
└─ styles/        tokens.css (arcade palette + pixel fonts) · app.css
```

## Status & roadmap

- All 4 sections authored (115 lessons/questions), live Python & SQL runtimes, churn demo, search, progress tracking, interview & glossary pages
- 8-bit pixel-arcade theme with a readable monospace body + tasteful animations
- Deeper PyTorch lessons run locally (in-browser is for the lighter, browser-safe libraries)

---

<div align="center">
<sub>Built by <b>Iris</b> — learning by doing. &nbsp;·&nbsp; <a href="https://iris814.github.io/learning-hub/">Press start</a></sub>
</div>

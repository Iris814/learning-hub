import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { lessonById, sectionById } from '../data/curriculum.js'
import { bodies } from '../data/lessonBodies.js'
import { DifficultyBadge, Est, StatusDot, Tools, Block } from '../components/ui.jsx'
import VSCodeProject from '../components/VSCodeProject.jsx'
import InterviewQA from '../components/InterviewQA.jsx'
import ModelSelector from '../components/ModelSelector.jsx'
import { starterFor } from '../data/sqlStarters.js'
import { useProgress, toggleDone } from '../lib/progress.js'

// Code-split the heavy interactive cells (CodeMirror, DuckDB) so they load only on lesson pages.
const fallback = <div className="cell-hint">Loading…</div>
const PythonCellLazy = lazy(() => import('../components/PythonCell.jsx'))
const SqlCellLazy = lazy(() => import('../components/SqlCell.jsx'))
const ChurnDemoLazy = lazy(() => import('../components/ChurnDemo.jsx'))
const PythonCell = (p) => <Suspense fallback={fallback}><PythonCellLazy {...p} /></Suspense>
const SqlCell = (p) => <Suspense fallback={fallback}><SqlCellLazy {...p} /></Suspense>
const ChurnDemo = (p) => <Suspense fallback={fallback}><ChurnDemoLazy {...p} /></Suspense>

const GOAL = {
  Regression: 'Beat a mean-baseline RMSE, and report R² on a held-out test set.',
  Classification: 'Beat the majority-class baseline — report precision, recall and a confusion matrix, not just accuracy.',
  Clustering: 'Choose k with the elbow / silhouette method, then describe each segment in plain English.',
  'Dim. Reduction': 'Reduce to 2–3 components, plot them, and report the variance explained.',
}

const isLocalOnly = (l) =>
  (l.tools || []).some((t) => /torch|hugging|transformers/i.test(t))

function flatLessons(section) {
  return section.tracks.flatMap((t) => t.lessons)
}

// Minimal inline renderer: handles `code` and **bold**.
function renderInline(text) {
  const out = []
  String(text).split('`').forEach((seg, i) => {
    if (i % 2) { out.push(<code key={`c${i}`}>{seg}</code>); return }
    seg.split(/(\*\*[^*]+\*\*)/g).forEach((part, j) => {
      if (/^\*\*[^*]+\*\*$/.test(part)) out.push(<strong key={`b${i}-${j}`}>{part.slice(2, -2)}</strong>)
      else if (part) out.push(<span key={`t${i}-${j}`}>{part}</span>)
    })
  })
  return out
}

function Prose({ text }) {
  return (
    <div className="prose">
      {String(text).split('\n\n').map((para, i) => (
        <p key={i} style={{ margin: '0 0 12px' }}>{renderInline(para)}</p>
      ))}
    </div>
  )
}

export default function Lesson() {
  const { sectionId, lessonId } = useParams()
  const l = lessonById[lessonId]
  const section = sectionById[sectionId]
  if (!l || !section) return <div className="empty">Lesson not found.</div>

  const flat = flatLessons(section)
  const idx = flat.findIndex((x) => x.id === l.id)
  const prev = flat[idx - 1]
  const next = flat[idx + 1]
  const isSelector = l.id === 'ml-a01'
  const body = bodies[l.id]
  const local = isLocalOnly(l)
  const isSql = section.id === 'sql'
  const done = useProgress().has(l.id)

  return (
    <div>
      <div className="crumbs">
        <Link to="/">Home</Link><span className="sep">/</span>
        <Link to={`/${section.id}`}>{section.title}</Link><span className="sep">/</span>
        {l.track}
      </div>

      <div className="lesson-head">
        <div className="row">
          <DifficultyBadge level={l.difficulty} />
          {l.company && <span className="badge teal">🏢 {l.company}</span>}
          {l.companyType && <span className="badge gray">{l.companyType}</span>}
          {l.isProject && <span className="badge blue">🛠 VS Code project</span>}
          {l.model && <span className="badge teal">{l.model}</span>}
          <StatusDot status={l.status} />
          <Est minutes={l.estMinutes} />
        </div>
        <h1 className="page">{l.title}</h1>
        {l.teaches && <p className="teach">{l.teaches}</p>}
        {l.sourceUrl && (
          <a className="srclink" href={l.sourceUrl} target="_blank" rel="noreferrer">
            ↗ Original question on {l.sourceName}
          </a>
        )}
        <div style={{ marginTop: 12 }}>
          <button className={`btn ${done ? '' : 'ghost'}`} onClick={() => toggleDone(l.id)}>
            {done ? '✓ Completed' : 'Mark complete'}
          </button>
        </div>
      </div>

      {isSelector && (
        <Block tag="Which model when">
          <p className="prose" style={{ marginBottom: 16 }}>
            Pick a problem type to see the classic models that fit — each links to its hands-on project.
          </p>
          <ModelSelector />
        </Block>
      )}

      {/* ---- Authored teaching body (Python/ML/NLP) ---- */}
      {body && !isSelector && (
        <>
          {body.intro && <p className="lede" style={{ margin: '0 0 18px' }}>{body.intro}</p>}
          {body.teach && <Block tag="Learn"><Prose text={body.teach} /></Block>}
          {body.showCode && (
            <Block tag="See it">
              {body.showExplain && <Prose text={body.showExplain} />}
              <PythonCell code={body.showCode} localOnly={local} />
            </Block>
          )}
          {body.doPrompt && (
            <Block tag="Now you — do it">
              <Prose text={body.doPrompt} />
              <PythonCell code={body.starterCode || ''} localOnly={local} />
              {body.solution && (
                <details className="solution-toggle">
                  <summary>Show a solution</summary>
                  <pre>{body.solution}</pre>
                </details>
              )}
            </Block>
          )}
          {body.keyTakeaways?.length > 0 && (
            <Block tag="Key takeaways">
              <ul className="takeaways">
                {body.keyTakeaways.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </Block>
          )}
        </>
      )}

      {/* ---- SQL real-question fields ---- */}
      {l.whatYouDo && !isSelector && !body && (
        <Block tag={l.company ? 'The question' : l.isProject ? "What you'll build" : "What you'll do"}>
          <p className="prose">{l.whatYouDo}</p>
        </Block>
      )}
      {l.schema && <Block tag="Schema"><p className="prose"><code>{l.schema}</code></p></Block>}
      {l.windowFunctions?.length > 0 && <Block tag="Window functions"><Tools tools={l.windowFunctions} /></Block>}
      {l.approachHint && <Block tag="Approach — think CTE-first"><p className="prose">{l.approachHint}</p></Block>}

      {l.id === 'ml-a02' && (
        <Block tag="Live churn predictor">
          <p className="prose" style={{ marginBottom: 12 }}>
            Move the sliders and dropdowns — the predicted probability and the per-feature contributions update instantly.
          </p>
          <ChurnDemo />
        </Block>
      )}

      {isSql && (
        <Block tag="Practice the pattern — sample data">
          <p className="prose" style={{ marginBottom: 10 }}>
            Run window functions live against the hub's sample tables (the exact original question is at the source link above).
          </p>
          <SqlCell query={starterFor(l)} />
        </Block>
      )}

      {/* ---- ML zoo project ---- */}
      {l.isProject && l.dataset && (
        <Block tag="Your project">
          <VSCodeProject dataset={l.dataset} tools={l.tools} brief={l.whatYouDo} goal={GOAL[l.category]} />
        </Block>
      )}

      {/* ---- Interview prep: prefer authored Q&A with answers ---- */}
      {body?.qa?.length > 0 ? (
        <Block tag="Interview prep"><InterviewQA questions={body.qa} /></Block>
      ) : l.interviewQuestions?.length > 0 ? (
        <Block tag="Interview prep"><InterviewQA questions={l.interviewQuestions} /></Block>
      ) : null}

      {l.addressesGap && (
        <div className="callout" style={{ marginTop: 24 }}>
          <span className="i">💡</span>
          <span><strong>Why this matters:</strong> {l.addressesGap}</span>
        </div>
      )}

      {l.source && <p className="est" style={{ marginTop: 20 }}>Seeded from: {l.source}</p>}

      <div className="prevnext">
        {prev ? <Link to={`/${section.id}/${prev.id}`}>← {prev.title}</Link> : <span />}
        {next ? <Link to={`/${section.id}/${next.id}`}>{next.title} →</Link> : <span />}
      </div>
    </div>
  )
}

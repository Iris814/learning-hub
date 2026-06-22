import { Link } from 'react-router-dom'
import { sections, allLessons } from '../data/curriculum.js'
import { useProgress } from '../lib/progress.js'

export default function Home() {
  const total = allLessons.length
  const ready = allLessons.filter((l) => l.status === 'ready').length
  const done = useProgress()
  const doneCount = allLessons.filter((l) => done.has(l.id)).length
  const pct = Math.round((doneCount / total) * 100)
  const tints = ['teal', 'blue', 'amber', 'pink']

  return (
    <div>
      <span className="iris-label">★ Player 1 · Iris — insert coin</span>
      <h1 className="page" style={{ marginTop: 8 }}>
        Learn by doing — Python, ML, NLP & SQL.<span className="blink">_</span>
      </h1>
      <p className="lede">
        One place for everything I'm learning, built to make me interview-ready. Concepts run live
        in the browser; heavier models are guided VS Code projects on real Kaggle data.
      </p>

      <div className="callout" style={{ margin: '20px 0 8px', maxWidth: 640 }}>
        <span className="i">▶</span>
        <span>
          <strong>Start here:</strong> the <Link to="/ml" style={{ color: 'var(--iris-accent)', fontWeight: 700 }}>
            ML Model Zoo</Link> — 12 classic models, each a hands-on project with a verified dataset.
          <span className="est iris-num" style={{ marginLeft: 8 }}>{ready} of {total} lessons ready</span>
        </span>
      </div>

      <div className="progress-card card">
        <div className="progress-top">
          <span className="iris-label">Your progress</span>
          <span className="iris-num progress-pct">{doneCount} / {total} · {pct}%</span>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
      </div>

      <h2 className="sec-title">The four tracks</h2>
      <div className="grid cols-2">
        {sections.map((s, i) => {
          const count = s.tracks.reduce((n, t) => n + t.lessons.length, 0)
          const readyN = s.tracks.reduce(
            (n, t) => n + t.lessons.filter((l) => l.status === 'ready').length, 0,
          )
          return (
            <Link
              key={s.id}
              to={`/${s.id}`}
              className="card seccard"
              style={{ background: `var(--iris-tint-${tints[i % 4]})` }}
            >
              <span className="emoji">{s.emoji}</span>
              <h3>{s.title}</h3>
              <p>{s.blurb}</p>
              <div className="meta">
                <span className="badge gray iris-num">{count} lessons</span>
                {readyN > 0 && <span className="badge up iris-num">{readyN} ready</span>}
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

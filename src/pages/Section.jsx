import { Link, useParams } from 'react-router-dom'
import { sectionById } from '../data/curriculum.js'
import LessonCard from '../components/LessonCard.jsx'

export default function Section() {
  const { sectionId } = useParams()
  const s = sectionById[sectionId]
  if (!s) return <div className="empty">Section not found.</div>

  const count = s.tracks.reduce((n, t) => n + t.lessons.length, 0)

  return (
    <div>
      <div className="crumbs">
        <Link to="/">Home</Link>
        <span className="sep">/</span>
        {s.title}
      </div>

      <span className="iris-label">{count} lessons</span>
      <h1 className="page" style={{ marginTop: 8 }}>
        {s.emoji} {s.title}
      </h1>
      {s.overview && <p className="lede">{s.overview}</p>}

      {s.companies && s.companies.length > 0 && (
        <div className="companies">
          {s.companies.map((c) => (
            <span key={c} className="co">{c}</span>
          ))}
        </div>
      )}

      {s.tracks.map((t) => (
        <div key={t.name}>
          <h2 className="sec-title">{t.name}</h2>
          <div className="grid cols-3">
            {t.lessons.map((l) => (
              <LessonCard key={l.id} lesson={l} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

import { Link } from 'react-router-dom'
import { DifficultyBadge, Est } from './ui.jsx'

export default function LessonCard({ lesson }) {
  const l = lesson
  return (
    <Link to={`/${l.section}/${l.id}`} className="card lcard">
      <div className="top">
        <DifficultyBadge level={l.difficulty} />
        {l.company && <span className="badge teal">🏢 {l.company}</span>}
        {l.isProject && <span className="badge blue">🛠 VS Code</span>}
      </div>
      <h3>{l.title}</h3>
      {l.teaches && <p>{l.teaches}</p>}
      <div className="foot">
        {l.model && <span className="chip">{l.model}</span>}
        {l.dataset && <span className="chip">📊 {l.dataset.name}</span>}
        {l.sourceName && <span className="chip">↗ {l.sourceName}</span>}
        <Est minutes={l.estMinutes} />
      </div>
    </Link>
  )
}

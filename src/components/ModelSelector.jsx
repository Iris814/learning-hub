import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allLessons } from '../data/curriculum.js'

// "Which model when" — built from the zoo lessons themselves so it never drifts.
const zoo = allLessons.filter((l) => l.section === 'ml' && l.category)
const categories = ['All', ...Array.from(new Set(zoo.map((l) => l.category)))]

export default function ModelSelector() {
  const [cat, setCat] = useState('All')
  const shown = cat === 'All' ? zoo : zoo.filter((l) => l.category === cat)

  return (
    <div className="selector">
      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            className={`fbtn ${cat === c ? 'on' : ''}`}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid cols-2">
        {shown.map((l) => (
          <Link key={l.id} to={`/ml/${l.id}`} className="card lcard">
            <div className="top">
              <span className="badge teal">{l.model || l.title}</span>
              <span className="badge gray">{l.category}</span>
            </div>
            <p>{l.teaches}</p>
            <div className="foot">
              {l.dataset && <span className="chip">📊 {l.dataset.name}</span>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

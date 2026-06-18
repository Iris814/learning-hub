import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { sections } from '../data/curriculum.js'
import { useProgress } from '../lib/progress.js'

function lessonCount(s) {
  return s.tracks.reduce((n, t) => n + t.lessons.length, 0)
}

export default function Sidebar() {
  const { sectionId, lessonId } = useParams()
  const done = useProgress()
  const [open, setOpen] = useState(() => ({ [sectionId || 'ml']: true }))

  const toggle = (id) => setOpen((o) => ({ ...o, [id]: !o[id] }))

  return (
    <aside className="sidebar">
      {sections.map((s) => {
        const isOpen = open[s.id] ?? false
        return (
          <div className="sec" key={s.id}>
            <button className="sec-head" onClick={() => toggle(s.id)}>
              <span className="emoji">{s.emoji}</span>
              {s.title}
              <span className="count iris-num">{lessonCount(s)}</span>
              <span className="chev">{isOpen ? '▾' : '▸'}</span>
            </button>
            {isOpen &&
              s.tracks.map((t) => (
                <div className="track" key={t.name}>
                  <div className="track-name">{t.name}</div>
                  {t.lessons.map((l) => (
                    <Link
                      key={l.id}
                      to={`/${s.id}/${l.id}`}
                      className={`lez ${lessonId === l.id ? 'active' : ''}`}
                    >
                      <span className={done.has(l.id) ? 'ready' : 'planned'} />
                      {l.title}
                    </Link>
                  ))}
                </div>
              ))}
          </div>
        )
      })}
    </aside>
  )
}

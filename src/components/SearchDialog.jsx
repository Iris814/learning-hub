import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { allLessons } from '../data/curriculum.js'

export default function SearchDialog() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const h = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); setOpen((o) => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    const pool = allLessons
    if (!term) return pool.slice(0, 8)
    return pool
      .filter((l) =>
        (l.title + ' ' + l.sectionTitle + ' ' + (l.company || '') + ' ' + (l.teaches || ''))
          .toLowerCase().includes(term))
      .slice(0, 12)
  }, [q])

  const go = (l) => { setOpen(false); setQ(''); navigate(`/${l.section}/${l.id}`) }

  if (!open) return null
  return (
    <div className="search-overlay" onClick={() => setOpen(false)}>
      <div className="search-box" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus
          className="search-input"
          placeholder="Search lessons & questions…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) go(results[0]) }}
        />
        <div className="search-results">
          {results.map((l) => (
            <button key={l.id} className="search-row" onClick={() => go(l)}>
              <span className="emoji">{l.sectionEmoji}</span>
              <span className="search-t">{l.title}</span>
              {l.company && <span className="badge teal">{l.company}</span>}
              <span className="search-sec">{l.sectionTitle}</span>
            </button>
          ))}
          {results.length === 0 && <div className="search-empty">No matches.</div>}
        </div>
      </div>
    </div>
  )
}

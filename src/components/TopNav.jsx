import { Link, NavLink } from 'react-router-dom'
import { sections } from '../data/curriculum.js'

export default function TopNav() {
  const openSearch = () =>
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))

  return (
    <header className="topnav">
      <Link to="/" className="brand">
        <span className="dot" />
        Learning Hub <span className="sub">· Iris</span>
      </Link>
      <nav>
        {sections.map((s) => (
          <NavLink key={s.id} to={`/${s.id}`}>{s.title}</NavLink>
        ))}
        <NavLink to="/interview">Interview</NavLink>
        <NavLink to="/glossary">Glossary</NavLink>
      </nav>
      <button className="search-btn" onClick={openSearch} title="Search (⌘K)">
        Search <span className="kbd">⌘K</span>
      </button>
    </header>
  )
}

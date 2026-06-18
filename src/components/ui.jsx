// Small shared UI atoms — kept tiny and dependency-free.

export function DifficultyBadge({ level }) {
  if (!level) return null
  return <span className={`diff ${level}`}>{level}</span>
}

export function Est({ minutes }) {
  if (!minutes) return null
  return <span className="est iris-num">⏱ {minutes} min</span>
}

export function StatusDot({ status }) {
  const ready = status === 'ready'
  return (
    <span className="statusdot">
      <span className={`d ${ready ? 'ready' : 'planned'}`} />
      {ready ? 'Ready' : 'Planned'}
    </span>
  )
}

export function Tools({ tools }) {
  if (!tools || !tools.length) return null
  return (
    <div className="tools">
      {tools.map((t) => (
        <span key={t} className="chip">{t}</span>
      ))}
    </div>
  )
}

export function Block({ tag, children }) {
  return (
    <div className="block">
      <div className="blabel">
        <span className="tag">{tag}</span>
        <span className="line" />
      </div>
      {children}
    </div>
  )
}

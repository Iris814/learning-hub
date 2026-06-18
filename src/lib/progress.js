import { useEffect, useState } from 'react'

const KEY = 'lh.progress.v1'

export function getDone() {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')) }
  catch { return new Set() }
}

export function toggleDone(id) {
  const s = getDone()
  s.has(id) ? s.delete(id) : s.add(id)
  localStorage.setItem(KEY, JSON.stringify([...s]))
  window.dispatchEvent(new Event('lh-progress'))
  return s.has(id)
}

// React hook — re-reads on any progress change (this tab).
export function useProgress() {
  const [done, setDone] = useState(getDone)
  useEffect(() => {
    const h = () => setDone(getDone())
    window.addEventListener('lh-progress', h)
    window.addEventListener('storage', h)
    return () => { window.removeEventListener('lh-progress', h); window.removeEventListener('storage', h) }
  }, [])
  return done
}

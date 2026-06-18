import { useState } from 'react'

// Collapsible interview-prep panel. Answers are revealed on click so it doubles
// as a self-quiz surface. (Model answers can be authored later; for now the
// question itself is the prompt and the reveal shows a "think, then check" cue.)
function QItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="q">
      <button onClick={() => setOpen((o) => !o)}>
        <span className="qn">Q</span>
        <span>{q}</span>
        <span style={{ marginLeft: 'auto', color: 'var(--iris-muted)' }}>{open ? '–' : '+'}</span>
      </button>
      {open && (
        <div className="ans">
          {a || 'Say your answer out loud first, then check your notes / the lesson above. (Model answer to be added.)'}
        </div>
      )}
    </div>
  )
}

export default function InterviewQA({ questions = [] }) {
  if (!questions.length) return null
  return (
    <div className="qa">
      <div className="qhd">
        <span>🎯</span>
        <span className="t">Interview prep — {questions.length} question{questions.length > 1 ? 's' : ''}</span>
      </div>
      {questions.map((item, i) => {
        const q = typeof item === 'string' ? item : item.q
        const a = typeof item === 'string' ? null : item.a
        return <QItem key={i} q={q} a={a} />
      })}
    </div>
  )
}

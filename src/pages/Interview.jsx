import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { allLessons } from '../data/curriculum.js'
import { bodies } from '../data/lessonBodies.js'
import InterviewQA from '../components/InterviewQA.jsx'

// One surface for every interview question across the hub.
function collect() {
  const items = []
  for (const l of allLessons) {
    const b = bodies[l.id]
    const qa = b?.qa?.length ? b.qa : (l.interviewQuestions || []).map((q) => ({ q, a: null }))
    if (qa.length) items.push({ lesson: l, qa })
  }
  return items
}

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'python', label: '🐍 Python' },
  { key: 'ml', label: '🤖 ML' },
  { key: 'nlp', label: '📝 NLP' },
  { key: 'sql', label: '🗄️ SQL' },
]

export default function Interview() {
  const [f, setF] = useState('all')
  const all = useMemo(collect, [])
  const shown = f === 'all' ? all : all.filter((x) => x.lesson.section === f)
  const total = all.reduce((n, x) => n + x.qa.length, 0)

  return (
    <div>
      <div className="crumbs"><Link to="/">Home</Link><span className="sep">/</span>Interview Prep</div>
      <span className="iris-label">{total} questions across every section</span>
      <h1 className="page" style={{ marginTop: 8 }}>🎯 Interview Prep</h1>
      <p className="lede">Every question from every lesson in one place — think out loud, then reveal the model answer. Filter by skill to drill before a screen.</p>

      <div className="selector"><div className="filters">
        {FILTERS.map((x) => (
          <button key={x.key} className={`fbtn ${f === x.key ? 'on' : ''}`} onClick={() => setF(x.key)}>{x.label}</button>
        ))}
      </div></div>

      {shown.map(({ lesson, qa }) => (
        <div key={lesson.id} style={{ marginBottom: 18 }}>
          <Link to={`/${lesson.section}/${lesson.id}`} className="iv-lesson">
            {lesson.sectionEmoji} {lesson.title}
            {lesson.company && <span className="badge teal" style={{ marginLeft: 8 }}>{lesson.company}</span>}
          </Link>
          <InterviewQA questions={qa} />
        </div>
      ))}
    </div>
  )
}

import { useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import { runSql, SAMPLE_SCHEMA } from '../runtime/duckdbClient.js'

export default function SqlCell({ query = 'SELECT * FROM transactions LIMIT 10;' }) {
  const [src, setSrc] = useState(query)
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [showSchema, setShowSchema] = useState(false)

  const run = async () => {
    setBusy(true)
    const res = await runSql(src, { onStatus: setStatus })
    setResult(res)
    setBusy(false)
  }

  return (
    <div className="cell">
      <div className="cell-bar">
        <span className="cell-lang">SQL · DuckDB</span>
        <button className="cell-run" onClick={run} disabled={busy}>
          {busy ? '● running…' : '▶ Run'}
        </button>
        <button className="cell-reset" onClick={() => { setSrc(query); setResult(null) }} disabled={busy}>reset</button>
        <button className="cell-reset" onClick={() => setShowSchema((s) => !s)}>
          {showSchema ? 'hide tables' : 'tables'}
        </button>
        <span className="cell-status">{busy ? status : ''}</span>
      </div>

      {showSchema && (
        <div className="schema-ref">
          <div className="iris-label" style={{ marginBottom: 6 }}>Sample tables (practice the pattern here)</div>
          {SAMPLE_SCHEMA.map((t) => (
            <div key={t.table} className="schema-row">
              <code className="schema-tbl">{t.table}</code>
              <span className="schema-cols">{t.cols}</span>
            </div>
          ))}
        </div>
      )}

      <div className="cell-editor">
        <CodeEditor value={src} onChange={setSrc} lang="sql" />
      </div>

      {result && (
        <div className="cell-output">
          {result.error ? (
            <pre className="cell-err">{result.error}</pre>
          ) : result.rows.length === 0 ? (
            <p className="cell-hint">No rows.</p>
          ) : (
            <div className="restable-wrap">
              <table className="restable">
                <thead>
                  <tr>{result.columns.map((c) => <th key={c}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {result.rows.map((r, i) => (
                    <tr key={i}>{result.columns.map((c) => <td key={c} className="iris-num">{String(r[c])}</td>)}</tr>
                  ))}
                </tbody>
              </table>
              {result.total > result.rows.length && (
                <p className="cell-hint">Showing {result.rows.length} of {result.total} rows.</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

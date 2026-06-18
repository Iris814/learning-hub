import { useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import { runPython } from '../runtime/pyodideClient.js'

export default function PythonCell({ code = '', localOnly = false }) {
  const [src, setSrc] = useState(code)
  const [status, setStatus] = useState('idle')
  const [out, setOut] = useState('')
  const [images, setImages] = useState([])
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const run = async () => {
    setBusy(true); setOut(''); setImages([]); setError(null)
    const res = await runPython(src, { onStatus: setStatus })
    setOut(res.out); setImages(res.images); setError(res.error)
    setBusy(false)
  }

  return (
    <div className="cell">
      <div className="cell-bar">
        <span className="cell-lang">Python</span>
        {localOnly ? (
          <span className="cell-note">local-only (needs PyTorch) — run this in VS Code</span>
        ) : (
          <>
            <button className="cell-run" onClick={run} disabled={busy}>
              {busy ? '● running…' : '▶ Run'}
            </button>
            <button className="cell-reset" onClick={() => { setSrc(code); setOut(''); setImages([]); setError(null) }} disabled={busy}>
              reset
            </button>
            <span className="cell-status">{busy ? status : ''}</span>
          </>
        )}
      </div>
      <div className="cell-editor">
        <CodeEditor value={src} onChange={setSrc} lang="python" />
      </div>
      {(out || error || images.length > 0) && (
        <div className="cell-output">
          {out && <pre className="cell-stdout">{out}</pre>}
          {images.map((b64, i) => (
            <img key={i} className="cell-fig" src={`data:image/png;base64,${b64}`} alt="figure" />
          ))}
          {error && <pre className="cell-err">{error}</pre>}
        </div>
      )}
      {localOnly && (
        <p className="cell-hint">First run downloads Python — only browser-safe libraries work here. This lesson uses PyTorch, so copy the code into VS Code.</p>
      )}
    </div>
  )
}

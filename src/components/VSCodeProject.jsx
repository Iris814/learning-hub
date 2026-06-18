import { useState } from 'react'
import KaggleBadge from './KaggleBadge.jsx'

// Maps a lesson's tools to a sensible `pip install` line for local VS Code work.
const PKG = {
  pandas: 'pandas', numpy: 'numpy', matplotlib: 'matplotlib', seaborn: 'seaborn',
  sklearn: 'scikit-learn', 'scikit-learn': 'scikit-learn',
  xgboost: 'xgboost', lightgbm: 'lightgbm',
  pytorch: 'torch', torch: 'torch', torchvision: 'torchvision',
  huggingface: 'transformers datasets', transformers: 'transformers datasets',
  nltk: 'nltk', gensim: 'gensim', 'python-stdlib': '',
}

function pipLine(tools = []) {
  const pkgs = new Set(['pandas', 'scikit-learn', 'matplotlib'])
  tools.forEach((t) => {
    const m = PKG[t.toLowerCase()]
    if (m) m.split(' ').forEach((p) => p && pkgs.add(p))
  })
  return `pip install ${[...pkgs].join(' ')}`
}

function CopyButton({ text }) {
  const [done, setDone] = useState(false)
  return (
    <button
      className="copybtn"
      onClick={() => {
        navigator.clipboard?.writeText(text)
        setDone(true)
        setTimeout(() => setDone(false), 1200)
      }}
    >
      {done ? '✓ copied' : 'copy'}
    </button>
  )
}

export default function VSCodeProject({ dataset, tools, brief, goal }) {
  const cmd = pipLine(tools)
  return (
    <div className="card vscode">
      <div className="hd">
        <span className="ico">🛠</span>
        <span className="t">
          <span className="s">Do it in VS Code</span>
          Local project
        </span>
      </div>
      <div className="body">
        {dataset && (
          <div className="field">
            <div className="k">Dataset</div>
            <KaggleBadge dataset={dataset} />
            {dataset.why && <p className="prose" style={{ marginTop: 8, fontSize: 13 }}>{dataset.why}</p>}
          </div>
        )}
        {brief && (
          <div className="field">
            <div className="k">Project brief</div>
            <p className="prose" style={{ fontSize: 14 }}>{brief}</p>
          </div>
        )}
        {goal && (
          <div className="field">
            <div className="k">Success criteria</div>
            <div className="goal"><span className="b">✓</span><span>{goal}</span></div>
          </div>
        )}
        <div className="field">
          <div className="k">Setup</div>
          <div className="cmd">
            <span className="p">$</span>
            <span>{cmd}</span>
            <CopyButton text={cmd} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Lazy Pyodide singleton — loads from CDN on first run (not on page load).
// Runs on the main thread for simplicity; fine for short teaching snippets.

const PYODIDE_VERSION = 'v0.27.5'
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`

let pyodidePromise = null

async function boot(onStatus) {
  onStatus?.('Downloading Python runtime…')
  const { loadPyodide } = await import(/* @vite-ignore */ `${INDEX_URL}pyodide.mjs`)
  const pyodide = await loadPyodide({ indexURL: INDEX_URL })
  onStatus?.('Ready')
  return pyodide
}

export function getPyodide(onStatus) {
  if (!pyodidePromise) pyodidePromise = boot(onStatus)
  return pyodidePromise
}

const FIG_CAPTURE = `
import sys, io, base64, json as _json
_imgs = []
if 'matplotlib' in sys.modules:
    import matplotlib.pyplot as _plt
    for _n in _plt.get_fignums():
        _f = _plt.figure(_n)
        _buf = io.BytesIO()
        _f.savefig(_buf, format='png', dpi=110, bbox_inches='tight')
        _imgs.append(base64.b64encode(_buf.getvalue()).decode())
    _plt.close('all')
_json.dumps(_imgs)
`

export async function runPython(code, { onStatus, onStdout } = {}) {
  const pyodide = await getPyodide(onStatus)
  onStatus?.('Running…')

  let out = ''
  const collect = (s) => { out += s + '\n'; onStdout?.(s) }
  pyodide.setStdout({ batched: collect })
  pyodide.setStderr({ batched: collect })

  // Make matplotlib headless before it's imported.
  const wrapped = "import os\nos.environ.setdefault('MPLBACKEND','AGG')\n" + code

  let images = []
  let error = null
  try {
    await pyodide.loadPackagesFromImports(wrapped)
    await pyodide.runPythonAsync(wrapped)
    const b64 = await pyodide.runPythonAsync(FIG_CAPTURE)
    images = JSON.parse(b64)
  } catch (e) {
    error = String(e?.message || e)
  }
  onStatus?.('Ready')
  return { out: out.trimEnd(), images, error }
}

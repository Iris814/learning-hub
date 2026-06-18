import { useState } from 'react'

// Illustrative logistic churn model (coefficients reflect the real Telco drivers:
// short tenure, high charges, month-to-month, fiber, electronic-check raise churn).
const NUM = {
  tenure: { mean: 32, std: 24, coef: -1.3, label: 'Tenure (months)', min: 0, max: 72 },
  charges: { mean: 65, std: 30, coef: 0.7, label: 'Monthly charges ($)', min: 18, max: 119 },
}
const CAT = {
  contract: { label: 'Contract', options: { 'Month-to-month': 1.4, 'One year': -0.4, 'Two year': -1.6 } },
  internet: { label: 'Internet', options: { 'Fiber optic': 0.7, DSL: -0.1, None: -0.7 } },
  payment: { label: 'Payment', options: { 'Electronic check': 0.6, 'Mailed check': -0.1, 'Bank transfer': -0.3, 'Credit card': -0.3 } },
}
const INTERCEPT = -0.4

function sigmoid(z) { return 1 / (1 + Math.exp(-z)) }

export default function ChurnDemo() {
  const [v, setV] = useState({ tenure: 6, charges: 90, contract: 'Month-to-month', internet: 'Fiber optic', payment: 'Electronic check' })

  const contribs = [
    { name: 'Tenure', val: NUM.tenure.coef * (v.tenure - NUM.tenure.mean) / NUM.tenure.std },
    { name: 'Monthly charges', val: NUM.charges.coef * (v.charges - NUM.charges.mean) / NUM.charges.std },
    { name: `Contract: ${v.contract}`, val: CAT.contract.options[v.contract] },
    { name: `Internet: ${v.internet}`, val: CAT.internet.options[v.internet] },
    { name: `Payment: ${v.payment}`, val: CAT.payment.options[v.payment] },
  ]
  const logit = INTERCEPT + contribs.reduce((s, c) => s + c.val, 0)
  const prob = sigmoid(logit)
  const maxAbs = Math.max(...contribs.map((c) => Math.abs(c.val)), 1)
  const sorted = [...contribs].sort((a, b) => Math.abs(b.val) - Math.abs(a.val))

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const setNum = (k) => (e) => setV({ ...v, [k]: Number(e.target.value) })

  const riskColor = prob > 0.6 ? 'var(--iris-down)' : prob > 0.35 ? 'var(--iris-warn)' : 'var(--iris-up)'

  return (
    <div className="card churn">
      <div className="churn-grid">
        <div className="churn-inputs">
          {Object.entries(NUM).map(([k, c]) => (
            <label key={k} className="churn-field">
              <span className="iris-label">{c.label}: <b className="iris-num">{v[k]}</b></span>
              <input type="range" min={c.min} max={c.max} value={v[k]} onChange={setNum(k)} />
            </label>
          ))}
          {Object.entries(CAT).map(([k, c]) => (
            <label key={k} className="churn-field">
              <span className="iris-label">{c.label}</span>
              <select value={v[k]} onChange={set(k)}>
                {Object.keys(c.options).map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
          ))}
        </div>

        <div className="churn-out">
          <div className="iris-label">Predicted churn probability</div>
          <div className="churn-prob iris-num" style={{ color: riskColor }}>{(prob * 100).toFixed(1)}%</div>
          <div className="churn-meter"><div className="churn-meter-fill" style={{ width: `${prob * 100}%`, background: riskColor }} /></div>

          <div className="iris-label" style={{ marginTop: 18 }}>Why — feature contributions</div>
          <div className="churn-bars">
            {sorted.map((c) => {
              const up = c.val > 0
              return (
                <div key={c.name} className="churn-bar-row">
                  <span className="churn-bar-name">{c.name}</span>
                  <div className="churn-bar-track">
                    <div className="churn-bar" style={{
                      width: `${(Math.abs(c.val) / maxAbs) * 100}%`,
                      background: up ? 'var(--iris-down)' : 'var(--iris-up)',
                      marginLeft: up ? '50%' : `${50 - (Math.abs(c.val) / maxAbs) * 50}%`,
                    }} />
                  </div>
                  <span className="churn-bar-val iris-num" style={{ color: up ? 'var(--iris-down)' : 'var(--iris-up)' }}>
                    {up ? '+' : ''}{c.val.toFixed(2)}
                  </span>
                </div>
              )
            })}
          </div>
          <p className="cell-hint">Red pushes churn <b>up</b>, green pushes it <b>down</b>. Move a slider and watch it react.</p>
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'

// One concept, three languages — anchor your strongest skill (SQL) to the weaker ones.
const ROWS = [
  { concept: 'Filter rows', sql: 'WHERE amount > 100', pandas: "df[df['amount'] > 100]", py: 'if amount > 100:' },
  { concept: 'Group + aggregate', sql: 'GROUP BY plan, SUM(amount)', pandas: "df.groupby('plan')['amount'].sum()", py: 'totals[plan] += amount' },
  { concept: 'Count by category', sql: 'GROUP BY plan, COUNT(*)', pandas: "df['plan'].value_counts()", py: 'collections.Counter(plans)' },
  { concept: 'Conditional / CASE', sql: "CASE WHEN x>0 THEN 'pos' ELSE 'neg' END", pandas: "np.where(df['x']>0,'pos','neg')", py: "'pos' if x>0 else 'neg'" },
  { concept: 'Distinct values', sql: 'SELECT DISTINCT city', pandas: "df['city'].unique()", py: 'set(cities)' },
  { concept: 'Sort', sql: 'ORDER BY amount DESC', pandas: "df.sort_values('amount', ascending=False)", py: 'sorted(rows, key=..., reverse=True)' },
  { concept: 'Top-N', sql: 'ORDER BY amount DESC LIMIT 5', pandas: "df.nlargest(5, 'amount')", py: 'sorted(...)[:5]' },
  { concept: 'Join / merge', sql: 'JOIN users USING (user_id)', pandas: "df.merge(users, on='user_id')", py: 'lookup[user_id]' },
  { concept: 'New column', sql: 'amount * 1.1 AS gross', pandas: "df['gross'] = df['amount']*1.1", py: 'gross = amount*1.1' },
  { concept: 'Rank within group', sql: 'RANK() OVER (PARTITION BY plan ORDER BY amount DESC)', pandas: "df.groupby('plan')['amount'].rank(ascending=False)", py: '— (manual sort per group)' },
  { concept: 'Running total', sql: 'SUM(x) OVER (ORDER BY d)', pandas: "df['x'].cumsum()", py: 'total += x' },
  { concept: 'Bucket / quartiles', sql: 'NTILE(4) OVER (ORDER BY amount)', pandas: "pd.qcut(df['amount'], 4)", py: '— (manual thresholds)' },
  { concept: 'Percent of total', sql: 'x / SUM(x) OVER ()', pandas: "df['x'] / df['x'].sum()", py: 'x / total' },
  { concept: 'Prev row (lag)', sql: 'LAG(x) OVER (ORDER BY d)', pandas: "df['x'].shift(1)", py: 'rows[i-1]' },
  { concept: 'Missing values', sql: 'COALESCE(x, 0)', pandas: "df['x'].fillna(0)", py: 'x if x is not None else 0' },
]

export default function Glossary() {
  return (
    <div>
      <div className="crumbs"><Link to="/">Home</Link><span className="sep">/</span>Glossary</div>
      <span className="iris-label">One concept, three languages</span>
      <h1 className="page" style={{ marginTop: 8 }}>🔁 Glossary</h1>
      <p className="lede">The same idea in SQL, pandas, and plain Python — use the SQL you already know as the anchor for the rest.</p>

      <div className="card" style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="restable glossary">
          <thead>
            <tr><th>Concept</th><th>SQL</th><th>pandas</th><th>Python</th></tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.concept}>
                <td className="gconcept">{r.concept}</td>
                <td><code>{r.sql}</code></td>
                <td><code>{r.pandas}</code></td>
                <td><code>{r.py}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

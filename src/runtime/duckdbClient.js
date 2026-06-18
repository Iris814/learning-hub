// Lazy DuckDB-WASM singleton with a seeded fintech-style sample schema,
// so the real interview-question PATTERNS can be practiced in-browser.
import * as duckdb from '@duckdb/duckdb-wasm'

let dbPromise = null

// A small, realistic sample schema covering the common interview patterns:
// users, transactions, events, subscriptions.
const SEED = [
  `CREATE TABLE users AS
   SELECT i AS user_id,
          DATE '2024-01-01' + CAST((i*7) % 540 AS INTEGER) AS signup_date,
          CASE (i % 5) WHEN 0 THEN 'New York' WHEN 1 THEN 'San Francisco'
               WHEN 2 THEN 'London' WHEN 3 THEN 'Austin' ELSE 'Chicago' END AS city,
          CASE (i % 3) WHEN 0 THEN 'free' WHEN 1 THEN 'pro' ELSE 'enterprise' END AS plan
   FROM range(1, 201) AS t(i);`,

  `CREATE TABLE transactions AS
   SELECT s AS txn_id,
          1 + (s % 200) AS user_id,
          ROUND(10 + ((s*13) % 490) + (s % 7) * 1.5, 2) AS amount,
          CASE WHEN s % 11 = 0 THEN 'failed' ELSE 'completed' END AS status,
          CASE (s % 4) WHEN 0 THEN 'card' WHEN 1 THEN 'apple_pay'
               WHEN 2 THEN 'paypal' ELSE 'bank_transfer' END AS payment_method,
          TIMESTAMP '2024-01-01 00:00:00' + (((s*37) % 525600) * INTERVAL '1' MINUTE) AS created_at
   FROM range(1, 2001) AS t(s);`,

  `CREATE TABLE events AS
   SELECT s AS event_id,
          1 + (s % 200) AS user_id,
          CASE (s % 4) WHEN 0 THEN 'view' WHEN 1 THEN 'click'
               WHEN 2 THEN 'add_to_cart' ELSE 'purchase' END AS event_type,
          TIMESTAMP '2024-01-01 00:00:00' + (((s*53) % 525600) * INTERVAL '1' MINUTE) AS created_at
   FROM range(1, 3001) AS t(s);`,

  `CREATE TABLE subscriptions AS
   SELECT i AS sub_id,
          1 + (i % 200) AS user_id,
          DATE '2024-01-01' + CAST((i*9) % 400 AS INTEGER) AS started_at,
          CASE WHEN i % 3 = 0 THEN DATE '2024-01-01' + CAST(((i*9) % 400) + 90 + (i % 120) AS INTEGER) END AS ended_at,
          ROUND(9 + (i % 6) * 10, 2) AS mrr
   FROM range(1, 201) AS t(i);`,
]

export const SAMPLE_SCHEMA = [
  { table: 'users', cols: 'user_id, signup_date, city, plan' },
  { table: 'transactions', cols: 'txn_id, user_id, amount, status, payment_method, created_at' },
  { table: 'events', cols: 'event_id, user_id, event_type, created_at' },
  { table: 'subscriptions', cols: 'sub_id, user_id, started_at, ended_at, mrr' },
]

async function boot(onStatus) {
  onStatus?.('Loading SQL engine…')
  const bundles = duckdb.getJsDelivrBundles()
  const bundle = await duckdb.selectBundle(bundles)
  const worker = await duckdb.createWorker(bundle.mainWorker)
  const logger = new duckdb.ConsoleLogger(duckdb.LogLevel.ERROR)
  const db = new duckdb.AsyncDuckDB(logger, worker)
  await db.instantiate(bundle.mainModule, bundle.pthreadWorker)
  const conn = await db.connect()
  onStatus?.('Seeding sample data…')
  for (const stmt of SEED) await conn.query(stmt)
  onStatus?.('Ready')
  return { db, conn }
}

export function getDuckDB(onStatus) {
  if (!dbPromise) dbPromise = boot(onStatus)
  return dbPromise
}

function normalize(v) {
  if (typeof v === 'bigint') return Number(v)
  if (v instanceof Date) return v.toISOString().slice(0, 19).replace('T', ' ')
  return v
}

export async function runSql(sql, { onStatus } = {}) {
  const { conn } = await getDuckDB(onStatus)
  onStatus?.('Running…')
  try {
    const res = await conn.query(sql)
    const columns = res.schema.fields.map((f) => f.name)
    const rows = res.toArray().slice(0, 200).map((r) => {
      const o = {}
      for (const c of columns) o[c] = normalize(r[c])
      return o
    })
    onStatus?.('Ready')
    return { columns, rows, total: res.numRows, error: null }
  } catch (e) {
    onStatus?.('Ready')
    return { columns: [], rows: [], total: 0, error: String(e?.message || e) }
  }
}

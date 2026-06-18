// Pattern-appropriate starter queries against the seeded sample schema,
// so each real interview question has a runnable place to practice its pattern.
const STARTERS = {
  running: `-- Running total of each user's spend over time
SELECT user_id, created_at, amount,
       SUM(amount) OVER (PARTITION BY user_id ORDER BY created_at
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM transactions
ORDER BY user_id, created_at
LIMIT 50;`,

  rank: `-- Rank users by total completed spend (ties share a rank)
WITH spend AS (
  SELECT user_id, SUM(amount) AS total
  FROM transactions WHERE status = 'completed'
  GROUP BY user_id
)
SELECT user_id, total, RANK() OVER (ORDER BY total DESC) AS rnk
FROM spend ORDER BY rnk LIMIT 10;`,

  mom: `-- Month-over-month revenue growth with LAG
WITH m AS (
  SELECT date_trunc('month', created_at) AS month, SUM(amount) AS revenue
  FROM transactions WHERE status = 'completed'
  GROUP BY 1
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / LAG(revenue) OVER (ORDER BY month), 1) AS mom_pct
FROM m ORDER BY month;`,

  percent: `-- Revenue share by payment method (percent of total)
SELECT payment_method,
       SUM(amount) AS revenue,
       ROUND(100.0 * SUM(amount) / SUM(SUM(amount)) OVER (), 1) AS pct_of_total
FROM transactions WHERE status = 'completed'
GROUP BY payment_method ORDER BY revenue DESC;`,

  cohort: `-- Signup cohorts by month
SELECT date_trunc('month', signup_date) AS cohort_month, COUNT(*) AS users
FROM users GROUP BY 1 ORDER BY 1;`,

  session: `-- Sessionize events with a 30-minute inactivity rule
SELECT user_id, created_at,
       CASE WHEN created_at - LAG(created_at) OVER (PARTITION BY user_id ORDER BY created_at)
                 > INTERVAL '30' MINUTE
            OR LAG(created_at) OVER (PARTITION BY user_id ORDER BY created_at) IS NULL
            THEN 1 ELSE 0 END AS is_new_session
FROM events ORDER BY user_id, created_at LIMIT 50;`,

  median: `-- Median transaction amount by payment method
SELECT payment_method,
       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount) AS median_amount
FROM transactions GROUP BY payment_method ORDER BY median_amount DESC;`,

  dedup: `-- Near-duplicate charges: same user + amount, time since previous identical charge
SELECT user_id, amount, created_at,
       LAG(created_at) OVER (PARTITION BY user_id, amount ORDER BY created_at) AS prev_same_charge
FROM transactions ORDER BY user_id, amount, created_at LIMIT 50;`,

  funnel: `-- Event funnel: count by step
SELECT event_type, COUNT(*) AS n, COUNT(DISTINCT user_id) AS users
FROM events GROUP BY event_type ORDER BY n DESC;`,

  lag: `-- Day-over-day change with LAG
WITH d AS (
  SELECT CAST(created_at AS DATE) AS day, SUM(amount) AS revenue
  FROM transactions WHERE status = 'completed'
  GROUP BY 1
)
SELECT day, revenue, revenue - LAG(revenue) OVER (ORDER BY day) AS day_change
FROM d ORDER BY day LIMIT 50;`,
}

const DEFAULT = `-- Explore the sample data, then build the query
SELECT * FROM transactions LIMIT 10;`

export function starterFor(lesson) {
  const p = (lesson.pattern || lesson.category || lesson.teaches || '').toLowerCase()
  if (/run|cumulat/.test(p)) return STARTERS.running
  if (/rank|top-?n|leaderboard|nth|best-?selling|whale|active/.test(p)) return STARTERS.rank
  if (/month|mom|year|yoy|period|growth/.test(p)) return STARTERS.mom
  if (/percent|pareto|ntile|concentration|share/.test(p)) return STARTERS.percent
  if (/cohort|retention/.test(p)) return STARTERS.cohort
  if (/session/.test(p)) return STARTERS.session
  if (/median|percentile|distribution/.test(p)) return STARTERS.median
  if (/dedup|duplicate|near-?dup|consecutive-row|time-gap/.test(p)) return STARTERS.dedup
  if (/funnel|conversion|next-?event|sequence/.test(p)) return STARTERS.funnel
  if (/gap|island|streak|lag|lead/.test(p)) return STARTERS.lag
  return DEFAULT
}

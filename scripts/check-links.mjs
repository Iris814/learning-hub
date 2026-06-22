#!/usr/bin/env node
/**
 * Verify every external `sourceUrl` in the curriculum still resolves.
 *
 *   npm run check-links
 *
 * Exits non-zero if any link is dead (4xx/5xx) so it can gate CI. A 429 is
 * treated as a warning, not a failure — some sources (e.g. StrataScratch)
 * rate-limit/bot-block automated HEAD requests but resolve fine in a browser.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = readFileSync(join(root, 'src/data/curriculum.js'), 'utf8')

const urls = [...new Set(
  [...src.matchAll(/"sourceUrl"\s*:\s*"([^"]+)"/g)].map((m) => m[1]),
)].sort()

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ' +
  'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'

let dead = 0
let rateLimited = 0

for (const url of urls) {
  let status = 0
  try {
    const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': UA } })
    status = res.status
  } catch {
    status = 0
  }

  let tag = 'ok'
  if (status === 429) {
    tag = 'rate-limited (skip)'
    rateLimited++
  } else if (status < 200 || status >= 400) {
    tag = 'DEAD'
    dead++
  }
  console.log(`${String(status).padEnd(4)} ${tag.padEnd(20)} ${url}`)
}

console.log(`\n${urls.length} links · ${dead} dead · ${rateLimited} rate-limited`)
process.exit(dead > 0 ? 1 : 0)

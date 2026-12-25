// Copies the public Botifiy API docs (the Markdown copy of every page on botifiy.com) into the agent skill's
// references, and rewrites their links to local relative paths so the skill works offline.
// The docs site is the source of truth: never edit skills/botifiy-whatsapp-api/references by hand.
//
//   node scripts/sync.mjs           # write the references
//   node scripts/sync.mjs --check   # exit 1 if the references differ from the live docs (CI)
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const DOCS = 'https://botifiy.com/whatsapp-api/docs'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const refDir = join(root, 'skills/botifiy-whatsapp-api/references')
const check = process.argv.includes('--check')

async function get(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'botifiy-skill-sync' } })
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
  return res.text()
}

// docs.md -> index.md, quickstart.md -> quickstart.md, reference/x.md -> reference/x.md
const localPath = (url) => {
  const rest = url.slice(DOCS.length)
  return rest === '.md' ? 'index.md' : rest.replace(/^\//, '')
}

const files = new Map()
const index = await get(`${DOCS}.md`)
files.set('index.md', index)
const pages = [...new Set([...index.matchAll(/https:\/\/botifiy\.com\/whatsapp-api\/docs\/[A-Za-z0-9/_-]+\.md/g)].map((m) => m[0]))]
for (const url of pages) files.set(localPath(url), await get(url))

const relativeTo = (from, target) => {
  const rel = relative(dirname(from), target)
  return rel.startsWith('.') ? rel : `./${rel}`
}

// Link every docs .md URL to the local copy, relative to the file that links it.
// Site links without a domain (](/whatsapp-api/...)) don't open outside botifiy.com: a docs page becomes its
// local copy when the skill has one, and anything else becomes a full https://botifiy.com URL.
for (const [path, text] of files) {
  files.set(
    path,
    text
      .replace(/https:\/\/botifiy\.com\/whatsapp-api\/docs(\.md|\/[A-Za-z0-9/_-]+\.md)/g, (url) => {
        const target = localPath(url)
        return files.has(target) ? relativeTo(path, target) : url
      })
      .replace(/\]\((\/[^)\s#]*)(#[^)\s]*)?\)/g, (_, href, anchor = '') => {
        const docs = /^\/whatsapp-api\/docs(\/[A-Za-z0-9/_-]+)?\/?$/.exec(href)
        if (docs) {
          const target = localPath(`${DOCS}${docs[1] ?? ''}.md`)
          if (files.has(target)) return `](${relativeTo(path, target)}${anchor})`
        }
        return `](https://botifiy.com${href}${anchor})`
      }),
  )
}

const listFiles = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true }).filter((f) => String(f).endsWith('.md')).map((f) => String(f).split('\\').join('/'))
    : []

if (check) {
  const current = new Set(listFiles(refDir))
  const stale = []
  for (const [path, text] of files) {
    if (!current.has(path) || readFileSync(join(refDir, path), 'utf8') !== text) stale.push(path)
    current.delete(path)
  }
  stale.push(...[...current].map((p) => `${p} (removed from the docs)`))
  if (stale.length) {
    console.error(`References are out of date with ${DOCS} (run node scripts/sync.mjs):\n- ${stale.join('\n- ')}`)
    process.exit(1)
  }
  console.log(`References match the live docs (${files.size} files).`)
} else {
  rmSync(refDir, { recursive: true, force: true })
  for (const [path, text] of files) {
    mkdirSync(dirname(join(refDir, path)), { recursive: true })
    writeFileSync(join(refDir, path), text)
  }
  console.log(`Wrote ${files.size} reference files to ${relative(root, refDir)}`)
}

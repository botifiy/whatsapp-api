// Every link in the skill must open where the skill is used (an agent's machine, not botifiy.com):
// no site-relative links (](/...)), and every relative link points to a file in the skill.
//   node scripts/check-links.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const skillDir = join(dirname(fileURLToPath(import.meta.url)), '../skills/botifiy-whatsapp-api')
const files = readdirSync(skillDir, { recursive: true })
  .map((f) => String(f).split('\\').join('/'))
  .filter((f) => f.endsWith('.md'))

const problems = []
for (const file of files) {
  const text = readFileSync(join(skillDir, file), 'utf8')
  for (const [, href] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (href.startsWith('/')) problems.push(`${file}: site-relative link ${href}`)
    else if (!/^[a-z]+:|^#/.test(href)) {
      const target = join(dirname(join(skillDir, file)), href.split('#')[0])
      if (!existsSync(target)) problems.push(`${file}: ${href} does not exist`)
    }
  }
}
if (problems.length) {
  console.error(`Broken links in the skill:\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log(`Every link in the skill opens (${files.length} files).`)

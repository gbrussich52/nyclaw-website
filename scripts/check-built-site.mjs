// classification: PUBLIC
// Claude Opus 5.5, 2026-12-10, why: run lib/builtGate.ts against the real build. Runs after
// `npm run build` in CI and fails the job on any broken link, missing anchor, missing next step
// or missing footer link. Needs Node 23.6 or newer (imports .ts directly); CI runs Node 24.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative, dirname } from 'node:path'
import { ATOMS, CALL, CONTACT, FOOTER_GROUPS, FOOTER_LEGAL } from '../lib/atoms.ts'
import { checkBuiltSite } from '../lib/builtGate.ts'

const ROOT = process.cwd()
const APP_OUT = join(ROOT, '.next/server/app')
const walk = (dir, out = []) => {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

const pages = new Map()
for (const file of walk(APP_OUT).filter((f) => f.endsWith('.html'))) {
  const rel = relative(APP_OUT, file).replace(/\.html$/, '')
  if (rel.split('/').some((part) => part.startsWith('_'))) continue
  pages.set(rel === 'index' ? '/' : `/${rel}`, readFileSync(file, 'utf8'))
}
if (pages.size < 20) {
  console.error(`check-built-site: only ${pages.size} prerendered pages found in ${APP_OUT}; run npm run build first`)
  process.exit(1)
}

const publicFiles = new Set(walk(join(ROOT, 'public')).map((f) => '/' + relative(join(ROOT, 'public'), f)))
// Metadata routes (sitemap.xml, robots.txt, icons) are built as .body files beside the HTML.
for (const f of walk(APP_OUT).filter((f) => f.endsWith('.body'))) publicFiles.add('/' + relative(APP_OUT, f).replace(/\.body$/, ''))

const dynamicRoutes = walk(join(ROOT, 'app'))
  .filter((f) => /\/(page|route)\.(tsx?|jsx?)$/.test(f))
  .map((f) => '/' + relative(join(ROOT, 'app'), dirname(f)))
  .map((r) => (r === '/' || r === '/.' ? '/' : r.replace(/\/\([^)]+\)/g, '')))
  .filter((r) => !r.includes('[') && !pages.has(r))

const problems = checkBuiltSite({
  pages,
  publicFiles,
  dynamicRoutes,
  atoms: ATOMS,
  closes: { contact: CONTACT, call: CALL },
  footer: [...FOOTER_GROUPS.flatMap((g) => g.paths), ...FOOTER_LEGAL],
  callHost: 'calendly.com',
})

console.log(`check-built-site: ${pages.size} pages, ${publicFiles.size} public files, ${dynamicRoutes.length} on-request routes`)
if (problems.length) {
  console.error(`check-built-site: ${problems.length} problem(s)`)
  for (const p of problems) console.error('  - ' + p)
  process.exit(1)
}
console.log('check-built-site: every link lands, every page hands on, every footer is whole')

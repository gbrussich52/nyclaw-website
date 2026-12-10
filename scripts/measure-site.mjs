// classification: PUBLIC
// Claude Opus 5.5, 2026-12-10, why: one repeatable before/after number for the site's weight.
// Runs after `npm run build`. Reads the prerendered HTML in .next/server/app, adds up the
// JS and CSS each page loads from .next/static, and the bytes shipped from public/.
// Prints a table and writes JSON to $SITE_MEASURE_OUT (default /tmp/site-measure.json).
// Never fails the build: a missing file is reported, not thrown.
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'
import { gzipSync } from 'node:zlib'

const ROOT = process.cwd()
const APP = join(ROOT, '.next/server/app')
const OUT = process.env.SITE_MEASURE_OUT || '/tmp/site-measure.json'

function walk(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const s = statSync(p)
    if (s.isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

const gz = (buf) => gzipSync(buf, { level: 9 }).length
const kb = (n) => (n / 1024).toFixed(1)

const assetCache = new Map()
function asset(urlPath) {
  if (assetCache.has(urlPath)) return assetCache.get(urlPath)
  const file = join(ROOT, '.next', decodeURIComponent(urlPath.replace(/^\/_next\//, '')))
  let res = { raw: 0, gzip: 0, missing: true }
  if (existsSync(file)) {
    const buf = readFileSync(file)
    res = { raw: buf.length, gzip: gz(buf), missing: false }
  }
  assetCache.set(urlPath, res)
  return res
}

const pages = []
for (const file of walk(APP).filter((f) => f.endsWith('.html'))) {
  const rel = relative(APP, file).replace(/\.html$/, '')
  if (rel.startsWith('_') || rel.includes('/_')) continue
  const route = rel === 'index' ? '/' : `/${rel}`
  const html = readFileSync(file)
  const text = html.toString('utf8')
  // Only files the page actually loads (src= or href=), not paths mentioned in inline manifests.
  const js = [...new Set([...text.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+?\.js)"/g)].map((m) => m[1]))]
  const css = [...new Set([...text.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+?\.css)"/g)].map((m) => m[1]))]
  const sum = (list) => list.reduce((a, u) => { const s = asset(u); return { raw: a.raw + s.raw, gzip: a.gzip + s.gzip } }, { raw: 0, gzip: 0 })
  pages.push({
    route,
    htmlRaw: html.length,
    htmlGzip: gz(html),
    jsFiles: js.length,
    js: sum(js),
    css: sum(css),
    links: (text.match(/<a\s/g) || []).length,
  })
}
pages.sort((a, b) => a.route.localeCompare(b.route))

const publicFiles = walk(join(ROOT, 'public'))
const publicBytes = publicFiles.reduce((a, f) => a + statSync(f).size, 0)
const staticJs = walk(join(ROOT, '.next/static')).filter((f) => f.endsWith('.js'))
const staticJsBytes = staticJs.reduce((a, f) => a + statSync(f).size, 0)

const avg = (key, sub) => pages.length ? pages.reduce((a, p) => a + (sub ? p[key][sub] : p[key]), 0) / pages.length : 0
const summary = {
  measuredAt: new Date().toISOString(),
  prerenderedPages: pages.length,
  publicFiles: publicFiles.length,
  publicKB: Number(kb(publicBytes)),
  allClientJsKB: Number(kb(staticJsBytes)),
  avgPageJsGzipKB: Number(kb(avg('js', 'gzip'))),
  avgPageHtmlGzipKB: Number(kb(avg('htmlGzip'))),
  homeJsGzipKB: Number(kb(pages.find((p) => p.route === '/')?.js.gzip ?? 0)),
  homeHtmlGzipKB: Number(kb(pages.find((p) => p.route === '/')?.htmlGzip ?? 0)),
  missingAssets: [...assetCache].filter(([, v]) => v.missing).map(([k]) => k),
}

console.log('SITE MEASURE', JSON.stringify(summary))
console.log('route | html gz KB | js files | js gz KB | css gz KB | <a> links')
for (const p of pages) {
  console.log(`${p.route} | ${kb(p.htmlGzip)} | ${p.jsFiles} | ${kb(p.js.gzip)} | ${kb(p.css.gzip)} | ${p.links}`)
}
try {
  writeFileSync(OUT, JSON.stringify({ summary, pages }, null, 2))
} catch (error) {
  console.log(`could not write ${OUT}: ${error.message}`)
}

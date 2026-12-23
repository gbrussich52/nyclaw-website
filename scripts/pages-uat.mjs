// classification: PUBLIC
/**
 * Browser gate: every page in the sitemap, on a phone and a desktop. Fails on a bad status, a script error, a missing file, content
 * cut off at the right edge, or a centered line that is not centered. Claude Opus 5.6, 2026-12-23.
 *
 * globals.css clips sideways overflow, so a too-wide page never scrolls and a scrollWidth check can never fail. This looks for text
 * and controls past the edge instead.
 */
import puppeteer from 'puppeteer-core'
import { mkdir, writeFile } from 'node:fs/promises'

const base = process.env.UAT_BASE_URL || 'http://127.0.0.1:4388'
const output = process.env.UAT_OUTPUT
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)

const inspect = () => {
  const out = []
  const name = (el) => `"${(el.textContent || el.tagName).trim().slice(0, 50)}"`
  for (const el of document.body.querySelectorAll('*')) {
    const says = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || el.matches('button, input, select, textarea')
    const box = el.getBoundingClientRect()
    if (!says || !box.width || !box.height || box.right <= innerWidth + 1 || !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue
    let up = el
    while (up && up !== document.body && getComputedStyle(up).overflowX === 'visible') up = up.parentElement
    if (!up || up === document.body) { out.push(`cut off at the right edge: ${name(el)}`); break }
  }
  for (const p of document.querySelectorAll('main p')) {
    const parent = p.parentElement, css = getComputedStyle(parent), box = p.getBoundingClientRect(), around = parent.getBoundingClientRect()
    if (getComputedStyle(p).textAlign !== 'center' || !box.width || (css.display.includes('flex') && css.flexDirection.startsWith('row')) || css.display.includes('grid')) continue
    const left = box.left - around.left - parseFloat(css.paddingLeft), right = around.right - parseFloat(css.paddingRight) - box.right
    if (Math.abs(left - right) > 4) { out.push(`centered text sits off center: ${name(p)}`); break }
  }
  return out
}

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
const checks = []
for (const path of paths) {
  const page = await browser.newPage()
  const problems = new Set()
  page.on('pageerror', (e) => problems.add(`script error: ${e.message}`))
  // /_vercel/* exists only on Vercel.
  page.on('response', (r) => { const u = new URL(r.url()); if (u.origin === new URL(base).origin && r.status() >= 400 && !u.pathname.startsWith('/_vercel/')) problems.add(`${r.status()} ${u.pathname}`) })
  try {
    await page.goto(base + path, { waitUntil: 'load' })
    for (const width of [375, 1280]) {
      await page.setViewport({ width, height: 850 })
      await new Promise((r) => setTimeout(r, 120))
      for (const p of await page.evaluate(inspect)) problems.add(`${width}px ${p}`)
    }
  } catch (error) {
    problems.add(error.message.split('\n')[0])
  }
  await page.close()
  checks.push({ name: path, ok: !problems.size, problems: [...problems] })
  if (problems.size) console.error('FAIL', path, [...problems].join('; '))
}
await browser.close()
if (checks.length < 20) { console.error(`FAIL only ${checks.length} pages in the sitemap`); process.exitCode = 1 }
if (checks.some((c) => !c.ok)) process.exitCode = 1
if (output) { await mkdir(output, { recursive: true }); await writeFile(`${output}/report.json`, JSON.stringify({ ok: !process.exitCode, checks }, null, 2)) }
console.log(JSON.stringify({ passed: checks.filter((c) => c.ok).length, total: checks.length }))

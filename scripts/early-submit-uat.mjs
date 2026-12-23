// classification: PUBLIC
/**
 * Browser gate: a visitor on a slow connection fills in a lead form and presses the button before the page's scripts have loaded.
 * The lead must still arrive, whole. Every contact POST is mocked. Claude Opus 5.6, 2026-12-23.
 */
import puppeteer from 'puppeteer-core'
import { mkdir, writeFile } from 'node:fs/promises'

const base = process.env.UAT_BASE_URL || 'http://127.0.0.1:4388'
const output = process.env.UAT_OUTPUT
const HOLD_MS = 2500 // how long the page's scripts are held back
const EMAIL = 'fictional@example.com'
const FORMS = [
  { name: 'home guide', path: '/', form: '#playbook-guide form', fill: { '#playbook-email': EMAIL }, need: ['name'] },
  { name: 'resources guide', path: '/resources', form: 'div.md\\:sticky form', fill: { '#firstName': 'Fictional Reviewer', '#email': EMAIL }, need: ['name'] },
  {
    name: 'contact', path: '/', form: '#contact form',
    fill: { '#contact-name': 'Fictional Reviewer', '#contact-email': EMAIL },
    pick: ['#contact-business-type', '#contact-challenge'], need: ['name', 'businessType', 'challenge'],
  },
  {
    name: 'law firm request', path: '/law-firm-workflows', form: 'form:has(#workflow-website)',
    fill: { 'form:has(#workflow-website) input[autocomplete="name"]': 'Fictional Reviewer', 'form:has(#workflow-website) input[type="email"]': EMAIL, 'form:has(#workflow-website) input[autocomplete="organization"]': 'Fictional Firm' },
    pick: ['form:has(#workflow-website) label:nth-of-type(4) select', 'form:has(#workflow-website) label:nth-of-type(6) select', 'form:has(#workflow-website) label:nth-of-type(7) select'],
    tick: 'form:has(#workflow-website) input[type="checkbox"]',
    need: ['name', 'firm', 'workflow', 'bottleneck', 'volume', 'contactConsent'],
  },
]

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
const results = []
// early: fill and press while scripts are held. typed-early: fill while held, press once the page is live.
for (const when of ['early', 'typed-early']) for (const f of FORMS) {
  const page = await browser.newPage()
  const sent = []
  let loads = 0
  await page.setRequestInterception(true)
  page.on('request', (r) => {
    if (r.method() === 'POST' && ['/api/contact', '/api/workflow-assessment'].includes(new URL(r.url()).pathname)) {
      const lead = JSON.parse(r.postData())
      // Both routes refuse a form sent under 2 seconds after `ts`; /api/contact even answers "ok" while it drops the lead.
      sent.push({ ...lead, dropped: Date.now() - lead.ts < 2000 })
      return void r.respond({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, status: 'received', reference: lead.requestId }) })
    }
    if (r.isNavigationRequest() && r.frame() === page.mainFrame()) loads++
    if (r.resourceType() === 'script') return void setTimeout(() => r.continue().catch(() => {}), HOLD_MS)
    void r.continue()
  })
  let ok = false, note = ''
  try {
    page.goto(base + f.path).catch(() => {}) // not awaited: the point is to act before it has loaded
    await page.waitForSelector(f.form)
    for (const [sel, text] of Object.entries(f.fill)) await page.type(sel, text)
    for (const sel of f.pick ?? []) await page.select(sel, await page.$eval(sel, (s) => [...s.options].find((o) => o.value).value))
    if (f.tick) await page.click(f.tick)
    const press = () => page.$eval(`${f.form} button[type="submit"]`, (b) => b.click())
    if (when === 'early') await press()
    // The page is live once React has attached to the button. Press again the moment it is, as an impatient person would.
    await page.waitForFunction((sel) => { const b = document.querySelector(sel); return !b || (!b.disabled && Object.keys(b).some((k) => k.startsWith('__reactProps'))) }, { polling: 30, timeout: 20000 }, `${f.form} button[type="submit"]`)
    if (!sent.length && await page.$(f.form)) await press()
    await new Promise((r) => setTimeout(r, 1000))
    const lead = sent[0]
    ok = sent.length === 1 && loads === 1 && lead.email === EMAIL && !lead.dropped && f.need.every((k) => lead[k])
    note = `requests ${sent.length}, email ${JSON.stringify(sent[0]?.email)}, page loads ${loads}, missing [${f.need.filter((k) => !sent[0]?.[k])}], dropped as a bot ${sent[0]?.dropped}`
  } catch (error) {
    note = error.message
  }
  results.push({ name: `${f.name}, ${when}`, ok, note })
  console.error(ok ? 'PASS' : 'FAIL', `${f.name}, ${when}:`, note)
  await page.close()
}
await browser.close()
if (output) { await mkdir(output, { recursive: true }); await writeFile(`${output}/report.json`, JSON.stringify({ ok: results.every((r) => r.ok), checks: results, mockedContactOnly: true }, null, 2)) }
console.log(JSON.stringify({ passed: results.filter((r) => r.ok).length, total: results.length, mockedContactOnly: true }))
if (!results.every((r) => r.ok)) process.exitCode = 1

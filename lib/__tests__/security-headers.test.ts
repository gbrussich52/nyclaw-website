// Attacker-minded checks on the site's security headers.
//
// Why this exists: until 2026-12-10 the live voice demo could not work for any
// visitor. Permissions-Policy turned the microphone off on every page and the
// CSP only allowed connections to the site itself, so the browser blocked both
// getUserMedia and the WebSocket to xAI. No test noticed, because nothing
// compared what the client code needs with what the headers allow.
//
// These tests do that comparison by reading the source, so a new external
// connection anywhere in client code fails here before it fails in a browser.
// They also make sure the /demo opening stays exactly as narrow as intended.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'
import nextConfig, {
  DEMO_CONNECT_ORIGINS,
  contentSecurityPolicy,
  permissionsPolicy,
} from '../../next.config.js'

type Rule = { source: string; headers: { key: string; value: string }[] }

const ROOT = join(__dirname, '..', '..')

async function rules(): Promise<Rule[]> {
  return (await nextConfig.headers!()) as Rule[]
}

function header(rule: Rule | undefined, key: string) {
  return rule?.headers.find((h) => h.key.toLowerCase() === key.toLowerCase())?.value
}

function directive(csp: string, name: string): string[] {
  const part = csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(name + ' '))
  return part ? part.split(/\s+/).slice(1) : []
}

/** Headers the browser ends up with for a path: later matching rules win per key. */
async function effectiveHeaders(path: string) {
  const out = new Map<string, string>()
  for (const rule of await rules()) {
    const re = new RegExp('^' + rule.source.replace(/\(\.\*\)/g, '.*') + '$')
    if (!re.test(path)) continue
    for (const h of rule.headers) out.set(h.key.toLowerCase(), h.value)
  }
  return out
}

function walk(dir: string, acc: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full, acc)
    else if (/\.(tsx?|jsx?|mjs)$/.test(name) && !/\.test\./.test(name)) acc.push(full)
  }
  return acc
}

// Client code is anything outside server-only routes and tests.
const clientFiles = ['app', 'components', 'lib']
  .flatMap((d) => {
    try {
      return walk(join(ROOT, d))
    } catch {
      return []
    }
  })
  .filter((f) => !relative(ROOT, f).startsWith('app/api/'))
  .filter((f) => !relative(ROOT, f).includes('__tests__'))

function externalOrigins(src: string): string[] {
  const found = new Set<string>()
  const patterns = [
    /new\s+WebSocket\(\s*[`'"]((?:wss?):\/\/[^/`'"?$]+)/g,
    /new\s+EventSource\(\s*[`'"](https?:\/\/[^/`'"?$]+)/g,
    /fetch\(\s*[`'"](https?:\/\/[^/`'"?$]+)/g,
  ]
  for (const re of patterns) for (const m of src.matchAll(re)) found.add(m[1])
  return [...found]
}

describe('security headers', () => {
  it('keeps every normal page locked down exactly as before', async () => {
    const home = await effectiveHeaders('/')
    expect(home.get('permissions-policy')).toBe('camera=(), microphone=(), geolocation=()')
    const csp = home.get('content-security-policy')!
    expect(directive(csp, 'connect-src')).toEqual(["'self'"])
    expect(csp).toBe(contentSecurityPolicy())
    // Pages that merely look like the demo do not inherit its openings.
    for (const p of ['/demo-x', '/demo/extra', '/blog/demo', '/Demo']) {
      const h = await effectiveHeaders(p)
      expect(h.get('permissions-policy'), p).toBe(permissionsPolicy())
      expect(directive(h.get('content-security-policy')!, 'connect-src'), p).toEqual(["'self'"])
    }
  })

  it('opens /demo to the microphone and xAI, and nothing more', async () => {
    const demo = await effectiveHeaders('/demo')
    expect(demo.get('permissions-policy')).toBe('camera=(), microphone=(self), geolocation=()')
    const csp = demo.get('content-security-policy')!
    expect(directive(csp, 'connect-src')).toEqual(["'self'", ...DEMO_CONNECT_ORIGINS])
    // Everything other than connect-src is identical to the normal pages.
    const strip = (s: string) => s.replace(/connect-src[^;]*/, '')
    expect(strip(csp)).toBe(strip(contentSecurityPolicy()))
  })

  it('never uses a wildcard or plain-text origin in an opening', () => {
    for (const o of DEMO_CONNECT_ORIGINS) {
      expect(o).not.toContain('*')
      expect(o).toMatch(/^wss:\/\/[a-z0-9.-]+$/)
    }
    expect(permissionsPolicy({ microphone: true })).not.toMatch(/microphone=\*|microphone=\(\*/)
  })

  it('orders the /demo rule after the site-wide rule so it actually wins', async () => {
    const all = await rules()
    const globalIdx = all.findIndex((r) => r.source === '/(.*)')
    const demoIdx = all.findIndex((r) => r.source === '/demo')
    expect(globalIdx).toBeGreaterThanOrEqual(0)
    expect(demoIdx).toBeGreaterThan(globalIdx)
  })

  it('allows every external connection the client code makes, on the page that makes it', () => {
    expect(clientFiles.length).toBeGreaterThan(10)
    const problems: string[] = []
    for (const f of clientFiles) {
      const src = readFileSync(f, 'utf8')
      const rel = relative(ROOT, f)
      const onDemo = rel.startsWith('app/demo/')
      for (const origin of externalOrigins(src)) {
        if (!onDemo || !DEMO_CONNECT_ORIGINS.includes(origin)) problems.push(`${rel} -> ${origin}`)
      }
      if (/getUserMedia/.test(src) && !onDemo) problems.push(`${rel} asks for the microphone`)
    }
    expect(problems).toEqual([])
  })

  it('finds the demo connection itself, so the scan above is not silently empty', () => {
    const demo = readFileSync(join(ROOT, 'app/demo/AinsleyDemoClient.tsx'), 'utf8')
    expect(externalOrigins(demo)).toEqual(['wss://api.x.ai'])
    expect(demo).toMatch(/getUserMedia/)
  })
})

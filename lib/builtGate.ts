// classification: PUBLIC
// Claude Opus 5.5, 2026-12-10, why: the source test proves the map is sound; this proves the
// built site matches it. It reads the real prerendered HTML, so a link that only exists in a
// comment, a variable that never renders, or a component that silently returns null all fail.
// Giani's rule (Dec 10): tests aim to break the work. lib/__tests__/builtGate.test.ts feeds this
// function broken pages and checks that every kind of break is caught.
import type { Atom } from './atoms'

export interface BuiltSite {
  /** route ('/' or '/x/y') to its prerendered HTML */
  pages: ReadonlyMap<string, string>
  /** paths served from public/, like '/robots.txt' */
  publicFiles: ReadonlySet<string>
  /** routes that exist but render on request (not prerendered) */
  dynamicRoutes: readonly string[]
  atoms: readonly Atom[]
  closes: { contact: string; call: string }
  footer: readonly string[]
  callHost: string
}

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')

/** Every <a href> on the page, decoded. */
export function anchors(html: string): string[] {
  return Array.from(html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g), (m) => decode(m[1]))
}

export function ids(html: string): Set<string> {
  return new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => decode(m[1])))
}

const split = (href: string) => {
  const hashAt = href.indexOf('#')
  const hash = hashAt >= 0 ? href.slice(hashAt + 1) : ''
  const beforeHash = hashAt >= 0 ? href.slice(0, hashAt) : href
  const path = beforeHash.split('?')[0]
  return { path, hash }
}

const escapeRe = (s: string) => s.replace(/[.*+?^$|()[\]{}\\]/g, '\\$&')

const routeOf = (path: string) => (path === '' || path === '/' ? '/' : path.replace(/\/$/, ''))

/** All the ways the built site can disagree with itself or with the map. Empty means sound. */
export function checkBuiltSite(site: BuiltSite): string[] {
  const problems: string[] = []
  const { pages, publicFiles, dynamicRoutes, atoms, closes, footer, callHost } = site
  const idCache = new Map<string, Set<string>>()
  const idsOf = (route: string) => {
    if (!idCache.has(route)) idCache.set(route, ids(pages.get(route) ?? ''))
    return idCache.get(route)!
  }
  const exists = (path: string) =>
    pages.has(routeOf(path)) || publicFiles.has(path) || dynamicRoutes.includes(routeOf(path)) || path.startsWith('/api/')

  // 1. No internal link anywhere points at a page or an anchor that is not there.
  for (const [route, html] of pages) {
    for (const href of anchors(html)) {
      if (/^(https?:|mailto:|tel:|\/\/)/.test(href)) continue
      if (href.startsWith('/_next/')) continue
      const { path, hash } = split(href)
      const target = path === '' ? route : path
      if (path !== '' && !target.startsWith('/')) continue
      if (!exists(target)) {
        problems.push(`${route} links to ${href}, which does not exist`)
        continue
      }
      if (hash && pages.has(routeOf(target)) && !idsOf(routeOf(target)).has(hash)) {
        problems.push(`${route} links to ${href}, but ${routeOf(target)} has no id="${hash}"`)
      }
    }
  }

  // 2. Every mapped page was built, and really hands the reader its next step.
  const atomByPath = new Map(atoms.map((a) => [a.path, a]))
  for (const atom of atoms) {
    if (atom.path === closes.contact || atom.path === closes.call) continue
    const route = atom.path === '' ? '/' : atom.path
    if (atom.path.endsWith('.html')) {
      if (!publicFiles.has(atom.path)) problems.push(`${atom.path} is on the map but not in public/`)
      continue
    }
    const html = pages.get(route)
    if (html === undefined) {
      if (!dynamicRoutes.includes(route)) problems.push(`${route} is on the map but was not built`)
      continue
    }
    if (!atom.next) continue
    const hrefs = anchors(html)
    const next = atom.next
    let linked: boolean
    if (next === closes.call) linked = hrefs.some((h) => h.includes(callHost))
    else if (next === closes.contact) linked = hrefs.some((h) => h === '/#contact' || (route === '/' && h === '#contact'))
    else if (next.startsWith('#')) linked = hrefs.includes(next) && idsOf(route).has(next.slice(1))
    else linked = hrefs.some((h) => split(h).path === next)
    if (!linked) problems.push(`${route} never links to its next step ${next}`)

    // A NextStep card must point at exactly the mapped target, not just somewhere.
    const card = html.match(new RegExp('data-next-step="' + escapeRe(route) + '"[^>]*>\\s*<a\\b[^>]*?\\shref="([^"]*)"'))
    if (!card && html.includes(`data-next-step="${route}"`)) {
      problems.push(`${route} has a next-step card this check cannot read; fix the check, do not skip it`)
    }
    if (card) {
      const href = decode(card[1])
      const want = next === closes.call ? callHost : next
      const ok = next === closes.call ? href.includes(callHost) : href === want
      if (!ok) problems.push(`${route} next-step card points to ${href}, the map says ${want}`)
      const target = atomByPath.get(next)
      if (target && !html.includes(target.name.replace(/&/g, '&amp;').replace(/'/g, '&#x27;')) && !html.includes(target.name))
        problems.push(`${route} next-step card does not name ${target.name}`)
    }
  }

  // A check that silently matches nothing proves nothing.
  const cardPages = Array.from(pages.values()).filter((html) => html.includes('data-next-step=')).length
  if (cardPages === 0 && atoms.some((a) => a.layer === 'arrive')) problems.push('no page carries a next-step card; NextStep is not rendering anywhere')

  // 3. Every page carries the footer built from the map.
  for (const [route, html] of pages) {
    const at = html.indexOf('aria-label="Footer"')
    if (at < 0) {
      problems.push(`${route} has no footer`)
      continue
    }
    const tail = anchors(html.slice(at))
    for (const path of footer) {
      const want = path === closes.call ? callHost : path
      if (!tail.some((h) => (path === closes.call ? h.includes(callHost) : split(h).path === want)))
        problems.push(`${route} footer is missing ${path}`)
    }
  }

  return problems
}

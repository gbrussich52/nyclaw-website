// classification: PRIVATE
// Claude Opus 5.5, 2026-12-10, why: prove the built-site gate (lib/builtGate.ts) catches real breaks.
// A tiny fake site is sound to start; each case breaks it one way, the way a real page breaks.
import { describe, expect, it } from 'vitest'
import type { Atom } from '../atoms'
import { anchors, checkBuiltSite, type BuiltSite } from '../builtGate'

const CALENDLY = 'https://calendly.com/nyclaw/30min'
const footer = `<footer><nav aria-label="Footer"><a href="/demo">Demo</a><a href="${CALENDLY}">Call</a></nav><a href="/privacy">Privacy</a></footer>`
const card = (from: string, href: string, name: string) =>
  `<nav aria-label="Next step" class="mt-16" data-next-step="${from}"><a class="panel" href="${href}"><span>${name}</span></a></nav>`

const atoms: Atom[] = [
  { path: '/#contact', name: 'Tell us what is stuck', layer: 'close', value: 'Describe one task that eats your week.', next: null },
  { path: 'call', name: 'Book a call', layer: 'close', value: 'Thirty minutes on one process, no pitch.', next: null },
  { path: '', name: 'Home', layer: 'start', value: 'What the business does, in one page.', next: 'call' },
  { path: '/demo', name: 'Live demo', layer: 'try', value: 'Hear an AI front desk answer for your business.', next: '/#contact' },
  { path: '/blog/x', name: 'An article', layer: 'arrive', value: 'One article that answers one question well.', next: '/demo' },
  { path: '/law', name: 'Law blueprint', layer: 'buy', value: 'Map one admin handoff and decide what to automate.', next: '#request' },
  { path: '/privacy', name: 'Privacy', layer: 'legal', value: 'How visitor data is handled on this site.', next: null },
]

const sound = (): Record<string, string> => ({
  '/': `<main id="contact"><a href="${CALENDLY}">Book</a><a href="/blog/x">Read</a></main>${footer}`,
  '/demo': `<main><a href="/#contact">Tell us</a></main>${footer}`,
  '/blog/x': `<article><a href="/demo?ref=blog">x</a></article>${card('/blog/x', '/demo', 'Live demo')}${footer}`,
  '/law': `<a href="#request">Request</a><section id="request"><form></form></section>${footer}`,
  '/privacy': `<p>Policy</p>${footer}`,
})

const site = (pages: Record<string, string>, over: Partial<BuiltSite> = {}): BuiltSite => ({
  pages: new Map(Object.entries(pages)),
  publicFiles: new Set(['/robots.txt']),
  dynamicRoutes: [],
  atoms,
  closes: { contact: '/#contact', call: 'call' },
  footer: ['/demo', 'call', '/privacy'],
  callHost: 'calendly.com',
  ...over,
})

const breakPage = (route: string, html: string) => ({ ...sound(), [route]: html })

describe('built-site gate catches real breaks', () => {
  it('passes the sound fake site, so each failure below comes from its own break', () => {
    expect(checkBuiltSite(site(sound()))).toEqual([])
  })

  it('reads hrefs with encoded ampersands and ignores data-href look-alikes', () => {
    expect(anchors('<a data-href="/x" href="/a?b=1&amp;c=2">x</a>')).toEqual(['/a?b=1&c=2'])
  })

  const cases: [string, Record<string, string> | BuiltSite, RegExp][] = [
    ['a link to a page that was never built', breakPage('/demo', `<a href="/#contact">x</a><a href="/workshop">old</a>${footer}`), /\/demo links to \/workshop, which does not exist/],
    ['a link to an anchor that is not on the target page', breakPage('/demo', `<a href="/#contact">x</a><a href="/law#gone">x</a>${footer}`), /has no id="gone"/],
    ['a same-page anchor with no target', breakPage('/law', `<a href="#request">x</a><a href="#missing">x</a><section id="request"></section>${footer}`), /\/law links to #missing/],
    ['a page whose next step only appears as text, not a link', breakPage('/demo', `<p>Go to /#contact</p>${footer}`), /\/demo never links to its next step \/#contact/],
    ['a home page with no call link', breakPage('/', `<main id="contact"></main>${footer.replace(CALENDLY, '/demo')}`), /\/ never links to its next step call/],
    ['an in-page close with the button but no form', breakPage('/law', `<a href="#request">x</a>${footer}`), /\/law/],
    ['a next-step card pointing at the wrong page', breakPage('/blog/x', `<a href="/demo">x</a>${card('/blog/x', '/privacy', 'Live demo')}${footer}`), /card points to \/privacy, the map says \/demo/],
    ['a next-step card with the wrong name', breakPage('/blog/x', `${card('/blog/x', '/demo', 'Something else')}${footer}`), /card does not name Live demo/],
    ['a page missing the footer', breakPage('/privacy', '<p>Policy</p>'), /\/privacy has no footer/],
    ['a footer missing one of its links', breakPage('/privacy', `<p>Policy</p>${footer.replace('<a href="/demo">Demo</a>', '')}`), /\/privacy footer is missing \/demo/],
    ['a link that only exists above the footer, not in it', breakPage('/privacy', `<a href="/demo">x</a>${footer.replace('<a href="/demo">Demo</a>', '')}`), /\/privacy footer is missing \/demo/],
    ['a next-step card whose markup the check cannot read', breakPage('/blog/x', `<a href="/demo">x</a><nav data-next-step="/blog/x"><div><a href="/demo">Live demo</a></div></nav>${footer}`), /cannot read/],
    ['a site where no card renders at all', breakPage('/blog/x', `<a href="/demo">x</a>${footer}`), /NextStep is not rendering anywhere/],
    ['a mapped page that was not built', (() => { const p = sound(); delete p['/blog/x']; return p })(), /\/blog\/x is on the map but was not built/],
  ]
  for (const [name, input, expected] of cases) {
    it(`catches ${name}`, () => {
      const problems = checkBuiltSite(input instanceof Map || 'pages' in input ? (input as BuiltSite) : site(input as Record<string, string>))
      expect(problems.some((p) => expected.test(p)), problems.join('\n') || '(gate reported nothing)').toBe(true)
    })
  }

  it('does not flag outside links, mail links, build assets or API routes', () => {
    const pages = breakPage('/demo', `<a href="/#contact">x</a><a href="https://example.com">x</a><a href="mailto:a@b.c">x</a><a href="/_next/static/x.js">x</a><a href="/api/lead">x</a><a href="/robots.txt">x</a>${footer}`)
    expect(checkBuiltSite(site(pages))).toEqual([])
  })
})

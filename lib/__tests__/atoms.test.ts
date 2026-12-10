// classification: PRIVATE
// Claude Opus 5.5, 2026-12-10, why: the closed-loop gate for the atom map (lib/atoms.ts).
// Every page is an atom with standalone value and one next step; every chain ends in a close.
// A new page that skips the map, or a next step that points nowhere, fails here.
import { describe, expect, it } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { ATOMS, CALL, CONTACT, FOOTER_GROUPS, FOOTER_LEGAL, atomFor } from '../atoms'
import sitemap from '../../app/sitemap'

const CLOSES = new Set([CONTACT, CALL])
const WITHOUT_NEXT = new Set(['close', 'legal', 'off'])

function pageFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) return entry.name === 'api' || entry.name === 'admin' ? [] : pageFiles(p)
    return entry.name === 'page.tsx' ? [p] : []
  })
}

const routeOf = (file: string) => '/' + dirname(file).replace(/^app\/?/, '')
const pathKey = (route: string) => (route === '/' ? '' : route)

/** Every .tsx in the page's own folder: the page plus its local client components. */
function folderSource(route: string): string {
  const dir = route === '/' ? 'app' : `app${route}`
  if (!existsSync(dir)) return ''
  return readdirSync(dir)
    .filter((name) => name.endsWith('.tsx'))
    .map((name) => readFileSync(join(dir, name), 'utf8'))
    .join('\n')
}

describe('atom map', () => {
  it('has one atom per path', () => {
    const paths = ATOMS.map((atom) => atom.path)
    expect(paths.length).toBe(new Set(paths).size)
  })

  it('covers every sitemap URL', () => {
    const missing = sitemap()
      .map((entry) => entry.url.replace('https://nyclaw.io', ''))
      .filter((path) => !atomFor(path))
    expect(missing).toEqual([])
  })

  it('covers every public page.tsx', () => {
    const missing = pageFiles('app')
      .map(routeOf)
      .filter((route) => !route.includes('['))
      .filter((route) => !atomFor(pathKey(route)))
    expect(missing).toEqual([])
    // The dynamic recipe route is covered through its prerendered children.
    expect(ATOMS.filter((atom) => atom.path.startsWith('/ai-workflows/')).length).toBeGreaterThanOrEqual(3)
  })

  it('gives every working page a next step that exists', () => {
    const broken = ATOMS.filter((atom) => !WITHOUT_NEXT.has(atom.layer)).filter(
      (atom) => !atom.next || (!atom.next.startsWith('#') && !atomFor(atom.next)),
    )
    expect(broken.map((atom) => atom.path)).toEqual([])
  })

  it('never sends a reader to an off-message or legal page', () => {
    const bad = ATOMS.filter((atom) => {
      const target = atom.next && !atom.next.startsWith('#') ? atomFor(atom.next) : undefined
      return target && (target.layer === 'off' || target.layer === 'legal')
    })
    expect(bad.map((atom) => atom.path)).toEqual([])
  })

  it('closes the loop: every chain reaches the form or the call within five steps', () => {
    const stuck: string[] = []
    for (const start of ATOMS.filter((atom) => !WITHOUT_NEXT.has(atom.layer))) {
      let current = start.path
      const seen = new Set<string>()
      let closed = false
      for (let hop = 0; hop < 5; hop++) {
        const next = atomFor(current)?.next
        if (!next) break
        if (CLOSES.has(next) || next.startsWith('#')) {
          closed = true
          break
        }
        if (seen.has(next)) break
        seen.add(next)
        current = next
      }
      if (!closed) stuck.push(start.path || '/')
    }
    expect(stuck).toEqual([])
  })

  it('each page really links to its next step', () => {
    const unlinked: string[] = []
    for (const atom of ATOMS) {
      if (!atom.next || CLOSES.has(atom.path) || atom.path.endsWith('.html')) continue
      const route = atom.path || '/'
      const source = atom.path.startsWith('/ai-workflows/') ? folderSource('/ai-workflows/[recipe]') : folderSource(route)
      const viaMap = source.includes(`path="${route}"`) || source.includes(`<NextStep from="${route}"`)
      const viaLink =
        atom.next === CALL
          ? source.includes('CALENDLY_URL')
          : atom.next.startsWith('#')
            ? source.includes(atom.next.slice(1))
            : source.includes(`'${atom.next}'`) || source.includes(`"${atom.next}"`) || source.includes(`\`${atom.next}`)
      if (!viaMap && !viaLink) unlinked.push(`${route} -> ${atom.next}`)
    }
    expect(unlinked).toEqual([])
  })

  it('builds the footer only from mapped pages', () => {
    const footer = [...FOOTER_GROUPS.flatMap((group) => group.paths), ...FOOTER_LEGAL]
    expect(footer.filter((path) => !atomFor(path))).toEqual([])
  })

  it('writes every value as a plain sentence a visitor can act on', () => {
    for (const atom of ATOMS) {
      expect(atom.value.length, atom.path).toBeGreaterThan(20)
      expect(atom.value.length, atom.path).toBeLessThanOrEqual(160)
      expect(atom.value, atom.path).not.toMatch(/[–—]/)
    }
  })
})

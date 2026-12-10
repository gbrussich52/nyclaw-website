// classification: PRIVATE
// Claude Opus 5.5, 2026-12-10, why: the closed-loop gate for the atom map (lib/atoms.ts).
// Every page is an atom with standalone value and one next step; every chain ends in a close.
// A new page that skips the map, or a next step that points nowhere, fails here.
import { describe, expect, it } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { ATOMS, CALL, CONTACT, FOOTER_GROUPS, FOOTER_LEGAL, IN_PAGE_CLOSES, atomFor } from '../atoms'
import { checkAtoms } from '../atomGate'
import sitemap from '../../app/sitemap'

const CLOSES = new Set([CONTACT, CALL])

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
    .filter((name) => name.endsWith('.tsx') && !(route === '/' && name !== 'page.tsx'))
    .map((name) => readFileSync(join(dir, name), 'utf8'))
    .join('\n')
}

describe('atom map', () => {
  it('passes the closed-loop gate with no problems', () => {
    const footer = [...FOOTER_GROUPS.flatMap((group) => group.paths), ...FOOTER_LEGAL]
    expect(checkAtoms({ atoms: ATOMS, closes: [CONTACT, CALL], inPageCloses: IN_PAGE_CLOSES, footer })).toEqual([])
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

  it('each page really links to its next step', () => {
    const unlinked: string[] = []
    for (const atom of ATOMS) {
      if (!atom.next || CLOSES.has(atom.path) || atom.path.endsWith('.html')) continue
      const route = atom.path || '/'
      const source = atom.path.startsWith('/ai-workflows/') ? folderSource('/ai-workflows/[recipe]') : folderSource(route)
      const viaMap = source.includes(`path="${route}"`) || source.includes(`<NextStep from="${route}"`)
      // A real link, not a mention: the path must end where a URL ends, so '/ai-workflows/x'
      // does not count as a link to '/ai-workflows', and the call must be an href.
      const esc = atom.next.replace(/[.*+?^$|()[\]{}\\]/g, '\\$&')
      const viaLink =
        atom.next === CALL
          ? /href(=\{|:\s*)CALENDLY_URL/.test(source)
          : atom.next.startsWith('#')
            ? source.includes(`href="${atom.next}"`) && source.includes(`id="${atom.next.slice(1)}"`)
            : new RegExp(`['"\`]${esc}['"\`?#]`).test(source)
      if (!viaMap && !viaLink) unlinked.push(`${route} -> ${atom.next}`)
    }
    expect(unlinked).toEqual([])
  })

})

// classification: PUBLIC
// Claude Opus 5.5, 2026-12-10, why: the closed-loop rules for the atom map as one pure function,
// so the tests can feed it deliberately broken maps and prove it catches each kind of break.
// Giani's rule (Dec 10): tests should aim to break the work, not be shaped to pass.
import type { Atom } from './atoms'

export interface GateInput {
  atoms: readonly Atom[]
  closes: readonly string[]
  inPageCloses: readonly string[]
  footer: readonly string[]
  maxHops?: number
}

/** Layers that do not hand the reader onward. */
export const TERMINAL_LAYERS = new Set(['close', 'legal', 'off'])

/** Every way the map can break. An empty list means the loop is closed. */
export function checkAtoms({ atoms, closes, inPageCloses, footer, maxHops = 5 }: GateInput): string[] {
  const problems: string[] = []
  const byPath = new Map<string, Atom>()
  for (const atom of atoms) {
    if (byPath.has(atom.path)) problems.push(`duplicate atom ${atom.path || '/'}`)
    byPath.set(atom.path, atom)
  }
  for (const close of closes) {
    const atom = byPath.get(close)
    if (!atom) problems.push(`close ${close} has no atom`)
    else if (atom.layer !== 'close') problems.push(`close ${close} is not on the close layer`)
  }
  const closeSet = new Set(closes)
  const inPage = new Set(inPageCloses)
  const isClose = (next: string) => closeSet.has(next) || inPage.has(next)

  for (const atom of atoms) {
    const at = atom.path || '/'
    const value = atom.value.trim()
    if (value.length < 20 || value.length > 160) problems.push(`${at} value is ${value.length} characters`)
    if (/[–—]/.test(atom.value + atom.name)) problems.push(`${at} uses a dash`)
    if (!atom.name.trim()) problems.push(`${at} has no name`)

    if (TERMINAL_LAYERS.has(atom.layer)) {
      if (atom.next) problems.push(`${at} is ${atom.layer} but still points to ${atom.next}`)
      continue
    }
    if (!atom.next) {
      problems.push(`${at} is a dead end`)
      continue
    }
    if (atom.next === atom.path) problems.push(`${at} points to itself`)
    if (atom.next.startsWith('#') && !inPage.has(atom.next)) problems.push(`${at} uses an unknown in-page close ${atom.next}`)
    if (!atom.next.startsWith('#')) {
      const target = byPath.get(atom.next)
      if (!target) problems.push(`${at} points to ${atom.next}, which is not on the map`)
      else if (target.layer === 'off' || target.layer === 'legal') problems.push(`${at} sends readers to ${target.layer} page ${atom.next}`)
    }

    // Walk the chain. It must reach a close within maxHops without repeating a page.
    let current: Atom | undefined = atom
    const seen = new Set<string>([atom.path])
    let closed = false
    for (let hop = 0; hop < maxHops && current?.next; hop++) {
      const next: string = current.next
      if (isClose(next)) {
        closed = true
        break
      }
      if (seen.has(next)) {
        problems.push(`${at} loops back to ${next || '/'}`)
        break
      }
      seen.add(next)
      current = byPath.get(next)
    }
    if (!closed && !problems.some((p) => p.startsWith(`${at} loops`))) problems.push(`${at} never reaches a close within ${maxHops} steps`)
  }

  for (const path of footer) if (!byPath.has(path)) problems.push(`footer links to ${path}, which is not on the map`)
  return problems
}

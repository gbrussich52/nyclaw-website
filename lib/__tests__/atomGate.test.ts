// classification: PRIVATE
// Claude Opus 5.5, 2026-12-10, why: Giani's rule (Dec 10): a test should try to break the work.
// Each case below breaks the real atom map one way and checks the gate notices. If someone
// weakens checkAtoms so a break slips through, the matching case here fails.
import { describe, expect, it } from 'vitest'
import { ATOMS, CALL, CONTACT, FOOTER_GROUPS, FOOTER_LEGAL, IN_PAGE_CLOSES, type Atom } from '../atoms'
import { checkAtoms } from '../atomGate'

const footer = [...FOOTER_GROUPS.flatMap((g) => g.paths), ...FOOTER_LEGAL]
const gate = (atoms: readonly Atom[], extra: Partial<Parameters<typeof checkAtoms>[0]> = {}) =>
  checkAtoms({ atoms, closes: [CONTACT, CALL], inPageCloses: IN_PAGE_CLOSES, footer, ...extra })

/** Copy the real map and change one atom. */
const mutate = (path: string, change: Partial<Atom>) => ATOMS.map((a) => (a.path === path ? { ...a, ...change } : a))
const firstOf = (layer: Atom['layer']) => ATOMS.find((a) => a.layer === layer)!

describe('closed-loop gate catches every kind of break', () => {
  it('starts from a clean map, so each failure below is caused by its own break', () => {
    expect(gate(ATOMS)).toEqual([])
  })

  const cases: [string, () => string[], RegExp][] = [
    ['a working page with no next step', () => gate(mutate('/demo', { next: null })), /\/demo is a dead end/],
    ['a next step to a page that does not exist', () => gate(mutate('/demo', { next: '/nowhere' })), /\/demo points to \/nowhere, which is not on the map/],
    ['a page that points to itself', () => gate(mutate('/work', { next: '/work' })), /\/work points to itself/],
    ['two pages that point at each other', () => gate(mutate('/work', { next: '/about' })), /loops back/],
    ['a next step into an off-message page', () => gate(mutate('/demo', { next: firstOf('off').path })), /sends readers to off page/],
    ['a next step into a legal page', () => gate(mutate('/demo', { next: '/privacy' })), /sends readers to legal page/],
    ['an invented in-page close', () => gate(mutate('/demo', { next: '#anything' })), /unknown in-page close #anything/],
    ['a legal page that still hands readers on', () => gate(mutate('/privacy', { next: '/demo' })), /\/privacy is legal but still points/],
    ['the same page mapped twice', () => gate([...ATOMS, ATOMS.find((a) => a.path === '/demo')!]), /duplicate atom \/demo/],
    ['a close missing from the map', () => gate(ATOMS.filter((a) => a.path !== CALL)), /close call has no atom/],
    ['a close demoted to a normal page', () => gate(mutate(CONTACT, { layer: 'buy', next: '/demo' })), /close \/#contact is not on the close layer/],
    ['a footer link to an unmapped page', () => gate(ATOMS, { footer: [...footer, '/pricing'] }), /footer links to \/pricing/],
    ['a value line with a dash', () => gate(mutate('/demo', { value: 'Hear an AI front desk — on your own site, for free.' })), /\/demo uses a dash/],
    ['a value line too thin to stand alone', () => gate(mutate('/demo', { value: 'A demo.' })), /\/demo value is 7 characters/],
    ['a page with no name to link by', () => gate(mutate('/demo', { name: ' ' })), /\/demo has no name/],
  ]
  for (const [name, run, expected] of cases) {
    it(`catches ${name}`, () => {
      const problems = run()
      expect(problems.some((p) => expected.test(p)), problems.join('\n') || '(gate reported nothing)').toBe(true)
    })
  }

  it('catches a chain that is too long to ever reach a close', () => {
    // Build a straight chain of six pages ending at the form: one hop too many.
    const chain: Atom[] = Array.from({ length: 6 }, (_, i) => ({
      path: `/c${i}`,
      name: `Chain ${i}`,
      layer: 'arrive',
      value: 'A page that only exists to test how far a chain may run.',
      next: i === 5 ? CONTACT : `/c${i + 1}`,
    }))
    const problems = gate([...ATOMS, ...chain])
    expect(problems).toContain('/c0 never reaches a close within 5 steps')
    expect(problems.some((p) => p.startsWith('/c1 '))).toBe(false)
  })

  it('catches a loop that never touches the start page', () => {
    // a -> b -> c -> b: the repeat is downstream, not back at a.
    const loop: Atom[] = [
      { path: '/la', name: 'A', layer: 'arrive', value: 'First page of a loop that never closes at all.', next: '/lb' },
      { path: '/lb', name: 'B', layer: 'arrive', value: 'Second page of a loop that never closes at all.', next: '/lc' },
      { path: '/lc', name: 'C', layer: 'arrive', value: 'Third page of a loop that never closes at all.', next: '/lb' },
    ]
    const problems = gate([...ATOMS, ...loop])
    expect(problems.some((p) => p.startsWith('/la loops back'))).toBe(true)
  })
})

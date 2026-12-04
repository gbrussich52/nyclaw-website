// classification: PRIVATE
// Claude Sonnet 5.5, 2026-12-04: instruction-prune audit. Replaces the CLAUDE.md line "googleapis was removed;
// do not reintroduce without a live consumer" with a check that fails if it comes back.
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

describe('removed dependencies stay removed', () => {
  it('does not list googleapis in package.json', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
    const all = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.optionalDependencies }
    expect(
      Object.keys(all).filter(name => name === 'googleapis' || name.startsWith('@googleapis/')),
      'googleapis was removed with the Google Sheets lead log. Remove it from package.json, or add a live consumer and update this test in the same change.'
    ).toEqual([])
  })
})

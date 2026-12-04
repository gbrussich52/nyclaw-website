// classification: PRIVATE
// Claude Sonnet 5.5, 2026-12-04: instruction-prune audit. Replaces the CLAUDE.md rule "do not ship pages that hurt
// indexability (noindex, blocked robots, broken canonicals) without flagging" with a check that needs a deliberate edit to pass.
import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

function pages(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return pages(path)
    return entry.name === 'page.tsx' ? [path] : []
  })
}

// Pages that are noindex on purpose. Adding one here is the "flag" the old prose asked for.
const NOINDEX_ALLOWED = [join('app', 'admin', 'workflow-assessments', 'page.tsx'), join('app', 'blog', 'revenuecat-application', 'page.tsx')]

describe('public routes stay indexable', () => {
  const all = pages('app')

  it('robots.ts does not disallow the whole site', () => {
    const src = readFileSync('app/robots.ts', 'utf8')
    expect(
      /disallow:\s*(\[[^\]]*['"]\/['"][^\]]*\]|['"]\/['"])/.test(src),
      'robots.ts must not disallow "/". Limit disallow to private paths such as /api/.'
    ).toBe(false)
  })

  it('only the allowed pages set noindex', () => {
    const noindex = all.filter(p => /index:\s*false/.test(readFileSync(p, 'utf8')) || /noindex/i.test(readFileSync(p, 'utf8')))
    expect(
      noindex.filter(p => !NOINDEX_ALLOWED.includes(p)),
      'This page sets noindex. If that is intended, add it to NOINDEX_ALLOWED in this test and tell Giani; otherwise remove noindex.'
    ).toEqual([])
  })

  it('every indexable page declares a canonical URL', () => {
    const missing = all.filter(p => !NOINDEX_ALLOWED.includes(p) && !/canonical/.test(readFileSync(p, 'utf8')))
    expect(missing, 'Add alternates: { canonical } to the metadata of this page.').toEqual([])
  })
})

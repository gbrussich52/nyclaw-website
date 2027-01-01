// Claude Opus 5.6, 2026-12-27, why: the Terms, the footer and the demo state that AI tools can be wrong and that checking is the reader's job. These fail if a later edit drops it.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const text = (f: string) => readFileSync(f, 'utf8').replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ').replace(/&apos;/g, "'").replace(/&ldquo;|&rdquo;/g, '"').replace(/<[^>]+>/g, ' ').replace(/\{' '\}/g, ' ').replace(/\s+/g, ' ')

describe('Terms of Service', () => {
  const t = text('app/terms/page.tsx')
  it.each([
    ['not professional advice', /not legal, financial, tax, or other professional advice/],
    ['effort without a promise', /We work to keep it accurate, clear, and current\. We do not promise that it is/],
    ['AI makes mistakes', /AI tools make mistakes/],
    ['due diligence is agreed to', /Before you rely on anything here, or on the output of a tool we build, you agree to do your own due diligence/],
    ['compliance is theirs', /Meeting every law and professional rule that applies to your business is your responsibility, not ours/],
    ['as is', /provided "as is," with no warranty of any kind/],
    ['liability ceiling', /the most we will owe you is the amount you paid us in the twelve months before the claim, or \$100, whichever is greater/],
    ['legal exception', /Nothing here limits liability that the law does not allow us to limit/],
    ['a signed proposal wins', /If a written proposal you signed says something different, the proposal applies to that work/],
  ])('%s', (_n, re) => expect(t).toMatch(re))
})

it('every page shows the notice and links the Terms, and the demo says it too', () => {
  expect(text('app/layout.tsx')).toMatch(/General information, not professional advice\. AI tools make mistakes, so check the result before you rely on it/)
  expect(text('app/demo/AinsleyDemoClient.tsx')).toMatch(/Ainsley is an AI and can get things wrong\. Check anything it says before you rely on it/)
})

// classification: PRIVATE
// Claude Sonnet 5.5, 2026-12-04: instruction-prune audit. Replaces the CLAUDE.md rule that middleware.ts runs on
// every request and may not make unbounded network calls (only the 2s fail-open Upstash call is allowed).
import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'

// Files reachable from middleware.ts through relative imports.
function closure(entry: string): string[] {
  const seen = new Set<string>()
  const queue = [entry]
  while (queue.length) {
    const file = queue.pop() as string
    if (seen.has(file)) continue
    seen.add(file)
    const src = readFileSync(file, 'utf8')
    for (const m of src.matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)) {
      const base = normalize(join(dirname(file), m[1]))
      const hit = [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find(p => existsSync(p) && /\.tsx?$/.test(p))
      if (hit) queue.push(hit)
    }
  }
  return [...seen]
}

// Text of each fetch( call, through its matching close paren.
function fetchCalls(src: string): string[] {
  const calls: string[] = []
  for (const m of src.matchAll(/(?<![\w.])fetch\(/g)) {
    let depth = 0
    let i = (m.index as number) + m[0].length - 1
    const start = m.index as number
    for (; i < src.length; i++) {
      if (src[i] === '(') depth++
      else if (src[i] === ')' && --depth === 0) break
    }
    calls.push(src.slice(start, i + 1))
  }
  return calls
}

describe('middleware.ts network calls', () => {
  it('bounds every fetch with AbortSignal.timeout and never uses XMLHttpRequest', () => {
    const bad: string[] = []
    for (const file of closure('middleware.ts')) {
      const src = readFileSync(file, 'utf8')
      if (/XMLHttpRequest/.test(src)) bad.push(`${file}: XMLHttpRequest`)
      for (const call of fetchCalls(src)) {
        if (!call.includes('AbortSignal.timeout')) bad.push(`${file}: ${call.split('\n')[0]}`)
      }
    }
    expect(
      bad,
      'middleware.ts runs on every request. Pass signal: AbortSignal.timeout(ms) to each fetch it reaches and fail open on error, or move the call out of middleware.'
    ).toEqual([])
  })
})

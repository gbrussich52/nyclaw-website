// classification: PRIVATE
// Grok Bot (Crack Bot), 2026-12-16, why: /blog/chatgpt-vs-ai-consultant is quoted in AI answers with no clicks
// (Search Console AI export 2026-12-14: 0 clicks / 4 AI impressions). Guard the answer-first top, the sourced
// ChatGPT data-use section and the one-date rule.
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const src = readFileSync('app/blog/chatgpt-vs-ai-consultant/page.tsx', 'utf8')
const sitemap = readFileSync('app/sitemap.ts', 'utf8')
const flat = src.replace(/\s+/g, ' ')

describe('/blog/chatgpt-vs-ai-consultant', () => {
  it('opens with a direct answer that names both choices and the free first step', () => {
    const callout = flat.match(/<Callout>(.*?)<\/Callout>/)?.[1] ?? ''
    expect(callout).toMatch(/^Short answer:/)
    expect(callout).toMatch(/ChatGPT/)
    expect(callout).toMatch(/consultant/)
    expect(callout).toMatch(/free/)
  })

  it('first FAQ asks the search question itself', () => {
    const first = flat.match(/const faqItems = \[ \{ question: '([^']+)'/)?.[1]
    expect(first).toBe('Is ChatGPT enough for a small business, or do I need an AI consultant?')
  })

  it('states ChatGPT data-use facts only with links to the OpenAI pages they come from', () => {
    expect(src).toContain('https://help.openai.com/en/articles/7730893-data-controls-faq')
    expect(src).toContain('https://openai.com/enterprise-privacy/')
    expect(flat).toContain('Improve the model for everyone')
    expect(flat).toMatch(/Free, Plus (or|and) Pro/)
    expect(flat).toMatch(/Business, Enterprise/)
  })

  it('keeps one date in the schema, the visible line and the sitemap', () => {
    const iso = src.match(/dateModified="(\d{4}-\d{2}-\d{2})"/)?.[1]
    expect(iso).toBe('2026-12-16')
    expect(src).toContain('meta="Updated December 16, 2026"')
    expect(sitemap).toContain(`{ path: '/blog/chatgpt-vs-ai-consultant', lastModified: '${iso}'`)
  })

  it('makes no savings promise', () => {
    expect(flat).not.toMatch(/save you|guarantee|will cut|ROI of/i)
  })
})

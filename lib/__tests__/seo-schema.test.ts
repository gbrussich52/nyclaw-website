// classification: PRIVATE
// Claude Sonnet 5.5, 2026-11-12: guard the defects the deep SEO crawl found (Article schema with no
// image, indexable pages missing from the sitemap, over-long descriptions).
import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'

describe('Article schema and sitemap coverage', () => {
  it('ArticleJsonLd emits an image', () => {
    const src = readFileSync('app/components/JsonLd.tsx', 'utf8')
    const article = src.slice(src.indexOf('export function ArticleJsonLd'), src.indexOf('export function SoftwareApplicationJsonLd'))
    expect(article).toContain('image: OG_IMAGE_URL')
  })

  it('every inline Article schema block carries an image', () => {
    for (const dir of readdirSync('app/knowledge', { withFileTypes: true }).filter((d) => d.isDirectory())) {
      const src = readFileSync(`app/knowledge/${dir.name}/page.tsx`, 'utf8')
      if (src.includes('"@type": "Article"')) expect(src, dir.name).toContain('"image":')
    }
  })

  it('sitemap lists the indexable pages Ahrefs found missing', () => {
    const sitemap = readFileSync('app/sitemap.ts', 'utf8')
    for (const p of ['/dmca', '/contractor-finder/privacy', '/ai-operators-playbook.html']) {
      expect(sitemap).toContain(`path: '${p}'`)
    }
  })

  it('home and about descriptions fit 110-160 chars', () => {
    for (const f of ['app/page.tsx', 'app/about/page.tsx']) {
      const src = readFileSync(f, 'utf8')
      const m = src.match(/\n\s*description:\s*\n?\s*'([^']+)'/)
      expect(m, f).not.toBeNull()
      expect(m![1].length, f).toBeGreaterThanOrEqual(110)
      expect(m![1].length, f).toBeLessThanOrEqual(160)
    }
  })

  // Claude Sonnet 5.5, 2026-11-19: guards for the 19 Nov Ahrefs fixes (Open Graph and X card on the static playbook, Article schema on workflow guides).
  it('static playbook carries complete Open Graph and X card tags matching its canonical', () => {
    const html = readFileSync('public/ai-operators-playbook.html', 'utf8')
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    for (const tag of ['og:title', 'og:description', 'og:type', 'og:url', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) {
      expect(html, tag).toContain(`<meta property="${tag}"`)
    }
    for (const tag of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
      expect(html, tag).toContain(`<meta name="${tag}"`)
    }
    expect(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1]).toBe(canonical)
    expect(html.match(/<meta property="og:image" content="([^"]+)"/)?.[1]).toMatch(/^https:\/\//)
  })

  it('workflow guide pages emit Article JSON-LD', () => {
    const src = readFileSync('app/ai-workflows/[recipe]/page.tsx', 'utf8')
    expect(src).toContain('<ArticleJsonLd')
    expect(src).toMatch(/datePublished=\{WORKFLOW_PAGE_PUBLISHED\}/)
  })
})

// Claude Sonnet 5.5, 2026-12-03: guards for the 3 Dec Ahrefs fixes (orphan /support, short support description, /demo og:image, redirected x.ai links, Article and WebPage data).
describe('3 Dec Ahrefs fixes', () => {
  // Claude Opus 5.5, 2026-12-10: the footer is now built from lib/atoms.ts, so the guard checks the map and the render.
  it('footer links to /support', () => {
    expect(readFileSync('app/layout.tsx', 'utf8')).toContain('FOOTER_LEGAL.map')
    expect(readFileSync('lib/atoms.ts', 'utf8')).toMatch(/FOOTER_LEGAL[^\n]*'\/support'/)
  })

  it('support description fits 110-160 chars and is reused for og and twitter', () => {
    const src = readFileSync('app/support/page.tsx', 'utf8')
    const m = src.match(/SUPPORT_DESCRIPTION =\s*\n?\s*'([^']+)'/)
    expect(m).not.toBeNull()
    expect(m![1].length).toBeGreaterThanOrEqual(110)
    expect(m![1].length).toBeLessThanOrEqual(160)
    expect(src.match(/description: SUPPORT_DESCRIPTION/g)).toHaveLength(3)
  })

  it('demo page has an og:image', () => {
    expect(readFileSync('app/demo/page.tsx', 'utf8')).toContain("images: ['https://nyclaw.io/opengraph-image']")
  })

  it('playbook links no redirected x.ai URLs and carries valid Article JSON-LD with real dates', () => {
    const html = readFileSync('public/ai-operators-playbook.html', 'utf8')
    expect(html).not.toMatch(/https?:\/\/(docs\.)?x\.ai/)
    const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
    expect(raw).toBeTruthy()
    const ld = JSON.parse(raw!)
    expect(ld['@type']).toBe('Article')
    expect(ld.author.name).toBe('Giani Brussich')
    expect(ld.datePublished).toBe('2026-03-23')
    expect(ld.dateModified).toBe('2026-11-16')
    expect(html).toContain('Updated November 16, 2026')
  })

  it('dmca uses WebPage data, not Article', () => {
    const src = readFileSync('app/dmca/page.tsx', 'utf8')
    expect(src).toContain('<WebPageJsonLd')
    expect(src).not.toContain('ArticleJsonLd')
  })
})

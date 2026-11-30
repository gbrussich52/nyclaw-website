// classification: PRIVATE
// Grok Bot (Crack Bot), 2026-11-30, why: guards for the Westchester CPA-firm page (daily Google loop).
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const PATH = '/locations/westchester-county/cpa-firms'
const URL_ = `https://nyclaw.io${PATH}`

describe('Westchester CPA firms page', () => {
  const page = readFileSync(`app${PATH}/page.tsx`, 'utf8')
  const sitemap = readFileSync('app/sitemap.ts', 'utf8')
  const westchester = readFileSync('app/locations/westchester-county/page.tsx', 'utf8')
  const whitePlains = readFileSync('app/locations/white-plains/page.tsx', 'utf8')
  const yonkers = readFileSync('app/locations/yonkers/page.tsx', 'utf8')
  const insurance = readFileSync('app/locations/westchester-county/insurance-agencies/page.tsx', 'utf8')
  const flat = page.replace(/\s+/g, ' ')

  it('targets "AI for CPA firms" + Westchester in title, description, H1 and first copy', () => {
    const title = page.match(/export const metadata[\s\S]*?\n\s*title:\s*'([^']+)'/)?.[1] ?? ''
    expect(title).toBe('AI for CPA Firms, Westchester NY')
    expect(title.length + ' | NYClaw.io'.length).toBeLessThanOrEqual(60)
    const desc = page.match(/export const metadata[\s\S]*?description:\s*\n?\s*'([^']+)'/)?.[1] ?? ''
    expect(desc).toMatch(/^AI for CPA firms in Westchester/)
    expect(desc.length).toBeLessThanOrEqual(160)
    expect(page).toContain(`const PAGE_URL = '${URL_}'`)
    expect(page).toContain('canonical: PAGE_URL')
    expect(page).toContain('titleTop="AI for CPA Firms"')
    expect(page).toContain('titleAccent="in Westchester"')
    expect(page.match(/lede="([^"]+)"/)?.[1]).toMatch(/^AI for CPA firms/)
    expect(page).not.toMatch(/insurance agenc(y|ies) (starts|in Westchester:)|DFS|Part 500/)
  })

  it('ships Breadcrumb, FAQ and Service JSON-LD, and no LocalBusiness or street address', () => {
    expect(page).toContain('<BreadcrumbJsonLd items={breadcrumbs} />')
    expect(page).toContain('<FAQJsonLd items={faqs} />')
    expect(page).toContain('<ServiceJsonLd')
    expect(page).toContain("{ name: 'CPA Firms', url: PAGE_URL }")
    expect(page).not.toContain('LocalBusiness')
    expect(page).toContain('We do not publish a storefront street address')
    expect(page).not.toMatch(/\d{2,5}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(?:Ave|St|Rd|Blvd|Street|Avenue)/)
  })

  const RESULT_PROMISE = /testimonial|five-star|case study|our clients|\d+% (more|fewer|faster)|hours saved|guarantee|save[sd]? (up to )?\d+\+? hours|\d+\+? hours (a|per|each) (day|week|month)|most (cpa|accounting|firm) owners|fewer clients/i

  it('makes no client, result or review claims', () => {
    expect(page).toContain('not client results')
    expect(page).not.toMatch(RESULT_PROMISE)
    for (const bad of ['guaranteed to save 20 hours a week', 'saves 10 hours per week', 'Save up to 15 hours each month']) {
      expect(bad).toMatch(RESULT_PROMISE)
    }
  })

  it('reuses only prices the site already lists', () => {
    const prices = page.match(/\$\d{1,2},\d{3}(?:–\$\d{1,2},\d{3})?/g) ?? []
    expect([...prices].sort()).toEqual(['$1,000–$2,500', '$3,500–$8,000', '$5,000–$15,000'])
    for (const p of prices) {
      expect(whitePlains).toContain(p)
      expect(westchester).toContain(p)
    }
  })

  it('states the Safeguards Rule and IRS facts as the sources word them (cited in the header)', () => {
    for (const cite of ['16 CFR Part 314', '314.1(b)', '314.4(c)(5)', '314.4(f)', '314.4(j)', '314.6', 'IRS Publication 5708', 'eCFR']) {
      expect(page).toContain(cite)
    }
    // 314.1(b): "... credit counselors and other financial advisors, tax preparation firms, non-federally insured credit unions ..."
    expect(flat).toContain('names “tax preparation firms” among the businesses it covers')
    expect(flat).toContain('If your firm prepares tax returns, it likely does.')
    // IRS Pub 5708 p. 2: "tax and accounting professionals are considered financial institutions, regardless of size."
    expect(flat).toContain('“tax and accounting professionals are considered financial institutions, regardless of size.”')
    // 314.3(a) written program; 314.4(f) service providers; 314.4(c)(5) MFA.
    expect(flat).toContain('It asks for a written information security program, oversight of service providers and multi-factor authentication (314.3(a), 314.4(f) and 314.4(c)(5)).')
    // 314.6: "Section 314.4(b)(1), (d)(2), (h), and (i) do not apply to financial institutions that maintain customer information concerning fewer than five thousand consumers."
    expect(flat).toContain('fewer than five thousand consumers')
    for (const s of ['(314.4(b)(1))', '(314.4(d)(2))', '(314.4(h))', '(314.4(i))']) expect(flat).toContain(s)
    expect(flat).toContain('Multi-factor authentication (314.4(c)(5)) and service provider oversight (314.4(f)) are not on that list.')
    // 314.2 service provider: "receives, maintains, processes, or otherwise is permitted access to customer information".
    expect(flat).toContain('Under section 314.2, an AI company that receives, keeps, processes or can access your customer information fits the rule’s definition of a service provider')
    // 314.4(c)(5): "unless your Qualified Individual has approved in writing the use of reasonably equivalent or more secure access controls".
    expect(flat).toContain('unless your Qualified Individual approves an equivalent or more secure control in writing')
    // 314.4(j) + notification event: unencrypted, at least 500 consumers, no later than 30 days after discovery.
    expect(flat).toContain('if unencrypted customer information about at least 500 consumers is acquired without authorization, the firm must notify the FTC as soon as possible and no later than 30 days after discovery')
    expect(page).toContain('we do not give legal advice')
    expect(page).not.toMatch(/guarantee[sd]? compliance|fully compliant|FTC[- ]approved|IRS[- ]approved|certified/i)
  })

  it('is in the sitemap and linked both ways with the Westchester, White Plains, Yonkers and insurance pages', () => {
    expect(sitemap).toMatch(/\{\s*path:\s*'\/locations\/westchester-county\/cpa-firms',\s*lastModified:\s*'2026-11-30'/)
    for (const src of [westchester, whitePlains, yonkers, insurance]) expect(src).toContain(`href: '${PATH}'`)
    for (const href of ['/locations/westchester-county', '/locations/white-plains', '/locations/yonkers', '/locations/westchester-county/insurance-agencies', '/ai-workflows/invoice-discrepancies', '/services/ai-automation']) {
      expect(page).toContain(`href: '${href}'`)
    }
  })
})

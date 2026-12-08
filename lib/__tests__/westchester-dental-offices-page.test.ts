// classification: PRIVATE
// Grok Bot (Crack Bot), 2026-12-08, why: guards for the Westchester dental-office page (daily Google loop).
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const PATH = '/locations/westchester-county/dental-offices'
const URL_ = `https://nyclaw.io${PATH}`

describe('Westchester dental offices page', () => {
  const page = readFileSync(`app${PATH}/page.tsx`, 'utf8')
  const sitemap = readFileSync('app/sitemap.ts', 'utf8')
  const westchester = readFileSync('app/locations/westchester-county/page.tsx', 'utf8')
  const whitePlains = readFileSync('app/locations/white-plains/page.tsx', 'utf8')
  const yonkers = readFileSync('app/locations/yonkers/page.tsx', 'utf8')
  const insurance = readFileSync('app/locations/westchester-county/insurance-agencies/page.tsx', 'utf8')
  const cpa = readFileSync('app/locations/westchester-county/cpa-firms/page.tsx', 'utf8')
  const flat = page.replace(/\s+/g, ' ')

  it('targets "AI for dental offices" + Westchester in title, description, H1 and first copy', () => {
    const title = page.match(/export const metadata[\s\S]*?\n\s*title:\s*'([^']+)'/)?.[1] ?? ''
    expect(title).toBe('AI for Dental Offices, Westchester NY')
    expect(title.length + ' | NYClaw.io'.length).toBeLessThanOrEqual(60)
    const desc = page.match(/export const metadata[\s\S]*?description:\s*\n?\s*'([^']+)'/)?.[1] ?? ''
    expect(desc).toMatch(/^AI for dental offices in Westchester/)
    expect(desc.length).toBeLessThanOrEqual(160)
    expect(page).toContain(`const PAGE_URL = '${URL_}'`)
    expect(page).toContain('canonical: PAGE_URL')
    expect(page).toContain('titleTop="AI for Dental Offices"')
    expect(page).toContain('titleAccent="in Westchester"')
    expect(page.match(/lede="([^"]+)"/)?.[1]).toMatch(/^AI for dental offices/)
    expect(page).not.toMatch(/Safeguards Rule|16 CFR|tax preparation|DFS|Part 500/)
  })

  it('ships Breadcrumb, FAQ and Service JSON-LD, and no LocalBusiness or street address', () => {
    expect(page).toContain('<BreadcrumbJsonLd items={breadcrumbs} />')
    expect(page).toContain('<FAQJsonLd items={faqs} />')
    expect(page).toContain('<ServiceJsonLd')
    expect(page).toContain("{ name: 'Dental Offices', url: PAGE_URL }")
    expect(page).not.toContain('LocalBusiness')
    expect(page).toContain('We do not publish a storefront street address')
    expect(page).not.toMatch(/\d{2,5}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(?:Ave|St|Rd|Blvd|Street|Avenue)/)
  })

  const RESULT_PROMISE = /testimonial|five-star|case study|our clients|\d+% (more|fewer|faster)|hours saved|guarantee|save[sd]? (up to )?\d+\+? hours|\d+\+? hours (a|per|each) (day|week|month)|most (dental|dentists|practice|office) (owners|offices)|(book|get|win|attract) more patients|never miss a call|24\/7/i

  it('makes no client, result, review or product claims', () => {
    expect(page).toContain('These are possible workflows, not client results.')
    expect(page).toContain('Ideas for a first conversation, not client results.')
    expect(page).not.toMatch(RESULT_PROMISE)
    for (const bad of ['never miss a call again', 'answers 24/7', 'book more patients']) expect(bad).toMatch(RESULT_PROMISE)
    expect(page).not.toMatch(/lassie|weave|dentrix|open ?dental|eaglesoft/i)
  })

  it('reuses only prices the site already lists', () => {
    const prices = page.match(/\$\d{1,2},\d{3}(?:–\$\d{1,2},\d{3})?/g) ?? []
    expect([...prices].sort()).toEqual(['$1,000–$2,500', '$3,500–$8,000', '$5,000–$15,000'])
    for (const p of prices) {
      expect(whitePlains).toContain(p)
      expect(westchester).toContain(p)
    }
  })

  it('states the HIPAA rules as eCFR and HHS word them (cited in the header)', () => {
    for (const cite of ['45 CFR 160.103', '164.502(e)(1)(i)', '164.504(e)', '164.404(b)', '164.408', 'eCFR', 'Guidance on HIPAA & Cloud Computing']) {
      expect(page).toContain(cite)
    }
    // 160.103 covered entity (3): "A health care provider who transmits any health information in electronic form in connection with a transaction covered by this subchapter."
    expect(flat).toContain('“a health care provider who transmits any health information in electronic form in connection with a transaction covered by this subchapter,”')
    // HHS cloud guidance intro: "... or a health care provider who conducts certain billing and payment related transactions electronically."
    expect(flat).toContain('“who conducts certain billing and payment related transactions electronically.”')
    // 160.103 business associate (1)(i): "... creates, receives, maintains, or transmits protected health information ..."
    expect(flat).toContain('“creates, receives, maintains, or transmits protected health information.”')
    // HHS cloud guidance: "This is true even if the CSP processes or stores only encrypted ePHI and lacks an encryption key for the data."
    expect(flat).toContain('“even if the CSP processes or stores only encrypted ePHI and lacks an encryption key for the data.”')
    // 164.502(e)(1)(i): "... if the covered entity obtains satisfactory assurance that the business associate will appropriately safeguard the information."
    expect(flat).toContain('“obtains satisfactory assurance that the business associate will appropriately safeguard the information,”')
    // 164.404(b): "without unreasonable delay and in no case later than 60 calendar days after discovery of a breach".
    expect(flat).toContain('without unreasonable delay and no later than 60 calendar days after it finds a breach of unsecured protected health information')
    // 164.408(b)/(c): 500 or more contemporaneously; less than 500 log, not later than 60 days after the end of each calendar year.
    expect(flat).toContain('a breach of 500 or more patients goes to HHS at the same time, unless law enforcement asks for a delay (164.412); smaller ones go in a log that is sent within 60 days after the end of the calendar year')
    // 2026-12-08, Eval FAIL fixes: the three lines below were stated more firmly than 45 CFR.
    // FAQ 3: our own practice, not a rule (164.504(e)(3) allows other arrangements).
    expect(flat).toContain('We keep patient information out of any tool whose vendor won’t sign one.')
    expect(flat).not.toContain('If a vendor will not sign one, patient information stays out of that tool.')
    // FAQ 4: 164.404(b) and 164.408(b) both start "Except as provided in § 164.412" (law-enforcement delay).
    expect(flat).toContain('no later than 60 calendar days after it finds a breach of unsecured protected health information, unless law enforcement asks for a delay (164.412)')
    expect(flat).toContain('a breach of 500 or more patients goes to HHS at the same time, unless law enforcement asks for a delay (164.412)')
    // Body: 160.103 needs PHI handled on the covered entity's behalf; a provider receiving PHI for treatment is excluded.
    // Round 2: 160.103(1) also needs a HIPAA-covered function (e.g. claims) or a listed service (legal, accounting, consulting...).
    expect(flat).toContain('transmits protected health information on the office’s behalf, to do a job HIPAA covers (such as billing or claims) or to provide services such as legal, accounting, consulting or IT, is usually a business associate')
    expect(flat).not.toContain('on the office’s behalf is a business associate')
    expect(flat).toContain('A provider who receives that information to treat a patient is not a business associate.')
    expect(flat).not.toContain('transmits patient information for the office is a business associate')
    expect(page).toContain('we do not give legal advice')
    expect(page).not.toMatch(/HIPAA[- ]compliant (AI|tool|workflow)|fully compliant|guarantee[sd]? compliance|HHS[- ]approved|certified/i)
  })

  it('is in the sitemap and linked both ways with the Westchester, White Plains, Yonkers, CPA and insurance pages', () => {
    expect(sitemap).toMatch(/\{\s*path:\s*'\/locations\/westchester-county\/dental-offices',\s*lastModified:\s*'2026-12-08'/)
    for (const src of [westchester, whitePlains, yonkers, insurance, cpa]) expect(src).toContain(`href: '${PATH}'`)
    for (const href of ['/locations/westchester-county', '/locations/white-plains', '/locations/yonkers', '/locations/westchester-county/cpa-firms', '/locations/westchester-county/insurance-agencies', '/blog/ai-automations-dental', '/services/ai-automation']) {
      expect(page).toContain(`href: '${href}'`)
    }
  })
})

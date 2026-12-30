// classification: PRIVATE
// Grok Bot (Crack Bot), 2026-12-30, why: no NYClaw page answered "ai for veterinary clinics" or "ai for veterinarians"
// (Google autocomplete, 2026-12-30). These guards cover the new Westchester veterinary clinics page.
import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { ATOMS } from '../atoms'
import sitemap from '../../app/sitemap'

const PATH = '/locations/westchester-county/veterinary-clinics'
const URL_ = 'https://nyclaw.io' + PATH
const read = (f: string) => (existsSync(f) ? readFileSync(f, 'utf8') : '')
const page = read('app' + PATH + '/page.tsx')
const flat = page.replace(/\s+/g, ' ')

const sentFrom = [
  'app/page.tsx',
  'app/locations/westchester-county/page.tsx',
  'app/locations/white-plains/page.tsx',
  'app/locations/yonkers/page.tsx',
  'app/locations/westchester-county/cpa-firms/page.tsx',
  'app/locations/westchester-county/dental-offices/page.tsx',
  'app/locations/westchester-county/insurance-agencies/page.tsx',
]

describe('Westchester veterinary clinics page', () => {
  it('exists and targets AI for veterinary clinics in Westchester', () => {
    expect(existsSync('app' + PATH + '/page.tsx')).toBe(true)
    const title = page.match(/export const metadata[\s\S]*?\n\s*title:\s*'([^']+)'/)?.[1] ?? ''
    expect(title).toBe('AI for Veterinary Clinics, Westchester NY')
    const desc = page.match(/export const metadata[\s\S]*?description:\s*\n?\s*'([^']+)'/)?.[1] ?? ''
    expect(desc).toMatch(/^AI for veterinary clinics in Westchester/)
    expect(desc.length).toBeLessThanOrEqual(160)
    expect(page).toContain("const PAGE_URL = '" + URL_ + "'")
    expect(page).toContain('canonical: PAGE_URL')
    expect(page).toContain('titleTop="AI for Veterinary Clinics"')
    expect(page).toContain('titleAccent="in Westchester"')
    expect(page.match(/lede="([^"]+)"/)?.[1]).toMatch(/^AI for veterinary clinics/)
    expect(page).not.toMatch(/noindex/)
  })

  it('ships Breadcrumb, FAQ and Service JSON-LD', () => {
    expect(page).toContain('<BreadcrumbJsonLd items={breadcrumbs} />')
    expect(page).toContain('<FAQJsonLd items={faqs} />')
    expect(page).toContain('<FaqSection')
    expect(page).toContain('items={faqs}')
    expect(page).toContain('<ServiceJsonLd')
    expect(page).toContain("{ name: 'Veterinary Clinics', url: PAGE_URL }")
  })

  it('is registered in the sitemap and atoms map and leads to a conversation', () => {
    const entries = sitemap().filter((e) => e.url === URL_)
    expect(entries).toHaveLength(1)
    expect(entries[0].lastModified).toBe('2026-12-30')
    const atom = ATOMS.find((a) => a.path === PATH)
    expect(atom?.layer).toBe('arrive')
    expect(atom?.next).toBe('/#contact')
    expect(page).toContain('<LocationCta')
    expect(page).toContain("href: '/#contact'")
  })

  it('links both ways with the related location and industry pages', () => {
    for (const f of sentFrom) expect(read(f), f).toContain("href: '" + PATH + "'")
    const out = [
      '/locations/westchester-county',
      '/locations/white-plains',
      '/locations/yonkers',
      '/locations/westchester-county/cpa-firms',
      '/locations/westchester-county/dental-offices',
      '/locations/westchester-county/insurance-agencies',
      '/blog/ai-appointment-scheduling',
      '/services/ai-automation',
      '/services/ai-consulting',
      '/services',
    ]
    for (const href of out) {
      expect(page, href).toContain("href: '" + href + "'")
      expect(existsSync('app' + href + '/page.tsx'), href).toBe(true)
    }
  })

  it('cites only official sources and marks the NYSED text as guidelines', () => {
    const official = [
      'https://www.nysenate.gov/legislation/laws/EDN/6701',
      'https://www.nysenate.gov/legislation/laws/EDN/6702',
      'https://www.nysenate.gov/legislation/laws/EDN/6714',
      'https://www.op.nysed.gov/professions/veterinarian/professional-practice',
      'https://www.avma.org/resources-tools/animal-health-and-welfare/telehealth-telemedicine-veterinary-practice/telehealth-and-telemedicine-faqs',
      'https://www.avma.org/news/building-framework-responsible-ai-veterinary-medicine',
    ]
    for (const u of official) expect(page).toContain("'" + u + "'")
    const external = [...page.matchAll(/https?:\/\/[^'"\s<>)]+/g)].map((m) => m[0]).filter((u) => !u.startsWith('https://nyclaw.io'))
    expect(external.length).toBeGreaterThan(0)
    for (const u of external) expect(official).toContain(u)
    expect(flat).toContain('These guidelines do not carry the force of law or regulation.')
    expect(flat).toContain('Only a person licensed or exempt under this article shall practice veterinary medicine')
    expect(page).toContain('we do not give legal advice')
  })

  // The page must not imply a client history, set a price, describe how often things happen, or expose an address.
  const FORBIDDEN = /testimonial|five-star|case study|our clients|hours saved|guarantee|\$\s?\d|\d+\s?%|\d+\s?(?:hours|minutes)\s(?:a|per)\s(?:day|week|month)|24\/7|streetAddress|postalAddress|LocalBusiness/i
  const FREQUENCY = /\b(?:often|usually|frequently|typically|commonly|rarely|seldom|always|never|every day|each day|each morning|daily|weekly|monthly|yearly|annually|most (?:clients|clinics|practices|veterinarians|vets|owners)|many (?:clients|clinics|practices|veterinarians|vets|owners)|in our experience)\b/i

  it('has no invented results, prices, frequency claims or street address', () => {
    expect(page).toContain('These are possible workflows, not client results.')
    expect(page).toContain('Ideas for a first conversation, not client results.')
    expect(page).not.toMatch(FORBIDDEN)
    // URLs and import paths are not copy.
    const copy = page.replace(/https?:\/\/[^'"\s<>)]+/g, '').replace(/^import .*$/gm, '')
    expect(copy).not.toMatch(FREQUENCY)
    expect(page).not.toMatch(/\d{2,5}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(?:Ave|St|Rd|Blvd|Street|Avenue|Road|Lane|Drive)/)
    expect(page).not.toMatch(/—/)
    for (const bad of ['our clients', '$500', '20%', 'guarantee']) expect(bad).toMatch(FORBIDDEN)
    for (const bad of ['often', 'every day', 'most clinics']) expect(bad).toMatch(FREQUENCY)
  })
})

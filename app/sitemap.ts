import type { MetadataRoute } from 'next'

type Entry = {
  path: string
  lastModified: string
  changeFrequency: 'weekly' | 'monthly'
  priority: number
}

/**
 * Every entry carries its route's real last-commit date. Deliberately NOT
 * `new Date()`: sitemap.ts is evaluated per request, so `new Date()` made all
 * 27 URLs report as modified seconds ago on every single fetch. lastmod exists
 * to tell Google what is worth re-crawling; one that always says "everything
 * just changed" carries no information, and Google's documented response to
 * unreliable lastmod is to ignore the field for the whole site.
 *
 * Bump a date when that page's content meaningfully changes. An accurate but
 * stale date is worth far more than a fresh lie.
 */
const ENTRIES: Entry[] = [
  { path: '/contractor-finder', lastModified: '2026-10-20', changeFrequency: 'monthly', priority: 0.7 },
  // Homepage
  { path: '', lastModified: '2026-12-10', changeFrequency: 'weekly', priority: 1 },
  { path: '/about', lastModified: '2026-12-10', changeFrequency: 'monthly', priority: 0.6 },

  { path: '/work', lastModified: '2026-10-07', changeFrequency: 'monthly', priority: 0.8 },

  // Legal pages
  { path: '/privacy', lastModified: '2026-09-19', changeFrequency: 'monthly', priority: 0.3 },
  { path: '/terms', lastModified: '2026-12-01', changeFrequency: 'monthly', priority: 0.3 },
  { path: '/support', lastModified: '2026-12-01', changeFrequency: 'monthly', priority: 0.3 },
  // Claude Sonnet 5.5, 2026-11-12: Ahrefs flagged 3 indexable pages missing from the sitemap. Dates are each file's last commit.
  { path: '/dmca', lastModified: '2026-10-22', changeFrequency: 'monthly', priority: 0.3 },
  { path: '/contractor-finder/privacy', lastModified: '2026-10-22', changeFrequency: 'monthly', priority: 0.3 },
  // Claude Fable 5.2, 2026-11-15: guide rewritten and facts re-checked today (docs/changes/2026-11-15-guide-rewrite.md).
  { path: '/ai-operators-playbook.html', lastModified: '2026-11-15', changeFrequency: 'monthly', priority: 0.8 },

  // Service pages
  { path: '/demo', lastModified: '2026-11-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/law-firm-workflows', lastModified: '2026-10-06', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/services', lastModified: '2026-10-12', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/services/ai-automation', lastModified: '2026-10-07', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/services/ai-consulting', lastModified: '2026-10-07', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/services/ai-marketing', lastModified: '2026-12-10', changeFrequency: 'monthly', priority: 0.9 },

  // Location pages
  { path: '/locations/westchester-county', lastModified: '2026-11-13', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/locations/white-plains', lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/locations/yonkers', lastModified: '2026-11-13', changeFrequency: 'monthly', priority: 0.8 },
  // Grok Bot (Crack Bot), 2026-11-23, why: daily Google loop, industry-by-area page for "ai for insurance agencies" in Westchester.
  { path: '/locations/westchester-county/insurance-agencies', lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
  // Grok Bot (Crack Bot), 2026-11-30, why: daily Google loop, industry-by-area page for "ai for cpa firms" in Westchester.
  { path: '/locations/westchester-county/cpa-firms', lastModified: '2026-11-30', changeFrequency: 'monthly', priority: 0.8 },
  // Grok Bot (Crack Bot), 2026-12-08, why: daily Google loop, industry-by-area page for "ai for dental offices" in Westchester.
  { path: '/locations/westchester-county/dental-offices', lastModified: '2026-12-08', changeFrequency: 'monthly', priority: 0.8 },
  // Grok Bot (Crack Bot), 2026-12-30, why: daily Google loop, industry-by-area page for "ai for veterinary clinics" in Westchester.
  { path: '/locations/westchester-county/veterinary-clinics', lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/locations/new-york-city', lastModified: '2026-10-07', changeFrequency: 'monthly', priority: 0.8 },

  // Knowledge base
  { path: '/knowledge', lastModified: '2026-07-28', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/knowledge/ai-assistant-identity', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/knowledge/mission-driven-systems', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/knowledge/operational-excellence', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },

  // Resources
  { path: '/resources', lastModified: '2026-12-10', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/free-ai-starter-kit', lastModified: '2026-10-12', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/ai-workflows', lastModified: '2026-10-12', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/ai-workflows/quote-followup', lastModified: '2026-10-12', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/ai-workflows/invoice-discrepancies', lastModified: '2026-10-12', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/ai-workflows/order-handoff', lastModified: '2026-10-12', changeFrequency: 'monthly', priority: 0.7 },

  // Blog
  { path: '/blog', lastModified: '2026-10-17', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/blog/ai-real-estate-agents', lastModified: '2026-09-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-appointment-scheduling', lastModified: '2026-12-10', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-consulting-westchester', lastModified: '2026-09-14', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-automation-agency-vs-ai-answering-service', lastModified: '2026-09-24', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/blog/ai-automation-cost-westchester', lastModified: '2026-08-07', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/chatgpt-vs-ai-consultant', lastModified: '2026-12-16', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/i-audited-my-own-website', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/agentic-ai-security-best-practices', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/gpt-5-4', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/how-to-succeed', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-automation-small-business-nyc', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-automations-car-dealerships', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-automations-dental', lastModified: '2026-10-17', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-automations-medical', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-automations-plumbing-hvac', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/law-firm-client-status-updates', lastModified: '2026-12-07', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/law-firm-missing-document-follow-up', lastModified: '2026-10-08', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/law-firm-new-matter-checklist', lastModified: '2026-11-30', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/law-firm-overdue-invoice-follow-up', lastModified: '2026-11-16', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ai-law-firm-client-intake', lastModified: '2026-10-17', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/revenuecat-pulse', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/zapier-vs-ai-agent', lastModified: '2026-12-10', changeFrequency: 'monthly', priority: 0.7 },
  // Note: /blog/revenuecat-application is intentionally omitted — it carries
  // a noindex directive (personal GitHub links / RevenueCat job application
  // content unrelated to NYClaw's core offering), so it shouldn't appear in
  // the sitemap either.
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://nyclaw.io'

  return ENTRIES.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}

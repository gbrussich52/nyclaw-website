// classification: PUBLIC
// JSON-LD structured data components for SEO
// All content is hardcoded server-side data — no user input, no XSS risk.

import { OG_IMAGE_URL } from '../config'

// Freshness signal for WebSite JSON-LD (geo audit 2026-10-16). Bump when page content changes.
const SITE_LAST_MODIFIED = '2026-10-16'

export function ServiceOverviewJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://nyclaw.io/#service',
    provider: { '@id': 'https://nyclaw.io/#organization' },
    name: 'NYClaw.io',
    description: 'AI and automation agency for small businesses in Westchester County and NYC. Advice, custom builds, marketing systems and a written handoff.',
    url: 'https://nyclaw.io',
    sameAs: [
      'https://x.com/AinsleyNYC',
    ],
    areaServed: [
      {
        '@type': 'City',
        name: 'New York City',
        containedInPlace: { '@type': 'State', name: 'New York' },
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Westchester County',
        containedInPlace: { '@type': 'State', name: 'New York' },
      },
    ],
    serviceType: ['Custom AI Agents', 'Workflow Automation', 'AI Strategy & Roadmaps', 'Marketing Automations'],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

/**
 * Organization identity supplies the provider for the separate Service node.
 * No public office/address is claimed: Google's LocalBusiness requirements
 * must not be satisfied by inventing a street address or private location.
 */
export function OrganizationJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    // Stable @id: gianibrussich.com's Person node lists this exact id under
    // `owns`, so the two sites resolve to one entity graph (2026-09-24).
    '@id': 'https://nyclaw.io/#organization',
    name: 'NYClaw.io',
    url: 'https://nyclaw.io',
    logo: 'https://nyclaw.io/icon',
    description:
      'AI and automation agency for small businesses in Westchester County and NYC. Advice, custom builds, marketing systems and a written handoff.',
    email: 'hello@nyclaw.io',
    areaServed: 'Westchester County, NY',
    // hello@nyclaw.io is the address shown on /about, /privacy and /terms; no phone is published.
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'hello@nyclaw.io',
    },
    sameAs: [
      'https://github.com/gbrussich52',
    ],
    founder: {
      '@type': 'Person',
      '@id': 'https://gianibrussich.com/#person',
      name: 'Giani Brussich',
      sameAs: [
        'https://www.linkedin.com/in/gianib',
        'https://github.com/gbrussich52',
        'https://gianibrussich.com',
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

export function WebSiteJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'NYClaw.io',
    url: 'https://nyclaw.io',
    description: 'Practical AI and automation for small businesses in Westchester County and NYC.',
    dateModified: SITE_LAST_MODIFIED,
    publisher: {
      '@type': 'Organization',
      '@id': 'https://nyclaw.io/#organization',
      name: 'NYClaw.io',
      url: 'https://nyclaw.io',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

export function ServiceJsonLd({
  name,
  description,
  provider = 'NYClaw.io',
  areaServed = 'Westchester County, NY',
  url,
}: {
  name: string
  description: string
  provider?: string
  areaServed?: string
  url: string
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'Organization',
      name: provider,
      url: 'https://nyclaw.io',
    },
    areaServed,
    url,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

// Claude Sonnet 5.5, 2026-12-03: WebPage data for pages that are not articles (the DMCA policy). Dates come from the caller, never from the clock.
export function WebPageJsonLd({
  name,
  description,
  url,
  dateModified,
}: {
  name: string
  description: string
  url: string
  dateModified: string
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url,
    dateModified,
    isPartOf: { '@type': 'WebSite', name: 'NYClaw.io', url: 'https://nyclaw.io' },
    publisher: { '@id': 'https://nyclaw.io/#organization' },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

export function ArticleJsonLd({
  title,
  description,
  url,
  datePublished,
  dateModified,
}: {
  title: string
  description: string
  url: string
  datePublished: string
  dateModified?: string
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    // Claude Sonnet 5.5, 2026-11-12: deep checks found Article schema with no `image` on 19 blog pages. Fixed here once for all callers.
    image: OG_IMAGE_URL,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Organization',
      name: 'NYClaw.io',
      url: 'https://nyclaw.io',
      sameAs: [
        'https://x.com/AinsleyNYC',
      ],
    },
    publisher: {
      '@type': 'Organization',
      name: 'NYClaw.io',
      url: 'https://nyclaw.io',
      sameAs: [
        'https://x.com/AinsleyNYC',
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

/**
 * SoftwareApplicationJsonLd — for a free downloadable tool page (e.g. the
 * Main Street MCP starter kit), distinct from ServiceJsonLd which describes
 * a paid engagement. Free-price offer is hardcoded to match the page's own
 * claim; keep both in sync if the offer ever changes.
 */
export function SoftwareApplicationJsonLd({
  name,
  description,
  url,
  applicationCategory = 'BusinessApplication',
}: {
  name: string
  description: string
  url: string
  applicationCategory?: string
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    url,
    applicationCategory,
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'NYClaw.io',
      url: 'https://nyclaw.io',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

export function FAQJsonLd({ items }: { items: { question: string; answer: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}

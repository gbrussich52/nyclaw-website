import type { Metadata } from 'next'
import ArticleShell from '../components/ArticleShell'

// Claude Sonnet 5.5, 2026-12-03: the old description was 72 characters (Ahrefs: meta description too short). Longer text uses only facts already on this page.
const SUPPORT_DESCRIPTION =
  'How to get help with Local Work, Cited and the NYClaw contractor finder. Email hello@nyclaw.io, or ask for a correction to a business record.'

export const metadata: Metadata = {
  title: 'Support',
  description: SUPPORT_DESCRIPTION,
  alternates: { canonical: 'https://nyclaw.io/support' },
  openGraph: {
    title: 'Support',
    description: SUPPORT_DESCRIPTION,
    url: 'https://nyclaw.io/support',
    type: 'website',
    siteName: 'NYClaw.io',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Support',
    description: SUPPORT_DESCRIPTION,
    images: ['https://nyclaw.io/opengraph-image'],
  },
}

export default function SupportPage() {
  return (
    <ArticleShell
      path="/support"
      backHref="/"
      backLabel="Home"
      meta="Updated December 1, 2026"
      title="Support"
      deck="Help for Local Work, Cited and the contractor finder."
    >
      <h2>How to reach us</h2>
      <p>
        Email <a href="mailto:hello@nyclaw.io">hello@nyclaw.io</a>. We do not promise a
        response time.
      </p>
      <h2>What the app can do</h2>
      <p>
        Local Work, Cited compares a small collection of local electricians, plumbers,
        and general contractors against a job and property type. It shows public
        business sources, selected testimonials labeled as such, and dated county
        license checks. It cannot contact a business, book work, sell a lead, or take
        payment.
      </p>
      <h2>Corrections</h2>
      <p>
        To request a correction or removal of a business record, email{' '}
        <a href="mailto:hello@nyclaw.io?subject=Contractor%20finder%20correction">
          hello@nyclaw.io
        </a>{' '}
        and include the public business or source URL. Do not send homeowner data or
        private group posts.
      </p>
      <h2>Policies</h2>
      <p>
        Read the{' '}
        <a href="/contractor-finder/privacy">contractor finder privacy and source policy</a>{' '}
        and the <a href="/terms">terms of service</a>.
      </p>
    </ArticleShell>
  )
}

import type { Metadata } from 'next'
import ArticleShell from '../components/ArticleShell'

export const metadata: Metadata = {
  title: 'Support',
  description: 'How to get help with Local Work, Cited and the NYClaw contractor finder.',
  alternates: { canonical: 'https://nyclaw.io/support' },
  openGraph: {
    title: 'Support',
    description: 'How to get help with Local Work, Cited and the NYClaw contractor finder.',
    url: 'https://nyclaw.io/support',
    type: 'website',
    siteName: 'NYClaw.io',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Support',
    description: 'How to get help with Local Work, Cited and the NYClaw contractor finder.',
    images: ['https://nyclaw.io/opengraph-image'],
  },
}

export default function SupportPage() {
  return (
    <ArticleShell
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

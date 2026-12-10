// classification: PUBLIC
import type { Metadata } from 'next'
import AinsleyDemoClient from './AinsleyDemoClient'
import NextStep from '../components/NextStep'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Live AI Front Desk Demo (Ainsley)',
  description:
    'Paste your business website and preview a custom sub-second AI phone receptionist built by NYClaw.io for Westchester and NYC small businesses.',
  alternates: { canonical: '/demo' },
  openGraph: {
    title: 'Live AI Front Desk Demo | NYClaw.io',
    description:
      'Enter your website URL to build and test a custom AI front desk receptionist in 10 seconds.',
    url: 'https://nyclaw.io/demo',
    type: 'website',
    // Claude Sonnet 5.5, 2026-12-03: this openGraph block replaced the site default and had no image (Ahrefs: Open Graph tags incomplete). Same shared 1200x630 image the other pages use.
    images: ['https://nyclaw.io/opengraph-image'],
  },
}

export default function DemoPage() {
  const voiceConfigured = Boolean(process.env.XAI_API_KEY)
  return (
    <>
      <AinsleyDemoClient voiceConfigured={voiceConfigured} />
      <div className="mx-auto max-w-[48rem] px-6 pb-24"><NextStep from="/demo" /></div>
    </>
  )
}

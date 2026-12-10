// classification: PUBLIC
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Link from 'next/link'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import OutboundTracker from './components/OutboundTracker'
import { ServiceOverviewJsonLd, WebSiteJsonLd, OrganizationJsonLd } from './components/JsonLd'
import SiteHeader, { Wordmark } from './components/SiteHeader'
import { CALENDLY_URL, SITE } from './config'

// Display: Space Grotesk — geometric, crafted letterforms (AI-native feel).
const spaceGrotesk = localFont({
  src: '../public/fonts/space-grotesk-latin.woff2',
  weight: '400 700',
  variable: '--font-display',
  display: 'swap',
})

// Body: Inter — the SaaS readability standard.
const inter = localFont({
  src: '../public/fonts/inter-latin.woff2',
  weight: '400 700',
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nyclaw.io'),
  title: {
    default: 'NYClaw.io | AI Automation Agency | Westchester, NYC',
    template: '%s | NYClaw.io',
  },
  description:
    'Custom AI agents and workflow automation for small businesses in Westchester and NYC. Improve inquiries, follow-up and repeat work with NYClaw.',
  keywords:
    'AI agency, custom AI agents, AI automation agency, small business AI, workflow automation, Westchester NY, NYC AI agency, AI consulting, agent development',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nyclaw.io',
    siteName: 'NYClaw.io',
    title: 'NYClaw.io | AI Automation Agency | Westchester, NYC',
    description:
      'We design and build custom AI automations and agents for small businesses. Strategy, build, and handoff — Westchester County & NYC.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NYClaw.io | AI Automation Agency | Westchester, NYC',
    description: 'Custom AI automations and agents for small businesses. Free 30-minute call.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-zinc-950 text-zinc-300">
        <ServiceOverviewJsonLd />
        <WebSiteJsonLd />
        <OrganizationJsonLd />
        <SiteHeader />
        {/*
          The header is fixed, so it no longer occupies layout space. This
          spacer keeps every page clear of it; full-bleed heroes cancel it with
          `-mt-[92px]` and paint underneath (see app/page.tsx).
        */}
        <div className="pt-[92px]">
          <main>{children}</main>
        </div>
        <footer className="border-t border-white/10 py-12">
          <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/" aria-label={`${SITE.name} home`}>
                <Wordmark size="sm" />
              </Link>
              <nav className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-zinc-400 [&>a]:py-1.5">
                <Link href="/services" className="transition-colors hover:text-white">Services</Link>
                <Link href="/work" className="transition-colors hover:text-white">Work</Link>
                <Link href="/about" className="transition-colors hover:text-white">About</Link>
                <Link href="/ai-workflows" className="transition-colors hover:text-white">Workflow kits</Link>
                <Link href="/knowledge" className="transition-colors hover:text-white">Knowledge</Link>
                <Link href="/blog" className="transition-colors hover:text-white">Blog</Link>
                <Link href="/resources" className="transition-colors hover:text-white">Free guide</Link>
                <Link href="/free-ai-starter-kit" className="transition-colors hover:text-white">Starter kit</Link>
                <Link href="/lead-leak-grader" className="transition-colors hover:text-white">Lead Leak Grader</Link>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">Free 30-minute call</a>
                <Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link>
                <Link href="/terms" className="transition-colors hover:text-white">Terms</Link>
                <Link href="/dmca" className="transition-colors hover:text-white">DMCA</Link>
                {/* Claude Sonnet 5.5, 2026-12-03: /support had no internal link (Ahrefs: orphan page). */}
                <Link href="/support" className="transition-colors hover:text-white">Support</Link>
              </nav>
            </div>
            <div className="flex flex-col gap-2 text-[13px] text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} {SITE.name} · AI for small businesses · Westchester County, NY</p>
              <p>Less busywork. You keep the final say.</p>
            </div>
          </div>
        </footer>
        {/*
          Analytics. Both report to /_vercel/* on this origin, so the strict CSP
          in next.config.js (script-src 'self', connect-src 'self') covers them
          with no exceptions — unlike Google Analytics, which would need
          googletagmanager.com allow-listed on two directives. Cookieless, so no
          consent banner obligation.
        */}
        <Analytics />
        <OutboundTracker />
        <SpeedInsights />
      </body>
    </html>
  )
}

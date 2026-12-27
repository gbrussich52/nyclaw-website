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
import { atomFor, CALL, FOOTER_GROUPS, FOOTER_LEGAL } from '../lib/atoms'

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
            </div>
            {/*
              Claude Opus 5.5, 2026-12-10: footer is built from the atom map (lib/atoms.ts), grouped by
              what a visitor wants to do. Same destinations as before plus the live demo; a page the map
              does not know cannot appear here.
            */}
            <nav aria-label="Footer" className="grid gap-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
              {FOOTER_GROUPS.map((group) => (
                <div key={group.title} className="flex flex-col gap-1">
                  <p className="pb-1 text-xs font-medium uppercase tracking-[0.08em] text-zinc-500">{group.title}</p>
                  {group.paths.map((path) => <FooterLink key={path} path={path} />)}
                </div>
              ))}
            </nav>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-[13px] text-zinc-400">
              {FOOTER_LEGAL.map((path) => <FooterLink key={path} path={path} />)}
            </div>
            {/* Claude Opus 5.6, 2026-12-27, why: shown on every page, beside the Terms link. */}
            <p className="text-[13px] text-zinc-400">
              General information, not professional advice. AI tools make mistakes, so check the result before you rely on it.
            </p>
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

/** One footer link, named and pointed by the atom map. The free call opens the booking page. */
function FooterLink({ path }: { path: string }) {
  const atom = atomFor(path)
  if (!atom) return null
  const className = 'py-1.5 text-zinc-400 transition-colors hover:text-white'
  return path === CALL ? (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={className}>{atom.name}</a>
  ) : (
    <Link href={path} className={className}>{atom.name}</Link>
  )
}

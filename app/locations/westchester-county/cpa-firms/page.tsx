/* PUBLIC — NYClaw industry-by-area page copy. */
// Grok Bot (Crack Bot), 2026-11-30, why: answers "ai for cpa firms" search (Google autocomplete: "ai tools for cpa firms",
// "ai for small cpa firms", "ai agents for cpa firms", "ai policy for cpa firm", "claude ai for cpa") for Westchester firms
// (daily Google loop, rotation site nyclaw.io).
// Rule facts, read 2026-11-30 (copies in storied-seo/sources/nyclaw-2026-11-30/): FTC Safeguards Rule, 16 CFR Part 314 via eCFR:
// 314.1(b) scope names "tax preparation firms"; 314.2 service provider and notification event; 314.4(c)(5) multi-factor
// authentication; 314.4(f) oversee service providers; 314.4(j) notice to the FTC (at least 500 consumers, no later than 30 days);
// 314.6 exceptions (fewer than five thousand consumers: 314.4(b)(1), (d)(2), (h), (i) do not apply). IRS Publication 5708
// (Rev. 8-2024), "Creating a Written Information Security Plan for your Tax & Accounting Practice"; IRS Publication 4557.
// Workflows below are possible examples, not client results. Prices are the ones the location pages already list.
import type { Metadata } from 'next'
import Link from 'next/link'
import { FileSearch, FileSignature, Scale, Inbox, CalendarClock, ShieldCheck } from 'lucide-react'
import { BreadcrumbJsonLd, FAQJsonLd, ServiceJsonLd } from '../../../components/JsonLd'
import FaqSection from '../../../components/FaqSection'
import LocationHero from '../../_components/LocationHero'
import SectionIntro from '../../_components/SectionIntro'
import ProcessSteps from '../../_components/ProcessSteps'
import LocationCta from '../../_components/LocationCta'
import InternalLinks from '../../_components/InternalLinks'
import { CALENDLY_URL } from '../../../config'

const PAGE_URL = 'https://nyclaw.io/locations/westchester-county/cpa-firms'

export const metadata: Metadata = {
  title: 'AI for CPA Firms, Westchester NY',
  description:
    'AI for CPA firms in Westchester: client document chasing, engagement letters and invoice checks with staff review, scoped around the FTC Safeguards Rule.',
  keywords:
    'AI for CPA firms, AI for CPA firms Westchester, AI tools for CPA firms, AI for small CPA firms, AI for accounting firms Westchester NY, AI for tax preparers',
  openGraph: {
    title: 'AI for CPA Firms in Westchester, NY | NYClaw.io',
    description:
      'Possible AI workflows for Westchester CPA and tax firms, from missing client documents to engagement letters, with a person approving what goes out.',
    url: PAGE_URL,
    siteName: 'NYClaw.io',
    type: 'website',
    locale: 'en_US',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI for CPA Firms in Westchester, NY | NYClaw.io',
    description:
      'AI workflow help for Westchester CPA firms, scoped around the FTC Safeguards Rule. Start with a free 30-minute call.',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

const workflows = [
  {
    Icon: FileSearch,
    label: 'Missing client documents',
    desc: 'A tracker could list which clients still owe a W-2, a 1099 or a brokerage statement, and draft short reminders. A staff member decides when each one is sent.',
  },
  {
    Icon: FileSignature,
    label: 'Engagement letters',
    desc: 'Your standard letter could be filled from the client record and any unsigned ones flagged after a set number of days. A partner reads the terms before anything goes out.',
  },
  {
    Icon: Scale,
    label: 'Invoice checks',
    desc: 'Expected, billed and paid totals could be compared and the gaps listed for review. Our invoice discrepancy workflow guide shows the shape of it.',
  },
  {
    Icon: Inbox,
    label: 'Client status emails',
    desc: 'Messages like “did you get my papers?” could be sorted and routed to the preparer who owns the return. Tax advice stays with your CPAs and preparers.',
  },
  {
    Icon: CalendarClock,
    label: 'Deadline reminders',
    desc: 'Meeting requests and filing or extension dates you already track could become dated tasks and reminder drafts, sent on a schedule your staff set.',
  },
  {
    Icon: ShieldCheck,
    label: 'Vendor and access check',
    desc: 'For each AI tool we write down the customer information it would see, the logins it needs and the safeguards its contract promises, so your Qualified Individual can weigh it against the firm’s security program.',
  },
]

const phases = [
  {
    step: 'Scope',
    title: 'Choose the pile that grows',
    desc: 'Pick one backlog, such as missing documents in tax season. First we check what your practice software, portal and email can already do.',
  },
  {
    step: 'Build',
    title: 'Price it in writing, then wire it up',
    desc: 'The written quote lists every tool, where customer information travels, the cost and the timing. Anything not on that list is not built.',
  },
  {
    step: 'Handoff',
    title: 'Run it with your team',
    desc: 'Staff try it on a set of agreed sample files while we watch. You keep a short manual that flags each step a CPA or preparer must approve.',
  },
]

const explore = [
  { label: 'AI for Westchester Businesses', href: '/locations/westchester-county' },
  { label: 'AI for White Plains Businesses', href: '/locations/white-plains' },
  { label: 'AI for Yonkers Businesses', href: '/locations/yonkers' },
  { label: 'AI for Westchester Insurance Agencies', href: '/locations/westchester-county/insurance-agencies' },
  { label: 'AI for Westchester Dental Offices', href: '/locations/westchester-county/dental-offices' }, // Grok Bot (Crack Bot), 2026-12-08: industry page link
  { label: 'AI for Westchester Veterinary Clinics', href: '/locations/westchester-county/veterinary-clinics' }, // Grok Bot (Crack Bot), 2026-12-30: industry page link
  { label: 'Invoice discrepancy workflow', href: '/ai-workflows/invoice-discrepancies' },
  { label: 'AI Automation', href: '/services/ai-automation' },
  { label: 'AI Consulting', href: '/services/ai-consulting' },
]

const breadcrumbs = [
  { name: 'Home', url: 'https://nyclaw.io' },
  { name: 'Westchester County', url: 'https://nyclaw.io/locations/westchester-county' },
  { name: 'CPA Firms', url: PAGE_URL },
]

const faqs = [
  {
    question: 'Does the FTC Safeguards Rule apply to my CPA firm?',
    answer:
      'If your firm prepares tax returns, it likely does. The rule, 16 CFR Part 314, names “tax preparation firms” among the businesses it covers, and IRS Publication 5708 says that under the Gramm-Leach-Bliley Act and the Safeguards Rule, “tax and accounting professionals are considered financial institutions, regardless of size.” Ask your own counsel or compliance adviser to confirm; we do not give legal advice.',
  },
  {
    question: 'We are a small firm. Are we exempt?',
    answer:
      'Partly. Section 314.6 says four requirements do not apply to a firm that keeps customer information on fewer than five thousand consumers: the written risk assessment (314.4(b)(1)), the monitoring and testing rules for information systems (314.4(d)(2)), the written incident response plan (314.4(h)) and the yearly written report from your Qualified Individual (314.4(i)). Multi-factor authentication (314.4(c)(5)) and service provider oversight (314.4(f)) are not on that list.',
  },
  {
    question: 'What does the rule mean for an AI tool?',
    answer:
      'Under section 314.2, an AI company that receives, keeps, processes or can access your customer information fits the rule’s definition of a service provider. Section 314.4(f) asks you to choose providers that can keep appropriate safeguards, to require those safeguards by contract and to check them from time to time based on risk. Section 314.4(c)(5) requires multi-factor authentication for anyone accessing any information system, unless your Qualified Individual approves an equivalent or more secure control in writing.',
  },
  {
    question: 'What if client data is exposed?',
    answer:
      'Under 314.4(j), if unencrypted customer information about at least 500 consumers is acquired without authorization, the firm must notify the FTC as soon as possible and no later than 30 days after discovery. IRS Publication 5708 lists the same duty. A plan for who makes that call belongs in your written security plan.',
  },
  {
    question: 'Will an AI tool email clients without a person checking?',
    answer:
      'Only if the written scope says so, and we would start with drafts. Each workflow above prepares a reminder, a letter or a routed email; someone at your firm reads it and presses send. Tax advice stays with your CPAs and preparers. These are possible workflows, not client results.',
  },
  {
    question: 'What does this cost, and do you come to the office?',
    answer:
      'The first 30-minute call is free. After that, the site’s listed ranges apply: a written roadmap at $1,000–$2,500, an agent sprint at $3,500–$8,000 and a workflow system at $5,000–$15,000, with the price fixed in writing before work starts. We are based in Westchester and serve the area: in person at your office when the job needs it, remote otherwise. We do not publish a storefront street address.',
  },
]

export default function WestchesterCpaFirmsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FAQJsonLd items={faqs} />
      <ServiceJsonLd
        name="AI workflow automation for CPA firms"
        description="Scoped AI and workflow automation for Westchester County CPA and tax firms: missing client documents, engagement letters, invoice checks and deadline reminders, with staff review."
        url={PAGE_URL}
      />

      <LocationHero
        badge="CPA firms in Westchester, NY"
        titleTop="AI for CPA Firms"
        titleAccent="in Westchester"
        lede="AI for CPA firms starts with the work that piles up before each deadline: missing client documents, unsigned engagement letters and invoices that do not match."
        blurb="We map one backlog, use what your practice software and email already do, and add only the missing pieces. Someone at the firm reads anything before a client does, and each tool is listed in writing so it fits your Safeguards Rule program."
        primary={{ label: 'Book a free 30-minute call', href: CALENDLY_URL, external: true }}
        secondary={{ label: 'Send us a note instead', href: '/#contact' }}
      />

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-[44rem] flex-col gap-10">
          <SectionIntro eyebrow="Where the Hours Go" title="The Chasing Behind Each Return" />
          <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-zinc-300">
            <p>
              A client who has not sent a 1099, an engagement letter still waiting for a signature, a
              payment that does not match the bill: none is hard, and all of them take staff hours in
              the weeks before a deadline. Those emails, lists and reminders are where we look first.
            </p>
            <p>
              A firm that prepares returns has one more thing to check. The FTC’s Safeguards Rule, 16
              CFR Part 314, names tax preparation firms among the businesses it covers. It asks for a written
              information security program, oversight of service providers and multi-factor
              authentication (314.3(a), 314.4(f) and 314.4(c)(5)). So
              an AI tool that reads customer information has to fit that plan before it goes live.
            </p>
            <p>
              So we begin with a map: every system that would touch customer information, the vendor
              behind it and the people with access, on one page your security lead can mark up. Only
              after that do we set up the drafts, lists and checks the partners agreed to, and try each
              one on real cases with your team.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-[64rem] flex-col gap-12">
          <SectionIntro
            eyebrow="Possible Workflows"
            title="Where a Westchester CPA Firm Might Start"
            blurb="Ideas for a first conversation, not client results. The right one depends on your practice software, your client portal and which partner signs off."
          />
          <div className="hairline-grid grid overflow-hidden rounded-sm border border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {workflows.map(({ Icon, label, desc }) => (
              <div key={label} className="flex flex-col gap-3 p-9">
                <div className="flex items-center gap-2">
                  <Icon size={16} strokeWidth={1.75} className="text-white" aria-hidden="true" />
                  <h3 className="text-sm font-medium text-white">{label}</h3>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-zinc-400">
            See the{' '}
            <Link href="/ai-workflows/invoice-discrepancies" className="font-medium text-white underline underline-offset-4">
              invoice discrepancy workflow guide
            </Link>
            , or{' '}
            <Link href="/locations/westchester-county" className="font-medium text-white underline underline-offset-4">
              AI for Westchester County businesses
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-[56rem] flex-col gap-10">
          <SectionIntro
            eyebrow="Our Process"
            title="One Backlog, Then a Tested Handoff"
            blurb="How long it takes depends on your software and who has to approve access. We write that down before work starts."
          />
          <ProcessSteps items={phases} />
        </div>
      </section>

      <FaqSection
        blurb="Common questions from Westchester CPA and tax firms about AI and the FTC Safeguards Rule. General information, not legal advice."
        items={faqs}
      />

      <LocationCta
        eyebrow="Westchester CPA firms"
        title="Which backlog would you clear first?"
        blurb="Book a free 30-minute call. Have one backlog in mind, a list of the software you run and the person who owns your security program."
      />

      <InternalLinks links={explore} />
    </>
  )
}

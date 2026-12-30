/* PUBLIC — NYClaw industry-by-area page copy. */
// Grok Bot (Crack Bot), 2026-12-08, why: answers "ai for dental offices" / "ai for dental practices" search (Google autocomplete:
// "ai receptionist for dental offices", "ai software for dental offices", "ai tools for dental offices", "ai assistant for dental
// office", "ai agents for dental practices", "best ai for dental practice") for Westchester practices (daily Google loop, rotation
// site nyclaw.io).
// Rule facts, read 2026-12-08 (copies in storied-seo/sources/nyclaw-2026-12-08/): HIPAA via eCFR (current, up to date as of
// 2026-12-04): 45 CFR 160.103 definitions of covered entity and business associate; 164.502(e)(1)(i) satisfactory assurance;
// 164.504(e) business associate contracts; 164.404(b) notice to individuals no later than 60 calendar days after discovery;
// 164.408(b) and (c) notice to the Secretary (500 or more: at the same time; fewer than 500: log, then within 60 days after the end
// of the calendar year). HHS "Guidance on HIPAA & Cloud Computing" (content last reviewed December 23, 2022).
// Workflows below are possible examples, not client results. Prices are the ones the location pages already list.
import type { Metadata } from 'next'
import Link from 'next/link'
import { PhoneMissed, CalendarClock, FileStack, ClipboardCheck, ListTodo, ShieldCheck } from 'lucide-react'
import { BreadcrumbJsonLd, FAQJsonLd, ServiceJsonLd } from '../../../components/JsonLd'
import FaqSection from '../../../components/FaqSection'
import LocationHero from '../../_components/LocationHero'
import SectionIntro from '../../_components/SectionIntro'
import ProcessSteps from '../../_components/ProcessSteps'
import LocationCta from '../../_components/LocationCta'
import InternalLinks from '../../_components/InternalLinks'
import { CALENDLY_URL } from '../../../config'

const PAGE_URL = 'https://nyclaw.io/locations/westchester-county/dental-offices'

export const metadata: Metadata = {
  title: 'AI for Dental Offices, Westchester NY',
  description:
    'AI for dental offices in Westchester: missed-call callbacks, recall lists, claim paperwork and intake checks with staff review, scoped around HIPAA.',
  keywords:
    'AI for dental offices, AI for dental practices, AI for dental offices Westchester, AI receptionist for dental offices, AI tools for dental offices, AI for dentists Westchester NY',
  openGraph: {
    title: 'AI for Dental Offices in Westchester, NY | NYClaw.io',
    description:
      'Possible AI workflows for Westchester dental offices, from missed calls to recall lists, with front-desk staff approving what reaches a patient.',
    url: PAGE_URL,
    siteName: 'NYClaw.io',
    type: 'website',
    locale: 'en_US',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI for Dental Offices in Westchester, NY | NYClaw.io',
    description:
      'AI workflow help for Westchester dental offices, scoped around HIPAA business associate rules. Start with a free 30-minute call.',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

const workflows = [
  {
    Icon: PhoneMissed,
    label: 'Missed calls and voicemail',
    desc: 'Calls the front desk could not pick up could be turned into one callback list, sorted by new patient, emergency or billing question, with a short note on each. A person makes the call.',
  },
  {
    Icon: CalendarClock,
    label: 'Recall reminders',
    desc: 'Patients past due for a cleaning could be pulled from your practice software into a list, with reminder drafts. Staff choose who gets one and when.',
  },
  {
    Icon: FileStack,
    label: 'Claim paperwork',
    desc: 'Claims or pre-authorizations still waiting on an X-ray, a narrative or a signature could be listed each morning for the billing coordinator, who decides what to send.',
  },
  {
    Icon: ClipboardCheck,
    label: 'New-patient intake',
    desc: 'Forms sent before a first visit could be checked for blank fields, such as insurance details or a medication list, so the desk can ask before the patient arrives.',
  },
  {
    Icon: ListTodo,
    label: 'Treatment still to schedule',
    desc: 'Treatment a patient agreed to but has not booked could be listed for a follow-up call. What to recommend stays with the dentist.',
  },
  {
    Icon: ShieldCheck,
    label: 'Vendor and BAA check',
    desc: 'For each AI tool we write down the patient information it would see, the logins it needs and whether the vendor will sign a business associate agreement, so your privacy lead can decide.',
  },
]

const phases = [
  {
    step: 'Scope',
    title: 'Pick the list that grows',
    desc: 'Choose one backlog, such as missed calls or overdue recalls. First we check what your practice software, phone system and patient texting tool can already do.',
  },
  {
    step: 'Build',
    title: 'Price it in writing, then wire it up',
    desc: 'The written quote lists every tool, where patient information travels, which vendors sign a business associate agreement, the cost and the timing. Anything not on that list is not built.',
  },
  {
    step: 'Handoff',
    title: 'Run it with your team',
    desc: 'The front desk tries it on a set of agreed sample days while we watch. You keep a short manual that flags each step a person must approve.',
  },
]

const explore = [
  { label: 'AI for Westchester Businesses', href: '/locations/westchester-county' },
  { label: 'AI for White Plains Businesses', href: '/locations/white-plains' },
  { label: 'AI for Yonkers Businesses', href: '/locations/yonkers' },
  { label: 'AI for Westchester CPA Firms', href: '/locations/westchester-county/cpa-firms' },
  { label: 'AI for Westchester Insurance Agencies', href: '/locations/westchester-county/insurance-agencies' },
  { label: 'AI for Westchester Veterinary Clinics', href: '/locations/westchester-county/veterinary-clinics' }, // Grok Bot (Crack Bot), 2026-12-30: industry page link
  { label: 'Dental office automation: five workflows', href: '/blog/ai-automations-dental' },
  { label: 'AI Automation', href: '/services/ai-automation' },
  { label: 'AI Consulting', href: '/services/ai-consulting' },
]

const breadcrumbs = [
  { name: 'Home', url: 'https://nyclaw.io' },
  { name: 'Westchester County', url: 'https://nyclaw.io/locations/westchester-county' },
  { name: 'Dental Offices', url: PAGE_URL },
]

const faqs = [
  {
    question: 'Does HIPAA apply to my dental office?',
    answer:
      'If your office bills insurers electronically, it likely does. The HIPAA definitions in 45 CFR 160.103 list as a covered entity “a health care provider who transmits any health information in electronic form in connection with a transaction covered by this subchapter,” and HHS sums that up as a provider “who conducts certain billing and payment related transactions electronically.” Ask your own counsel or compliance adviser to confirm; we do not give legal advice.',
  },
  {
    question: 'Is an AI company a business associate?',
    answer:
      'If it handles patient information for you, yes. Section 160.103 defines a business associate as a person who, on behalf of a covered entity, “creates, receives, maintains, or transmits protected health information.” HHS guidance on cloud computing adds that this is true “even if the CSP processes or stores only encrypted ePHI and lacks an encryption key for the data.”',
  },
  {
    question: 'Do we need a business associate agreement with the AI vendor?',
    answer:
      'Yes, before it touches patient information. Section 164.502(e)(1)(i) lets an office share that information with a business associate only if it “obtains satisfactory assurance that the business associate will appropriately safeguard the information,” and 164.504(e) sets out what that contract must say. We keep patient information out of any tool whose vendor won’t sign one.',
  },
  {
    question: 'What if patient data is exposed?',
    answer:
      'Under 164.404(b), the office must tell each affected patient without unreasonable delay and no later than 60 calendar days after it finds a breach of unsecured protected health information, unless law enforcement asks for a delay (164.412). Under 164.408, a breach of 500 or more patients goes to HHS at the same time, unless law enforcement asks for a delay (164.412); smaller ones go in a log that is sent within 60 days after the end of the calendar year. Who makes those calls belongs in your written plan.',
  },
  {
    question: 'Will an AI receptionist talk to patients on its own?',
    answer:
      'Only if the written scope says so, and we would start with drafts and lists. Each workflow above prepares a callback list, a reminder or a flagged form; someone at the front desk reads it and decides. Clinical advice stays with your dentists and hygienists. These are possible workflows, not client results.',
  },
  {
    question: 'What does this cost, and do you come to the office?',
    answer:
      'The first 30-minute call is free. After that, the site’s listed ranges apply: a written roadmap at $1,000–$2,500, an agent sprint at $3,500–$8,000 and a workflow system at $5,000–$15,000, with the price fixed in writing before work starts. We are based in Westchester and serve the area: in person at your office when the job needs it, remote otherwise. We do not publish a storefront street address.',
  },
]

export default function WestchesterDentalOfficesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FAQJsonLd items={faqs} />
      <ServiceJsonLd
        name="AI workflow automation for dental offices"
        description="Scoped AI and workflow automation for Westchester County dental offices: missed-call callback lists, recall reminders, claim paperwork and intake checks, with staff review."
        url={PAGE_URL}
      />

      <LocationHero
        badge="Dental offices in Westchester, NY"
        titleTop="AI for Dental Offices"
        titleAccent="in Westchester"
        lede="AI for dental offices starts at the front desk: calls nobody could answer, patients overdue for a cleaning and claims waiting on one more attachment."
        blurb="We map one backlog, use what your practice software and phone system already do, and add only the missing pieces. A person reads anything before a patient does, and no tool sees patient information until its vendor signs a business associate agreement."
        primary={{ label: 'Book a free 30-minute call', href: CALENDLY_URL, external: true }}
        secondary={{ label: 'Send us a note instead', href: '/#contact' }}
      />

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-[44rem] flex-col gap-10">
          <SectionIntro eyebrow="Where the Hours Go" title="The Work Around Each Chair" />
          <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-zinc-300">
            <p>
              A voicemail from a new patient, a recall list nobody has worked this month, a claim sent back
              for a missing X-ray: none is hard, and each one waits while the desk checks patients in and
              out. Those calls, lists and forms are where we look first.
            </p>
            <p>
              A dental office has one more thing to check. Under HIPAA, an outside company that creates,
              receives, maintains or transmits protected health information on the office’s behalf, to do a job HIPAA covers (such as
              billing or claims) or to provide services such as legal, accounting, consulting or IT, is usually a business associate
              (45 CFR 160.103). A provider who receives that information to treat a patient is not a business associate. The office needs its written assurance before sharing that information
              (164.502(e) and 164.504(e)). So an AI tool that reads patient records or call notes needs a
              signed agreement before it goes live.
            </p>
            <p>
              So we begin with a map: every system that would touch patient information, the vendor behind
              it, whether that vendor signs a business associate agreement and who on staff has access, on
              one page your privacy lead can mark up. Only after that do we set up the lists and drafts the
              dentists agreed to, and try each one on real days with your team.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-[64rem] flex-col gap-12">
          <SectionIntro
            eyebrow="Possible Workflows"
            title="Where a Westchester Dental Office Might Start"
            blurb="Ideas for a first conversation, not client results. The right one depends on your practice software, your phone system and who signs off."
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
            Read{' '}
            <Link href="/blog/ai-automations-dental" className="font-medium text-white underline underline-offset-4">
              dental office automation: five workflows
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
            blurb="How long it takes depends on your software and which vendors sign an agreement. We write that down before work starts."
          />
          <ProcessSteps items={phases} />
        </div>
      </section>

      <FaqSection
        blurb="Common questions from Westchester dental offices about AI and HIPAA. General information, not legal advice."
        items={faqs}
      />

      <LocationCta
        eyebrow="Westchester dental offices"
        title="Which list would you clear first?"
        blurb="Book a free 30-minute call. Have one backlog in mind, a list of the software you run and the person who handles patient privacy."
      />

      <InternalLinks links={explore} />
    </>
  )
}

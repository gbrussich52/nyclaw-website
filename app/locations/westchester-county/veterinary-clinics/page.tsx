/*/* PUBLIC: NYClaw industry-by-area page copy. */
// Grok Bot (Crack Bot), 2026-12-30, why: answers "ai for veterinary clinics" / "ai for veterinarians" (Google autocomplete:
// "ai receptionist for veterinary clinics", "ai for veterinarians", "ai scribe for veterinarians", "ai tools for veterinarians",
// "ai agents for veterinarians") for Westchester clinics (Google SEO loop, rotation site nyclaw.io).
// Veterinary facts, read 2026-12-30: New York Education Law 6701, 6702 and 6714(1) (NY Senate Open Legislation);
// NYSED Office of the Professions, Professional Practice Guidelines for Veterinarian (guidelines 2.1 D, 5.11, 5.12, 5.15);
// AVMA telehealth and telemedicine FAQs; AVMA News, "Building a framework for responsible AI in veterinary medicine" (2025-11-18).
// Workflows below are possible examples, not client results.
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

const PAGE_URL = 'https://nyclaw.io/locations/westchester-county/veterinary-clinics'

export const metadata: Metadata = {
  title: 'AI for Veterinary Clinics, Westchester NY',
  description:
    'AI for veterinary clinics in Westchester: client messages, appointment requests, draft visit notes and record requests, with review by your veterinary team.',
  keywords:
    'AI for veterinary clinics, AI for veterinarians, AI for veterinary clinics Westchester, AI receptionist for veterinary clinics, AI tools for veterinarians, AI scribe for veterinarians',
  openGraph: {
    title: 'AI for Veterinary Clinics in Westchester, NY | NYClaw.io',
    description:
      'Possible AI workflows for Westchester veterinary clinics, from client messages to record requests, with your team reviewing the drafts.',
    url: PAGE_URL,
    siteName: 'NYClaw.io',
    type: 'website',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI for Veterinary Clinics in Westchester, NY | NYClaw.io',
    description:
      'AI workflow help for Westchester veterinary clinics. Start with a free 30-minute call.',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

const workflows = [
  {
    Icon: PhoneMissed,
    label: 'Client calls and messages',
    desc: 'Voicemails and emails could be turned into a list for the front desk, grouped as appointment requests, record requests, refill requests or messages about an animal’s health. The original message stays attached so a person can read it.',
  },
  {
    Icon: CalendarClock,
    label: 'Appointment requests',
    desc: 'A tool could match a request to the client and the animal, list your open appointment times and draft a reply. Staff confirm the booking before the client receives it.',
  },
  {
    Icon: FileStack,
    label: 'Draft visit notes',
    desc: 'A veterinarian’s dictated notes could become a draft visit record, with gaps marked where the notes say nothing. The veterinarian checks and edits the draft before adding it to the animal’s record.',
  },
  {
    Icon: ClipboardCheck,
    label: 'New-client intake',
    desc: 'Forms from new clients could be checked for missing details, such as the owner’s contact information or the name of the animal’s previous veterinarian, and the gaps sent to your staff.',
  },
  {
    Icon: ListTodo,
    label: 'Record requests',
    desc: 'Requests for copies of records could be gathered with the original request and a list of the documents on file. The person your clinic names decides what to release and to whom.',
  },
  {
    Icon: ShieldCheck,
    label: 'Vendor access check',
    desc: 'For each tool, we write down what information it would receive, where the vendor stores it, whether the vendor uses it to train models, who can log in and how to delete the information.',
  },
]

const phases = [
  {
    step: 'Scope',
    title: 'Choose one task',
    desc: 'Name the task you want help with. We check what your practice software, phone system and client messaging tool can do now, and agree on which steps need a person.',
  },
  {
    step: 'Build',
    title: 'Try it on sample records',
    desc: 'We put the tools, the data flow, the reviewer and the cost in writing. The first trial uses sample records with no client information.',
  },
  {
    step: 'Handoff',
    title: 'Review drafts with your team',
    desc: 'Your team compares draft outputs with the original messages or notes and records errors. Before we hand it over, we show your staff how to pause the workflow.',
  },
]

const sources = [
  { label: 'New York Education Law § 6701: definition of veterinary medicine', href: 'https://www.nysenate.gov/legislation/laws/EDN/6701' },
  { label: 'New York Education Law § 6702: practice of veterinary medicine', href: 'https://www.nysenate.gov/legislation/laws/EDN/6702' },
  { label: 'New York Education Law § 6714: treatment records', href: 'https://www.nysenate.gov/legislation/laws/EDN/6714' },
  { label: 'NYSED Office of the Professions: Professional Practice Guidelines for Veterinarian', href: 'https://www.op.nysed.gov/professions/veterinarian/professional-practice' },
  { label: 'AVMA: Telehealth and telemedicine FAQs', href: 'https://www.avma.org/resources-tools/animal-health-and-welfare/telehealth-telemedicine-veterinary-practice/telehealth-and-telemedicine-faqs' },
  { label: 'AVMA News: Building a framework for responsible AI in veterinary medicine (November 2025)', href: 'https://www.avma.org/news/building-framework-responsible-ai-veterinary-medicine' },
]

const explore = [
  { label: 'AI for Westchester Businesses', href: '/locations/westchester-county' },
  { label: 'AI for White Plains Businesses', href: '/locations/white-plains' },
  { label: 'AI for Yonkers Businesses', href: '/locations/yonkers' },
  { label: 'AI for Westchester Dental Offices', href: '/locations/westchester-county/dental-offices' },
  { label: 'AI for Westchester CPA Firms', href: '/locations/westchester-county/cpa-firms' },
  { label: 'AI for Westchester Insurance Agencies', href: '/locations/westchester-county/insurance-agencies' },
  { label: 'AI Appointment Scheduling', href: '/blog/ai-appointment-scheduling' },
  { label: 'AI Automation', href: '/services/ai-automation' },
  { label: 'AI Consulting', href: '/services/ai-consulting' },
  { label: 'Services and Pricing', href: '/services' },
]

const breadcrumbs = [
  { name: 'Home', url: 'https://nyclaw.io' },
  { name: 'Westchester County', url: 'https://nyclaw.io/locations/westchester-county' },
  { name: 'Veterinary Clinics', url: PAGE_URL },
]

const faqs = [
  {
    question: 'Can an AI receptionist answer questions about a pet’s health?',
    answer:
      'The workflows on this page would pass those questions to your veterinary team. New York Education Law § 6701 defines veterinary medicine as “diagnosing, treating, operating, or prescribing for any animal disease, pain, injury, deformity or dental or physical condition,” and includes inserting a microchip to identify an animal. Section 6702(1) says: “Only a person licensed or exempt under this article shall practice veterinary medicine or use the title ‘veterinarian’.” Ask your own counsel or the New York State Board for Veterinary Medicine about your clinic; we do not give legal advice.',
  },
  {
    question: 'What should an automated message say when the clinic is closed?',
    answer:
      'The NYSED practice guidelines say an answering machine or service should tell the public the business hours of the veterinary facility and when veterinary care is available. They also say the veterinarian should give clients direct contact information for emergency veterinary services and name who to contact in the veterinarian’s absence (guideline 2.1 D). Your clinic writes and approves that message.',
  },
  {
    question: 'Can an AI scribe refill or prescribe medication for a patient?',
    answer:
      'In the workflows described here, refill requests go to the veterinarian. The NYSED practice guidelines say a veterinarian should prescribe or supply prescription drugs only when a veterinarian-client-patient relationship (VCPR) has been established and the veterinarian has determined that the drug is therapeutically indicated for the animal (guideline 5.12). Guideline 5.11 says the veterinarian assumes responsibility for medical judgments with the assent of the owner or the owner’s authorized agent.',
  },
  {
    question: 'What should we check before putting AI-drafted notes in a patient record?',
    answer:
      'Have the veterinarian compare the draft with the notes or recording it came from. The NYSED practice guidelines say veterinarians must prepare contemporaneous, permanent treatment records that reflect the treatment or services rendered, and keep those records secure and confidential. They say electronic medical records must include electronic signatures or computer-generated signature codes with a date and time stamp for each entry, and that there must be a way to track access and edits by users (guideline 5.15).',
  },
  {
    question: 'What happens when a pet owner asks for copies of records?',
    answer:
      'Under New York Education Law § 6714(1), when an owner makes a written request for records of an animal treated by a veterinarian, or under that veterinarian’s supervision,, the veterinarian must provide the owner with a copy of all records relating to that treatment within a reasonable time. The veterinarian may charge a reasonable amount for copies. A workflow can collect the documents into one place for staff to review before anyone releases them.',
  },
  {
    question: 'Does remote care change the veterinary responsibilities?',
    answer:
      'The AVMA says the standard of care is the same whether care is given by telemedicine or in the hospital. It also says that if no VCPR exists, a veterinarian or other veterinary care professional can offer only general advice that is not specific to a particular patient, and it refers veterinarians to their state licensing board.',
  },
  {
    question: 'How do we start, and can we meet in Westchester?',
    answer:
      'Book a free 30-minute call or send us a note about the task. NYClaw.io is based in Westchester County, NY. We can discuss an in-person meeting or remote review based on the workflow, location and scope. We do not publish a storefront street address. These are possible workflows, not client results.',
  },
]

export default function WestchesterVeterinaryClinicsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FAQJsonLd items={faqs} />
      <ServiceJsonLd
        name="AI workflow automation for veterinary clinics"
        description="AI and workflow automation for Westchester County veterinary clinics: client messages, appointment requests, draft visit notes and record requests, with staff review."
        url={PAGE_URL}
      />

      <LocationHero
        badge="Veterinary clinics in Westchester, NY"
        titleTop="AI for Veterinary Clinics"
        titleAccent="in Westchester"
        lede="AI for veterinary clinics can sort client messages, prepare appointment replies and draft visit notes for your team to review."
        blurb="NYClaw.io sets up these workflows around the software your clinic uses. Your staff check what goes to a client, and your veterinarians make the medical decisions."
        primary={{ label: 'Book a free 30-minute call', href: CALENDLY_URL, external: true }}
        secondary={{ label: 'Send us a note instead', href: '/#contact' }}
      />

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-[44rem] flex-col gap-10">
          <SectionIntro eyebrow="The Boundary" title="Decide What the Tool May Do" />
          <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-zinc-300">
            <p>
              Take a message from a client asking whether to bring in a dog that stopped eating. A tool could
              copy the client’s words into a list for your team, along with the phone number. It should not
              write back with advice about the dog. Before we build anything, we write down examples of
              messages the tool may sort and messages it must pass straight to a person.
            </p>
            <p>
              For visit notes, the New York State Education Department’s Office of the Professions publishes
              practice guidelines from the New York State Board for Veterinary Medicine. Guideline 5.15 says
              veterinary practices must ensure the confidentiality of patient records, and that records or
              information from them must be released only to or as authorized by the client, or to individuals
              as permitted by federal and state laws. These guidelines do not carry the force of law or
              regulation.
            </p>
            <p>
              In a November 2025 AVMA News report, Dr. Petra Harms urged caution with software that records
              and transcribes conversations in the examination room. She said clinics need to be sure that
              such data is not used for other purposes, such as selling it to a drug company or monitoring a
              veterinarian’s performance. If you plan to record exam-room
              conversations, ask the vendor what it stores, who can access it and whether it shares or sells
              the data.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-[64rem] flex-col gap-12">
          <SectionIntro
            eyebrow="Possible Workflows"
            title="Where a Westchester Veterinary Clinic Might Start"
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
            Read about{' '}
            <Link href="/blog/ai-appointment-scheduling" className="font-medium text-white underline underline-offset-4">
              AI appointment scheduling
            </Link>
            , or see{' '}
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
            title="One Task, Then a Tested Handoff"
            blurb="We agree on the scope in writing before work starts."
          />
          <ProcessSteps items={phases} />
        </div>
      </section>

      <FaqSection
        blurb="Questions about AI, veterinary practice and patient records in New York. General information, not legal advice."
        items={faqs}
      />

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-[44rem] text-sm leading-relaxed text-zinc-400">
          <h2 className="mb-4 text-lg font-medium text-white">Sources</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4">Sources read December 30, 2026.</p>
        </div>
      </section>

      <LocationCta
        eyebrow="Westchester veterinary clinics"
        title="Which task would you hand off first?"
        blurb="Book a free 30-minute call. Bring the name of one task and a list of the software your clinic uses. Leave out client and patient details."
      />

      <InternalLinks links={explore} />
    </>
  )
}

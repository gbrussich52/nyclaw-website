import type { Metadata } from 'next'
import { ArticleJsonLd, FAQJsonLd } from '../../components/JsonLd'
import ArticleShell from '../../components/ArticleShell'
import { AuthorBio, Callout, CtaPanel, FaqSection } from '../_components/post'

const TITLE = 'New-Matter Checklist for Law Firms: Use Clio Task Lists Before Building Automation'
const DESCRIPTION =
  'Opening a new matter is a repeatable handoff. See what Clio Manage task lists already do, where a gap may remain, and where a person must approve before automating.'
const SHORT = 'New-Matter Checklist for Law Firms'
const URL = 'https://nyclaw.io/blog/law-firm-new-matter-checklist'

export const metadata: Metadata = {
  title: SHORT,
  description: DESCRIPTION,
  keywords:
    'law firm new matter checklist, Clio task lists, law firm matter opening workflow, law firm operations automation',
  openGraph: {
    title: SHORT,
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    siteName: 'NYClaw.io',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: SHORT,
    description: DESCRIPTION,
    images: ['https://nyclaw.io/opengraph-image'],
  },
  alternates: { canonical: URL },
}

const faqItems = [
  {
    question: 'Do Clio task lists apply themselves to new matters?',
    answer:
      'Clio\'s Task Lists Best Practices Guide says task lists can be set to apply automatically when new matters are created or when they move from one matter stage to another. Clio also states task lists are included in all Clio Manage plans. Confirm your own plan and settings with Clio; this article does not review your account.',
  },
  {
    question: 'Who decides which tasks belong on a matter type?',
    answer:
      'The firm does, and an attorney should approve it. A checklist built from a vendor example or a draft from an AI tool is a starting point, not a legal judgment about what a matter requires.',
  },
  {
    question: 'When would custom automation still be worth assessing?',
    answer:
      'When the manual step that remains sits outside the software, for example information that arrives by email or phone and must be matched to a matter. If task lists and stages already cover the handoff, the right outcome may be to build nothing.',
  },
  {
    question: 'Does this give legal or compliance advice?',
    answer:
      'No. This describes an operations workflow with fictional examples. Deadlines, conflicts, engagement terms and confidentiality are decisions for the firm\'s attorneys.',
  },
]

export default function BlogPost() {
  return (
    <>
      <ArticleJsonLd
        title={TITLE}
        description={DESCRIPTION}
        url={URL}
        datePublished="2026-11-30"
        dateModified="2026-11-30"
      />
      <FAQJsonLd items={faqItems} />

      <ArticleShell
        backHref="/blog"
        backLabel="Blog"
        tags={['Legal Operations']}
        meta="November 30, 2026"
        title={TITLE}
        deck="The buyer question: after a client signs, who makes sure every matter-opening step happens, and does that need anything beyond the software you already pay for?"
        related={[
          { href: '/blog/law-firm-missing-document-follow-up', title: 'Missing-Document Follow-Up for Law Firms' },
          { href: '/blog/ai-law-firm-client-intake', title: 'AI for Law Firm Client Intake' },
          { href: '/law-firm-workflows', title: 'Law-Firm Workflows' },
        ]}
      >
        <Callout>
          <strong>The short answer:</strong> Start with a written checklist per matter type and
          check whether your practice software already assigns it automatically. Assess custom
          automation only for a step that is still manual after that, and keep an attorney or staff
          member as the approver.
        </Callout>

        <p>
          This follows our pieces on{' '}
          <a href="/blog/ai-law-firm-client-intake">client intake</a> and{' '}
          <a href="/blog/law-firm-missing-document-follow-up">missing-document follow-up</a>. This
          one covers the step between them: the engagement is signed, and someone has to open the
          matter and set up the work.
        </p>

        <h2>The manual handoff today</h2>
        <p>
          In many small firms the steps live in one person&apos;s memory: create the matter, add
          the right folders, send the welcome message, calendar the first follow-ups, tell the
          responsible attorney. When that person is out, a step is skipped and nobody notices
          until later.
        </p>

        <h2>What Clio Manage already offers</h2>
        <p>
          Clio&apos;s{' '}
          <a href="https://www.clio.com/wp-content/uploads/2025/07/Task-Lists-Best-Practices-Guide.pdf">
            Task Lists Best Practices Guide
          </a>{' '}
          (read 2026-11-30) says task lists group related tasks and apply them to matters, that
          each task can have an assignee and either a fixed or relative due date, that tasks can
          depend on one another, and that task lists are included in all Clio Manage plans. Its
          Pro Tip says lists can be set to apply automatically when a matter is created or moves
          to a new stage. Clio&apos;s{' '}
          <a href="https://help.clio.com/hc/articles/35132279298843">
            Automated Workflows help article
          </a>{' '}
          also covers assigning task lists and applying matter templates; we could not open that
          page directly during this run (the vendor blocked our fetch) and relied on a search
          summary of it, so read it yourself before acting.
        </p>
        <p>
          If you use another system, run the same check there. We have not verified any other
          vendor, and we do not claim a specific plan or setting is available to you.
        </p>

        <h2>Where a gap may remain</h2>
        <ul>
          <li>Information that arrives outside the software (an email, a call) and must be matched to the right matter.</li>
          <li>Steps that depend on judgment, such as which checklist applies to an unusual engagement.</li>
          <li>Handoffs between two systems that do not share data in your setup.</li>
        </ul>

        <h2>A fictional expected output</h2>
        <div className="panel rounded-xl p-6">
          <p>
            <strong>Matter:</strong> Example Estate Planning, fictional client &quot;Jordan
            Example&quot;. Checklist type: estate planning, approved by the responsible attorney.
          </p>
          <ul>
            <li>Matter created and stage set: done (staff)</li>
            <li>Task list applied: done by software rule</li>
            <li>Welcome message: draft ready, awaiting staff approval</li>
            <li>Beneficiary list requested: due date set</li>
            <li>Flag: client mentioned a second property by email, which no checklist item covers. Sent to the attorney.</li>
          </ul>
        </div>
        <p>
          A fictional plan of this kind can be generated at{' '}
          <a href="https://legalaimcp.com/workflow-plan?utm_source=nyclaw&utm_medium=referral&utm_campaign=law_firm_workflows">
            LegalAIMCP
          </a>
          , which NYClaw operates. It uses no client files and is only a planning aid.
        </p>

        <h2>Exceptions and the human approval point</h2>
        <p>
          Conflicts, engagement terms, court or statutory deadlines and anything unusual about the
          client go to an attorney, not a rule. Nothing should be sent to a client until a staff
          member has approved it, unless the firm has deliberately decided otherwise for a specific
          low-risk message.
        </p>

        <h2>A useful no-build outcome</h2>
        <p>
          If a task list per matter type, applied automatically, covers the handoff, you have
          spent nothing on custom automation. An assessment that concludes this is a good result.
        </p>

        <CtaPanel
          title="Assess One Matter-Opening Handoff Before You Automate It"
          blurb="For law-firm owners and operations leads: define the checklist, check your existing tools, and decide where approval is needed. Start with a free fit call; any follow-on assessment fee and scope are agreed in writing."
          href="/law-firm-workflows#request-blueprint"
          label="Explore Law-Firm Workflows"
        />

        <AuthorBio>
          NYClaw.io designs AI workflow assessments for law firms and other service businesses in
          the New York metro area. This article uses fictional examples only and makes no claim of
          measured time savings, results or legal compliance.
        </AuthorBio>

        <h2>Frequently Asked Questions</h2>
        <FaqSection items={faqItems} />
      </ArticleShell>
    </>
  )
}

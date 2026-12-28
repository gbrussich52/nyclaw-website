import type { Metadata } from 'next'
import { ArticleJsonLd, FAQJsonLd } from '../../components/JsonLd'
import ArticleShell from '../../components/ArticleShell'
import { AuthorBio, Callout, CtaPanel, FaqSection } from '../_components/post'

const TITLE = 'Law Firm Conflict Checks: What to Settle Before Automating Intake'
const DESCRIPTION =
  'Before automating a law-firm conflict check: what New York rules require, what Clio already does, which names to collect and where an attorney must decide.'
const URL = 'https://nyclaw.io/blog/law-firm-conflict-check-automation'

export const metadata: Metadata = {
  title: 'Law Firm Conflict Check Automation',
  description: DESCRIPTION,
  keywords:
    'law firm conflict check automation, conflict check before consultation, New York Rule 1.10 conflict system, Clio conflict check',
  openGraph: {
    title: 'Law Firm Conflict Check Automation',
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    siteName: 'NYClaw.io',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Law Firm Conflict Check Automation',
    description: DESCRIPTION,
    images: ['https://nyclaw.io/opengraph-image'],
  },
  alternates: { canonical: URL },
}

const faqItems = [
  {
    question: 'Can software decide whether a conflict exists?',
    answer:
      'Treat a search as a way to surface names and records for review. Whether a match is a conflict, whether consent or screening is available, and whether to take the matter are decisions for an attorney.',
  },
  {
    question: 'Is running a search in our practice software enough?',
    answer:
      'It depends on what is in the records. A search cannot match a former name, a related company or an opposing party that nobody entered. The New York rule asks for a system, so decide what gets recorded, who runs the check, when it is repeated and who reviews the result.',
  },
  {
    question: 'What is a good outcome if automation is not worth it?',
    answer:
      'A required list of party names on the intake form, one person who owns the check, an attorney sign-off before the consultation is confirmed, and the search tool you already pay for. If that closes the gap, no custom build is needed.',
  },
  {
    question: 'Does this give legal or ethics advice?',
    answer:
      'No. This article describes an operations workflow. How the rules apply to your firm is a decision for its attorneys or ethics counsel.',
  },
]

export default function BlogPost() {
  return (
    <>
      <ArticleJsonLd
        title={TITLE}
        description={DESCRIPTION}
        url={URL}
        datePublished="2026-12-28"
        dateModified="2026-12-28"
      />
      <FAQJsonLd items={faqItems} />

      <ArticleShell
        path="/blog/law-firm-conflict-check-automation"
        backHref="/blog"
        backLabel="Blog"
        tags={['Legal Operations']}
        meta="December 28, 2026 · 5 min read"
        title={TITLE}
        deck="A faster search does not help if the right names were never collected, or if nobody owns the result."
        related={[
          { href: '/blog/ai-law-firm-client-intake', title: 'AI for Law Firm Client Intake' },
          { href: '/blog/law-firm-missing-document-follow-up', title: 'Missing-Document Follow-Up for Law Firms' },
          { href: '/law-firm-workflows', title: 'Law-Firm Workflows' },
        ]}
      >
        <Callout>
          <strong>The short answer:</strong> Settle four things first: which names intake must
          collect, which records get searched, who reviews possible matches, and what stays on hold
          until an attorney clears it. Then check what your practice software already does.
          Automate only the handoff that is still manual, never the decision.
        </Callout>

        <h2>What the New York rules ask for</h2>
        <p>
          New York Rule 1.10(e) says a law firm shall keep a written record of its engagements and
          implement and maintain a system that checks proposed engagements against current and
          previous ones. The check applies when the firm takes a new client or a new matter for an
          existing client, hires or associates with another lawyer, or an additional party is named
          or appears in a pending matter. Rule 1.10(f) makes substantial failure to keep those
          records or run that system a violation on its own (
          <a href="https://www.law.cornell.edu/regulations/new-york/22-NYCRR-1200.1.10">
            22 NYCRR 1200.1.10, Cornell LII
          </a>
          , checked 2026-12-28).
        </p>
        <p>
          People who only consult you matter too. Under Rule 1.18, information learned from a
          prospective client is protected even if no engagement follows, and it can bar a later
          adverse representation in the same or a substantially related matter when it could be
          significantly harmful to that person. The rule also sets out consent and screening
          exceptions (
          <a href="https://www.law.cornell.edu/regulations/new-york/22-NYCRR-1200.1.18">
            22 NYCRR 1200.1.18, Cornell LII
          </a>
          , checked 2026-12-28). Ask your attorneys whether consultations that went nowhere belong
          in the records you search. Firms outside New York should check their own rules.
        </p>
        <p>
          The records limit the check. New York State Bar Association Ethics Opinion 1085 notes
          that a system may need to supplement written information with the memory of the
          firm&apos;s lawyers (
          <a href="https://nysba.org/ethics-opinion-1085/">NYSBA Opinion 1085</a>, checked
          2026-12-28).
        </p>

        <h2>Check native features first</h2>
        <p>
          Clio&apos;s help center describes running a conflict check from global search, from
          Contacts or from a matter, with a choice of flexible or exact search across Clio Manage,
          Clio Grow or both, and a PDF report when the check is closed (
          <a href="https://help.clio.com/hc/en-us/articles/41182681954331-Run-Conflict-Checks-in-Clio-Manage-and-Clio-Grow">
            Clio: Run Conflict Checks
          </a>
          ). Its permissions article covers who can run a check and who can open the full report,
          which can include details from matters that person cannot otherwise see (
          <a href="https://help.clio.com/hc/en-us/articles/40062980685467-Overview-of-Custom-Role-Permissions">
            Clio: Custom Role Permissions
          </a>
          ). We read these as search-result excerpts on 2026-12-28 and did not confirm which plans
          include the feature, so verify both in your own account. If you use other software, ask
          the same questions there.
        </p>

        <h2>The workflow worth assessing</h2>
        <ol>
          <li>
            <strong>Collect names.</strong> Before any case details, intake asks for the person,
            former names, related businesses and the other side.
          </li>
          <li>
            <strong>Run the search.</strong> Staff, or an automated step, searches the agreed
            records and logs what was searched and when.
          </li>
          <li>
            <strong>List possible matches.</strong> Partial and uncertain matches are kept, not
            dropped. A missing name is flagged as missing.
          </li>
          <li>
            <strong>Attorney decision.</strong> A named attorney clears, declines or asks for more.
            Until then the consultation is not confirmed.
          </li>
          <li>
            <strong>Repeat.</strong> Run it again when the matter opens and when a new party
            appears.
          </li>
        </ol>

        <h2>A fictional expected output</h2>
        <div className="panel rounded-xl p-6">
          <p>
            <strong>Prospective matter:</strong> Fictional commercial lease dispute, fictional
            caller &quot;Jordan Example&quot;
          </p>
          <ul>
            <li>Names searched: Jordan Example, Example Bakery LLC, Sample Property Group</li>
            <li>Former names: not provided (ask before clearing)</li>
            <li>
              Possible match: &quot;Sample Properties&quot; appears in a closed matter, relationship
              unknown
            </li>
            <li>Status: on hold for attorney review, consultation not confirmed</li>
            <li>Attorney decision: blank until the attorney records it</li>
          </ul>
        </div>
        <p>
          To sketch a fictional plan for your own handoff, try the planner at{' '}
          <a href="https://legalaimcp.com/workflow-plan?utm_source=nyclaw&utm_medium=referral&utm_campaign=law_firm_workflows">
            LegalAIMCP
          </a>
          , which NYClaw operates. It is a planning aid, not a conflict check. Do not enter client
          information.
        </p>

        <h2>Exceptions and the human approval point</h2>
        <p>
          Send these to an attorney: a similar but not identical name, a company with owners or
          affiliates the caller does not know, a caller who will not name the other side, an urgent
          deadline, and anyone who has already sent confidential detail before the check ran. The
          approval point is the attorney&apos;s recorded decision. An empty search result is not
          approval.
        </p>

        <h2>A useful no-build outcome</h2>
        <p>
          Often the fix is the intake form and the ownership, not a new tool: require the party
          names, name one person to run the search and one attorney to sign off, and hold the
          calendar invite until then.
        </p>

        <CtaPanel
          title="Map Your Intake Handoff Before You Automate It"
          blurb="For law-firm owners and operations leads: see where names get lost and where an attorney has to decide. Start with a free fit call; any follow-on assessment fee and scope are agreed in writing."
          href="/law-firm-workflows#request-blueprint"
          label="Explore Law-Firm Workflows"
        />

        <AuthorBio>
          NYClaw.io designs AI workflow assessments for law firms and other service businesses in
          the New York metro area. This article uses fictional examples only and is not legal
          advice.
        </AuthorBio>

        <h2>Frequently Asked Questions</h2>
        <FaqSection items={faqItems} />
      </ArticleShell>
    </>
  )
}

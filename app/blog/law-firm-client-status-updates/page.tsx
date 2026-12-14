import type { Metadata } from 'next'
import { ArticleJsonLd, FAQJsonLd } from '../../components/JsonLd'
import ArticleShell from '../../components/ArticleShell'
import { AuthorBio, Callout, CtaPanel, FaqSection } from '../_components/post'

const TITLE = 'Client Status-Update Requests at a Law Firm: What to Check Before Automating'
const DESCRIPTION =
  'Clients keep asking "where is my matter?" Check what Clio for Clients already does, define who approves each update, and decide whether to build anything.'
const URL = 'https://nyclaw.io/blog/law-firm-client-status-updates'

export const metadata: Metadata = {
  title: 'Law Firm Client Status Updates: Check Before Automating',
  description: DESCRIPTION,
  keywords:
    'law firm client status updates, law firm client communication workflow, Clio for Clients, client portal law firm, law firm operations',
  openGraph: {
    title: 'Law Firm Client Status Updates: Check Before Automating',
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    siteName: 'NYClaw.io',
    images: ['https://nyclaw.io/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Law Firm Client Status Updates: Check Before Automating',
    description: DESCRIPTION,
    images: ['https://nyclaw.io/opengraph-image'],
  },
  alternates: { canonical: URL },
}

const faqItems = [
  {
    question: 'Does a client portal already answer "where is my matter?"',
    answer:
      'Partly. Clio\'s help center describes Clio for Clients as a per-matter portal where staff send messages and share documents, and the conversation stays on the matter. A portal only helps if someone posts the update. It does not decide what the update should say.',
  },
  {
    question: 'Should an AI tool send status updates to clients on its own?',
    answer:
      'We would not start there. A draft that states the wrong stage, or reaches a client at a sensitive moment, costs more than the review time it saves. Have a staff member or attorney approve each message, and consider automatic sending only for a narrow, firm-approved message type.',
  },
  {
    question: 'Does this satisfy a lawyer\'s duty to keep clients informed?',
    answer:
      'No. The ABA Model Rule 1.4 and each state\'s version set the duty, and how a firm meets it is an attorney decision. This article describes an administrative workflow only and is not legal advice.',
  },
  {
    question: 'What is a good outcome if automation is not worth it?',
    answer:
      'A short list of approved update templates per matter stage, an owner for each matter, and a weekly sweep of matters with no client message in the portal, all using the software you already pay for.',
  },
]

export default function BlogPost() {
  return (
    <>
      <ArticleJsonLd
        title={TITLE}
        description={DESCRIPTION}
        url={URL}
        datePublished="2026-12-14"
        dateModified="2026-12-14"
      />
      <FAQJsonLd items={faqItems} />

      <ArticleShell
        path="/blog/law-firm-client-status-updates"
        backHref="/blog"
        backLabel="Blog"
        tags={['Legal Operations']}
        meta="December 14, 2026 · 6 min read"
        title={TITLE}
        deck="Before building a status-update tool, find out what your client portal already does, who approves each message, and which matters should never get an automatic update."
        related={[
          { href: '/blog/law-firm-missing-document-follow-up', title: 'Missing-Document Follow-Up for Law Firms' },
          { href: '/blog/ai-law-firm-client-intake', title: 'AI for Law Firm Client Intake' },
          { href: '/law-firm-workflows', title: 'Law-Firm Workflows' },
        ]}
      >
        <Callout>
          <strong>The short answer:</strong> A status-update request is a handoff problem before it
          is an AI problem. Decide which matter stages trigger an update, who approves the wording,
          and where it is posted. Check your client portal first. Build only the step that is still
          manual, with a person approving what the client sees.
        </Callout>

        <p>
          This is the next handoff after our{' '}
          <a href="/blog/law-firm-missing-document-follow-up">missing-document follow-up</a> and{' '}
          <a href="/blog/ai-law-firm-client-intake">client intake</a> articles: the client is
          signed on, and now calls or emails to ask where things stand.
        </p>

        <h2>The manual handoff today</h2>
        <p>
          A client calls. The receptionist cannot answer, so a message goes to the paralegal, who
          opens the matter, checks the last note, asks the attorney, and calls back. Each request
          is small. Together they interrupt the people doing the work, and the reply depends on
          whoever happens to be free.
        </p>

        <h2>Check native features first</h2>
        <p>
          Clio&apos;s help center describes{' '}
          <a href="https://help.clio.com/hc/en-au/articles/9156698397467">
            Clio for Clients
          </a>{' '}
          as a portal held on each matter: staff send messages and share documents, the conversation
          stays on the matter, and the firm can see when a contact read a message or document.
          Per that page, the maximum portal upload is 100MB, and a client receives an email
          notification when a message is still unread after one minute (Clio help center, observed
          by search 2026-12-14; direct fetch of help.clio.com was blocked in this run). Clio also
          markets the portal on its{' '}
          <a href="https://www.clio.com/client-portal/">client portal page</a>.
        </p>
        <p>
          We could not verify from primary sources which Clio plans include the portal, so confirm
          that with Clio. If you use other software, run the same check there. A portal answers
          &quot;where do I look?&quot; It does not write the update or tell you which matters are
          overdue for one.
        </p>

        <h2>The duty is the firm&apos;s, not the tool&apos;s</h2>
        <p>
          ABA Model Rule 1.4 requires a lawyer to keep the client reasonably informed about the
          status of a matter and promptly comply with reasonable requests for information (
          <a href="https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_1_4_communications.html">
            ABA Model Rule 1.4
          </a>
          ; states adopt their own versions, so check yours). What counts as reasonable is an
          attorney judgment. Software can queue a draft. It cannot meet the duty for the firm.
        </p>

        <h2>The workflow worth assessing</h2>
        <ol>
          <li>
            <strong>Approved stages and templates.</strong> An attorney approves, per matter type,
            which stage changes warrant an update and what the message may say.
          </li>
          <li>
            <strong>Trigger.</strong> A stage change, or no client message on the matter for a
            period the firm sets, adds the matter to a review list.
          </li>
          <li>
            <strong>Draft.</strong> A plain-language draft uses only fields staff have already
            entered. Missing or ambiguous fields are flagged, not guessed.
          </li>
          <li>
            <strong>Staff approval.</strong> The matter owner edits or approves. Nothing reaches
            the client before that.
          </li>
          <li>
            <strong>Post and log.</strong> The approved message goes through the portal or the
            channel the firm already uses, and the matter record shows who approved it.
          </li>
        </ol>

        <h2>A fictional expected output</h2>
        <div className="panel rounded-xl p-6">
          <p>
            <strong>Matter:</strong> Example Lease Dispute, fictional client &quot;Casey
            Example&quot;
          </p>
          <ul>
            <li>Stage changed: &quot;Documents received&quot; to &quot;Under attorney review&quot;</li>
            <li>Last client message on matter: flagged as older than the firm&apos;s set interval</li>
            <li>Court date or deadline field: present, so route to attorney, no automatic draft</li>
            <li>
              Draft (awaiting approval): &quot;Hello Casey, your documents are with the attorney for
              review. We will contact you when that review is complete.&quot;
            </li>
            <li>Next step: owner approves or edits, posts, and the approval is logged</li>
          </ul>
        </div>
        <p>
          A fictional plan like this can be sketched at{' '}
          <a href="https://legalaimcp.com/workflow-plan?utm_source=nyclaw&utm_medium=referral&utm_campaign=law_firm_workflows">
            LegalAIMCP
          </a>
          , which NYClaw operates. It uses no client files and is a planning aid only.
        </p>

        <h2>Exceptions and the human approval point</h2>
        <p>
          Keep these with a person: any matter with a court date or filing deadline, bad news,
          settlement discussions, a client who is distressed or has asked for a call, and any
          message that would state a legal conclusion. A draft should never predict an outcome.
          The matter owner is the approval point, and the approval is recorded.
        </p>

        <h2>A useful no-build outcome</h2>
        <p>
          Often the answer is a configuration and a habit: approved templates per stage, an owner
          on every matter, and a weekly review of matters with no recent client message, in the
          software you already own. An assessment that reaches that conclusion saves the cost of a
          build.
        </p>

        <CtaPanel
          title="Assess One Client-Update Handoff Before You Automate It"
          blurb="For law-firm owners and operations leads: map the handoff, check your existing tools, and decide where staff approval is needed. Start with a free fit call; any follow-on assessment fee and scope are agreed in writing."
          href="/law-firm-workflows#request-blueprint"
          label="Request a Blueprint Review"
        />

        <AuthorBio>
          NYClaw.io designs AI workflow assessments for law firms and other service businesses in
          the New York metro area. This article uses fictional examples only, makes no claim of
          measured time savings, and is not legal advice.
        </AuthorBio>

        <h2>Frequently Asked Questions</h2>
        <FaqSection items={faqItems} />
      </ArticleShell>
    </>
  )
}

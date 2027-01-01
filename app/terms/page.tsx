import type { Metadata } from 'next'
import ArticleShell from '../components/ArticleShell'

export const metadata: Metadata = {
  title: 'Website and Service Terms',
  description:
    "The terms governing use of NYClaw.io's website and AI automation services for Westchester County and NYC businesses.",
  alternates: {
    canonical: 'https://nyclaw.io/terms',
  },
  openGraph: {"title":"Website and Service Terms","description":"The terms governing use of NYClaw.io's website and AI automation services for Westchester County and NYC businesses.","url":"https://nyclaw.io/terms","type":"website","siteName":"NYClaw.io","images":["https://nyclaw.io/opengraph-image"]},
  twitter: {"card":"summary_large_image","title":"Website and Service Terms","description":"The terms governing use of NYClaw.io's website and AI automation services for Westchester County and NYC businesses.","images":["https://nyclaw.io/opengraph-image"]},
}

export default function TermsPage() {
  return (
    <ArticleShell
      path="/terms"
      backHref="/"
      backLabel="Home"
      meta="Effective December 27, 2026"
      title="Terms of Service"
      deck="NYClaw.io is an AI automation and consulting agency serving Westchester County, NY and NYC.
      Using this site or engaging our services means you agree to the terms below."
    >
      <h2>Acceptance</h2>
      <p>
        By using this website or engaging NYClaw.io for services, you agree to these terms. If you
        don&apos;t agree, please don&apos;t use the site or our services.
      </p>

      {/* Claude Opus 5.6, 2026-12-27, why: the duty to check in one place, in plain words. */}
      <h2>Your duty to check</h2>
      <p>
        This site, its guides, and its tools give general information. It is not legal, financial, tax, or
        other professional advice. We work to keep it accurate, clear, and current. We do not promise
        that it is.
      </p>
      <p>
        AI tools make mistakes. Before you rely on anything here, or on the output of a tool we build,
        you agree to do your own due diligence: check it against the source, and have a qualified person
        review it. Meeting every law and professional rule that applies to your business is your
        responsibility, not ours.
      </p>
      <p>
        The site and its tools are provided &ldquo;as is,&rdquo; with no warranty of any kind, express or
        implied.
      </p>

      <h2>Services scoped by written proposal</h2>
      <p>
        Every engagement is scoped by a written proposal before any work begins. The proposal sets
        the deliverables, timeline, and price. We don&apos;t guarantee specific business outcomes or
        results from any automation, agent, or consulting engagement; a proposal describes what we
        will build and deliver, not a promised financial result.
      </p>

      <h2>Intellectual property</h2>
      <p>
        NYClaw.io retains ownership of its own methodology, templates, and pre-existing tools used
        to deliver a project. Deliverables built specifically for a client become that
        client&apos;s property, per the written proposal governing that engagement.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Use this site like a reasonable person. Don&apos;t scrape, bulk-download, or abuse our forms
        or infrastructure in a way that degrades the service for others, and don&apos;t
        misrepresent content from this site as something other than what it is.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, NYClaw.io and its operators are not liable for any
        indirect, incidental, or consequential loss or damage arising from use of this site or from
        an automation, agent, or consulting engagement. Use the site and our services at your own
        risk.
      </p>
      {/* Claude Opus 5.6, 2026-12-27, why: a ceiling, and the limit the law sets on it. */}
      <p>
        If we are found liable anyway, the most we will owe you is the amount you paid us in the twelve
        months before the claim, or $100, whichever is greater. If a written proposal you signed says
        something different, the proposal applies to that work. Nothing here limits liability that the
        law does not allow us to limit, such as gross negligence or willful misconduct.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of New York, without regard to conflict-of-law principles.</p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms as the business evolves. When we do, we&apos;ll revise the
        effective date above. Continued use of the site after a change means you accept the updated
        terms.
      </p>

      <h2>Local Work, Cited</h2>
      <p>
        Local Work, Cited is a free tool in ChatGPT and on this site. It compares a
        small, Westchester-focused collection of electricians, plumbers, and general
        contractors against the job and property type you choose. It shows public
        business sources, testimonials selected by the business and labeled as such,
        and dated county license checks. It does not contact a business, book work,
        sell a lead, or take payment.
      </p>
      <p>
        The app uses only the trade, area, property type, job category, and evidence
        preference you enter. Do not enter a street address, name, phone number, or
        payment information. A search does not create an account.
      </p>
      <p>
        A license record is a dated observation from the official county register, not
        a warranty that a license is current, that a business is insured, or that the
        work will be done well. Recheck the license and insurance yourself before you
        hire.
      </p>
      <p>
        Questions about this app: email{' '}
        <a href="mailto:giani@nyclaw.io">giani@nyclaw.io</a>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email{' '}
        <a href="mailto:hello@nyclaw.io">hello@nyclaw.io</a>.
      </p>
    </ArticleShell>
  )
}

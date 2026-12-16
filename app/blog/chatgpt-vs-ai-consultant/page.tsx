// classification: PUBLIC
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleJsonLd, FAQJsonLd } from '../../components/JsonLd'
import ArticleShell from '../../components/ArticleShell'
import { AuthorBio, Callout, FaqSection } from '../_components/post'
import { CALENDLY_URL } from '../../config'

const title = 'ChatGPT vs. an AI Consultant for Small Business'
const description = 'Compare DIY ChatGPT, an AI consulting roadmap and a workflow build. See when each fits, what NYClaw charges and how to test one recurring business task.'
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: 'https://nyclaw.io/blog/chatgpt-vs-ai-consultant' },
  openGraph: { title, description, url: 'https://nyclaw.io/blog/chatgpt-vs-ai-consultant', type: 'article', siteName: 'NYClaw.io', images: ['https://nyclaw.io/opengraph-image'] },
  twitter: { card: 'summary_large_image', title, description, images: ['https://nyclaw.io/opengraph-image'] },
}
// Grok Bot (Crack Bot), 2026-12-16, why: AI answers quote this page with no clicks (Search Console AI export
// 2026-12-14: 0 / 4). Direct answer first, the search question as the first FAQ, and a data-use section whose
// facts come only from OpenAI's own pages (help.openai.com data controls FAQ, openai.com/enterprise-privacy, read 2026-12-16).
const DATA_FAQ_URL = 'https://help.openai.com/en/articles/7730893-data-controls-faq'
const ENTERPRISE_PRIVACY_URL = 'https://openai.com/enterprise-privacy/'
const faqItems = [
  { question: 'Is ChatGPT enough for a small business, or do I need an AI consultant?', answer: 'ChatGPT is enough when one person can give it the facts, check the draft and do the next step. An AI consultant earns the fee when the job crosses several tools, needs set permissions or approvals, or stalls because nobody owns the handoff.' },
  { question: 'Does ChatGPT train on my business data?', answer: 'It depends on the plan. OpenAI says personal Free, Plus and Pro accounts share chats for training by default, and you can turn off "Improve the model for everyone" in Data controls. OpenAI says it does not train on ChatGPT Business, Enterprise or Edu workspace content by default.' },
  { question: 'Do I need a consultant to use ChatGPT for my business?', answer: 'Not necessarily. If your team can prepare and check the work with its current tools, start there. A consultant may help when the process, instructions or handoff needs a clearer plan or a scoped build.' },
  { question: 'Does repeated work always need automation?', answer: 'No. A clearer owner, better template or existing software feature may solve the problem. Check those before commissioning a build.' },
  { question: 'What should I bring to a first conversation?', answer: 'Bring one process, the tools involved, the repeated or delayed step and the person responsible for checking the result. Use a redacted example rather than sending customer records through an inquiry form.' },
]

export default function BlogPost() {
  return <>
    <ArticleJsonLd title={title} description={description} url="https://nyclaw.io/blog/chatgpt-vs-ai-consultant" datePublished="2026-08-07" dateModified="2026-12-16" />
    <FAQJsonLd items={faqItems} />
    <ArticleShell
      path="/blog/chatgpt-vs-ai-consultant" backHref="/blog" backLabel="All articles" title={title} tags={['Business decisions', 'Workflow']} meta="Updated December 16, 2026" deck="Buying another tool is easy. Deciding what needs to change takes a closer look."
      related={[{ href: '/work', title: 'See local examples' }, { href: '/services/ai-consulting', title: 'Advice and roadmaps' }]}>
      <Callout>Short answer: use ChatGPT on your own when one person can give it the facts, check the draft and do the next step. Bring in an AI consultant when the job crosses several tools, needs set permissions, or stalls because nobody owns the handoff. Our first 30-minute call is free, and the test below tells you which case you are in.</Callout>
      <p>Start with one job your team does again and again. Work out whether the problem is the draft, the instructions, the handoff or the process itself. That answer is more useful than choosing a tool first.</p>
      <h2>When your current tools may be enough</h2>
      <p>If someone prepares a draft, checks it and completes the next step reliably, you may need a better template or clearer instructions. Write down what a good result looks like and what the reviewer must check. Try that before adding more software.</p>
      <p>Check the features and permissions available in your actual accounts. A product name alone does not tell you how your team has configured it or what it is allowed to do.</p>
      <h2>Check what ChatGPT does with your business data</h2>
      <p>Before staff paste customer details into ChatGPT, find out which plan they are on. OpenAI&rsquo;s own pages say:</p>
      <ul>
        <li><strong>Free, Plus or Pro (personal accounts):</strong> chats can be used to train OpenAI&rsquo;s models by default. Each person can turn this off under Settings, Data controls, &ldquo;Improve the model for everyone&rdquo;. A thumbs up or down on a reply may still send that whole chat for training.</li>
        <li><strong>Temporary chats:</strong> not used to improve the models, and kept for up to 30 days for safety.</li>
        <li><strong>ChatGPT Business, Enterprise or Edu workspaces:</strong> OpenAI says it does not train on this content by default. On Business, workspace admins can view, export and delete members&rsquo; chats.</li>
      </ul>
      <p>Sources: OpenAI&rsquo;s <a href={DATA_FAQ_URL} target="_blank" rel="noopener noreferrer">data controls FAQ</a> and <a href={ENTERPRISE_PRIVACY_URL} target="_blank" rel="noopener noreferrer">enterprise privacy page</a>, read December 16, 2026. Plans and settings change, so check them in your own account before you rely on them.</p>
      <h2>When the handoff needs attention</h2>
      <p>Look at the last job that got stuck. Did someone enter the same details twice? Was there an approved record to work from? Did everyone assume someone else would take the next step?</p>
      <p>A clearer owner or a native feature may be enough. If the job still crosses disconnected tools, a scoped build may help. Before work starts, name the inputs, permissions, reviewer and behavior when something is missing.</p>
      <h2>Compare the next step and cost</h2>
      <ul>
        <li><strong>Use your existing ChatGPT account:</strong> best for a staff member who can supply the facts, check a draft and complete the next step. Check your account’s current plan and data settings; no new consultant fee is needed to test a template.</li>
        <li><strong>Get an AI consulting roadmap:</strong> useful when the process or build order is unclear. NYClaw’s optional written roadmap is $1,000–$2,500; the first 30-minute fit call is free.</li>
        <li><strong>Scope a workflow build:</strong> useful when an agreed job must cross tools with defined permissions, approvals and a failure path. Published ranges are $3,500–$8,000 for agent sprints and $5,000–$15,000 for automation builds. Actual work is quoted separately.</li>
      </ul>
      <p>Review <Link href="/services/ai-consulting">the roadmap deliverables and fee credit terms</Link> or <Link href="/services/ai-automation">the implementation scope</Link>. Ongoing care is optional and agreed separately. No option here promises savings.</p>
      <h2>Test one task before buying more help</h2>
      <p>Choose a redacted example and record how long the current task takes. Write down the required output and who reviews it, then test the same task with your current tools. Count corrections and missed steps as well as drafting time. If the handoff remains unclear, bring that example to a fit call.</p>
      <p><Link href="/ai-workflows">Try a fictional quote, invoice or order handoff</Link> to see what source checks and review holds look like before connecting real systems.</p>
      <h2>Two local examples</h2>
      <p>Read the <Link href="/work#valentine-family-electric">Valentine Family Electric example</Link> and the <Link href="/work#byram-mason">Byram Mason, Building &amp; Stone Supply example</Link>. Use the descriptions and general buyer questions to consider which kind of help resembles your situation.</p>
      <p>For an illustration of missing-information handling, <Link href="/services#workflow-examples">explore the fictional workflow examples</Link>. They are demonstrations of the decision points, not additional client results.</p>
      <h2>Bring one process to the conversation</h2>
      <ul><li>The job as it happens today.</li><li>The tools involved and where details get repeated.</li><li>The person who checks the result.</li><li>What should happen when information is incomplete.</li></ul>
      <p>Keep customer details out of the inquiry. We can agree any access and redacted examples separately. Scope, price and acceptance checks belong in writing before paid work starts.</p>
      <p><a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a free 30-minute call</a>, or <Link href="/#contact">tell us where work gets stuck</Link>.</p>
      <AuthorBio>NYClaw.io builds AI assistants and workflow automations for small businesses in Westchester County and NYC.</AuthorBio>
      <h2>Frequently asked questions</h2><FaqSection items={faqItems} />
    </ArticleShell>
  </>
}

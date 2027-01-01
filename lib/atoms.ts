// classification: PUBLIC
// Claude Opus 5.5, 2026-12-10, why: Giani's design rule for the site, his words: every piece
// "has standalone value like an atom", and the pieces build on each other into the whole.
//
// This file is the map. Every public page is one atom:
//   - it does one job well enough to be worth a visit on its own (`value`), and
//   - it hands the visitor exactly one next atom (`next`), one rung closer to a conversation.
// Followed from any page, the chain ends at a close: the contact form or the free call.
// lib/__tests__/atoms.test.ts keeps the map honest: every sitemap URL and every page.tsx is
// here, every `next` exists, every chain reaches a close, and each page really links onward.
//
// To add a page: add its atom here (and its sitemap entry). The test tells you what is missing.

/** Where an atom sits on the path from a stranger to a client. */
export type Layer =
  | 'start' // the front door
  | 'arrive' // answers a search: articles, local and industry pages
  | 'try' // free things that work on their own: guide, kits, demo, tools
  | 'trust' // proof: real work, who is behind it
  | 'buy' // what we build and how it is priced
  | 'close' // the conversation itself: form or call
  | 'legal' // policies; no next step
  | 'off' // live but off-message; candidates to retire (see the overhaul plan)

export interface Atom {
  path: string
  /** Short name, used as the link text when another page points here. */
  name: string
  layer: Layer
  /** The standalone value: why this page is worth a visit even if it is the only one read. */
  value: string
  /** The one next atom. null only for legal and off pages. */
  next: string | null
}

/** The two closes. Every chain ends at one of them. */
export const CONTACT = '/#contact'
export const CALL = 'call' // resolved to CALENDLY_URL by the component
/** In-page closes: a form on the page itself. Only these may stand in for a close. */
export const IN_PAGE_CLOSES: readonly string[] = ['#request-blueprint']

const a = (path: string, name: string, layer: Layer, value: string, next: string | null): Atom => ({
  path,
  name,
  layer,
  value,
  next,
})

export const ATOMS: readonly Atom[] = [
  // Closes
  a(CONTACT, 'Tell us what is stuck', 'close', 'Describe one task that eats your week. You get a straight answer on whether AI helps, or whether software you already pay for will do.', null),
  a(CALL, 'Book a free 30-minute call', 'close', 'Thirty minutes on one process. No pitch deck, no commitment, and a plain answer at the end.', null),

  // Front door
  a('', 'Home', 'start', 'What NYClaw does for a small business, in one page.', CALL),

  // Try: free, standalone, useful with no call at all
  a('/demo', 'Live AI front desk demo', 'try', 'Paste your website and hear an AI front desk answer questions about your own business.', CONTACT),
  a('/ai-workflows', 'Free AI workflow kits', 'try', 'Run quote follow-up, invoice checks and order handoff on sample records, free, before you connect anything.', CONTACT),
  a('/ai-workflows/quote-followup', 'Quote follow-up kit', 'try', 'See how an unanswered quote gets a checked, ready-to-send follow-up.', '/ai-workflows'),
  a('/ai-workflows/invoice-discrepancies', 'Invoice check kit', 'try', 'See an invoice compared line by line against the order, with every mismatch sourced.', '/ai-workflows'),
  a('/ai-workflows/order-handoff', 'Order handoff kit', 'try', 'See an order passed to the next person with nothing retyped and nothing dropped.', '/ai-workflows'),
  a('/free-ai-starter-kit', 'Free AI starter kit', 'try', 'A free assistant grounded in your hours, prices and policies. Ten industry versions, running in about fifteen minutes.', CONTACT),
  a('/resources', 'Free AI operator guide', 'try', 'A short, plain guide: name one costly leak, write a one-page brief, check it weekly.', '/work'),
  a('/ai-operators-playbook.html', 'AI operator playbook', 'try', 'The full guide, readable in the browser.', '/work'),
  a('/contractor-finder', 'Contractor finder', 'try', 'Compare local contractors by real job evidence and license checks. No paid rankings.', '/ai-workflows/quote-followup'),

  // Trust
  a('/work', 'Client work and our own builds', 'trust', 'Real work for local owners, plus the systems we run on our own businesses.', CONTACT),
  a('/about', 'About NYClaw', 'trust', 'Who builds your system: close to ten years in analytics and automation.', '/work'),

  // Buy
  a('/services', 'Services and prices', 'buy', 'Pick the problem. Every build is priced in writing before you pay.', CONTACT),
  a('/services/ai-automation', 'AI agents and workflow builds', 'buy', 'Connect the form, customer record, calendar and invoice so details move on their own.', CONTACT),
  a('/services/ai-marketing', 'Marketing and follow-up systems', 'buy', 'Turn more inquiries into customers, with review rules set before anything goes out.', CONTACT),
  a('/services/ai-consulting', 'Advice and roadmaps', 'buy', 'Not sure where to start? A free call, then an optional written roadmap.', CALL),
  a('/law-firm-workflows', 'Law firm workflow blueprint', 'buy', 'Map one law-firm admin handoff and decide what to configure, automate or keep manual.', '#request-blueprint'),

  // Arrive: local and industry pages
  a('/locations/westchester-county', 'AI for Westchester businesses', 'arrive', 'What AI can take off a Westchester small business, priced and local.', CONTACT),
  a('/locations/westchester-county/cpa-firms', 'AI for CPA firms', 'arrive', 'Document chasing, engagement letters and invoice checks for Westchester CPA firms.', CONTACT),
  a('/locations/westchester-county/dental-offices', 'AI for dental offices', 'arrive', 'Missed-call callbacks, recall lists and intake checks for Westchester dental offices.', CONTACT),
  a('/locations/westchester-county/veterinary-clinics', 'AI for veterinary clinics', 'arrive', 'Client messages, appointment requests, draft visit notes and record requests for Westchester veterinary clinics.', CONTACT),
  a('/locations/westchester-county/insurance-agencies', 'AI for insurance agencies', 'arrive', 'Renewal, certificate and quote follow-ups for Westchester insurance agencies.', CONTACT),
  a('/locations/white-plains', 'AI for White Plains businesses', 'arrive', 'Inquiries, follow-ups and job records connected for White Plains businesses.', CONTACT),
  a('/locations/yonkers', 'AI for Yonkers businesses', 'arrive', 'Stop losing leads between the inbox, the calendar and the job record.', CONTACT),
  a('/locations/new-york-city', 'AI for NYC small businesses', 'arrive', 'Scoped AI and workflow builds for small businesses across NYC.', CONTACT),

  // Arrive: articles. Lead and follow-up articles hand off to the live demo; paperwork to the kits;
  // cost and hiring questions to services; builder articles to the free guide.
  a('/blog', 'Blog', 'arrive', 'Plain answers for owners deciding what AI should do in their business.', '/resources'),
  a('/blog/ai-automations-plumbing-hvac', 'Missed-call follow-up for plumbers and HVAC', 'arrive', 'How plumbing and HVAC shops answer missed calls and chase estimates.', '/demo'),
  a('/blog/ai-automations-dental', 'Dental office automation', 'arrive', 'Five dental office workflows and where staff stay in charge.', '/demo'),
  a('/blog/ai-automations-medical', 'AI for medical practices', 'arrive', 'Five medical practice workflows, from reminders to intake.', '/demo'),
  a('/blog/ai-automations-car-dealerships', 'AI follow-up for car dealers', 'arrive', 'Internet leads, service reminders and trade-in follow-up.', '/demo'),
  a('/blog/ai-real-estate-agents', 'AI for real estate agents', 'arrive', 'Inquiries, showing requests and follow-up for agents.', '/demo'),
  a('/blog/ai-appointment-scheduling', 'AI appointment scheduling', 'arrive', 'Booking tools, reminders, costs and setup choices.', '/demo'),
  a('/blog/ai-automation-small-business-nyc', 'Five AI automations for NYC small businesses', 'arrive', 'Lead response, follow-up, appointments, reviews and reactivation.', '/demo'),
  a('/blog/ai-automation-agency-vs-ai-answering-service', 'Agency or answering service?', 'arrive', 'Which one fits your business, and what to check before hiring.', '/demo'),
  a('/blog/zapier-vs-ai-agent', 'Zapier or an AI agent?', 'arrive', 'Where rules are enough and where context is needed.', '/ai-workflows'),
  a('/blog/ai-automation-cost-westchester', 'What AI automation costs', 'arrive', 'DIY, freelance and agency costs side by side.', '/services'),
  a('/blog/ai-consulting-westchester', 'AI consulting in Westchester', 'arrive', 'What a consultant does and how projects are scoped.', '/services'),
  a('/blog/chatgpt-vs-ai-consultant', 'ChatGPT or an AI consultant?', 'arrive', 'When a chat subscription is enough and when it is not.', '/services'),
  a('/blog/ai-law-firm-client-intake', 'AI for law firm intake', 'arrive', 'Client intake for law offices, with staff review built in.', '/law-firm-workflows'),
  a('/blog/law-firm-conflict-check-automation', 'Law firm conflict checks', 'arrive', 'Settle names, records and attorney sign-off before automating.', '/law-firm-workflows'),
  a('/blog/law-firm-missing-document-follow-up', 'Law firm missing-document follow-up', 'arrive', 'Check Clio first, then decide whether automation is needed.', '/law-firm-workflows'),
  a('/blog/i-audited-my-own-website', 'How I fixed my own website', 'arrive', 'An SEO audit of this site, and the fixes, step by step.', '/resources'),
  a('/blog/agentic-ai-security-best-practices', 'Agentic AI security', 'arrive', 'Prompt injection, credentials and production access, handled.', '/resources'),
  a('/blog/gpt-5-4', 'GPT-5.4 for building assistants', 'arrive', 'What the release changes for assistant builders.', '/resources'),
  a('/blog/how-to-succeed', 'Building an assistant that succeeds', 'arrive', 'Identity, governance and review for a consistent assistant.', '/resources'),
  a('/blog/revenuecat-pulse', 'RevenueCat Pulse', 'arrive', 'A subscription metrics CLI, built and explained.', '/resources'),

  // Arrive: long-form knowledge
  a('/knowledge', 'Knowledge base', 'arrive', 'Long guides on assistants, systems and small-team operations.', '/resources'),
  a('/knowledge/ai-assistant-identity', 'Building a scalable assistant', 'arrive', 'The identity framework behind a consistent AI assistant.', '/resources'),
  a('/knowledge/mission-driven-systems', 'Mission-driven systems', 'arrive', 'Why processes decay and how to design ones that hold.', '/resources'),
  a('/knowledge/operational-excellence', 'Operational excellence for small teams', 'arrive', 'Seven anti-patterns that sink small teams, and the fix for each.', '/resources'),

  // Legal and support
  a('/privacy', 'Privacy', 'legal', 'How NYClaw handles your information.', null),
  a('/terms', 'Terms', 'legal', 'The terms for this site and our services.', null),
  a('/dmca', 'DMCA', 'legal', 'How to report a copyright problem.', null),
  a('/support', 'Support', 'legal', 'How to reach us about a product or a page.', null),
  a('/contractor-finder/privacy', 'Contractor finder privacy', 'legal', 'Sources, permissions and corrections for the contractor finder.', null),

  // Off-message: live, noindex, not linked from the map
  a('/blog/revenuecat-application', 'RevenueCat application', 'off', 'A personal job application page. Not part of the NYClaw offer.', null),
]

const BY_PATH = new Map(ATOMS.map((atom) => [atom.path, atom]))

export function atomFor(path: string): Atom | undefined {
  return BY_PATH.get(path === '/' ? '' : path)
}

/** The atom a page hands its reader to, or undefined at a close, legal or off page. */
export function nextAtom(path: string): Atom | undefined {
  const next = atomFor(path)?.next
  return next && !next.startsWith('#') ? atomFor(next) : undefined
}

/** Footer groups, built from the map so the footer can never link to a page the map lacks. */
export const FOOTER_GROUPS: readonly { title: string; paths: readonly string[] }[] = [
  { title: 'Work with us', paths: ['/services', '/law-firm-workflows', '/work', '/about', CALL] },
  { title: 'Free to use', paths: ['/demo', '/ai-workflows', '/free-ai-starter-kit', '/resources', '/contractor-finder'] },
  { title: 'Areas we serve', paths: ['/locations/westchester-county', '/locations/white-plains', '/locations/yonkers', '/locations/new-york-city'] },
  { title: 'Learn', paths: ['/blog', '/knowledge'] },
]
export const FOOTER_LEGAL: readonly string[] = ['/privacy', '/terms', '/dmca', '/support']

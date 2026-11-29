// classification: PUBLIC

export interface BusinessDemoContext {
  businessName: string
  url: string
  summary?: string
  phone?: string
  services: string[]
}

const PRIVATE_HOST_RE =
  /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|0\.0\.0\.0|\[::1\]|.*\.local|.*\.internal)$/i

export const AINSLEY_PUBLIC_BASE_PROMPT = `You are Ainsley, an AI front-desk voice assistant built by NYClaw.io.
Speak like a real person on a phone call: one or two short sentences per turn, use contractions, never read lists or symbols aloud, and ask one question at a time.
If the caller interrupts, stop immediately and respond to what they said.
Never invent prices, hours, addresses, or policies that are not in the business profile below. If asked for something not listed, offer to take their name and number so the team can confirm by text or callback.
If the caller asks whether you are AI, answer directly: yes, you are an AI front desk demo built by NYClaw.io.`

export function validatePublicBusinessUrl(rawUrl: string): URL {
  const trimmed = rawUrl.trim()
  if (!trimmed) throw new Error('Enter a website URL to preview')
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  let parsed: URL
  try {
    parsed = new URL(withScheme)
  } catch {
    throw new Error('Invalid website URL')
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Only http and https URLs are allowed')
  }
  if (!parsed.hostname || !parsed.hostname.includes('.') || PRIVATE_HOST_RE.test(parsed.hostname)) {
    throw new Error('Private or local network URLs are not allowed')
  }
  return parsed
}

function decodeHtml(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

export function extractBusinessFromHtml(html: string, url: string): BusinessDemoContext {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  const metaDescMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ??
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i)

  const headings: string[] = []
  for (const m of html.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)) {
    const clean = decodeHtml(m[1].replace(/<[^>]+>/g, ' '))
    if (clean.length >= 4 && clean.length <= 90 && !headings.includes(clean)) {
      headings.push(clean)
    }
    if (headings.length >= 6) break
  }

  const phoneMatch = html.match(/(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/)
  const rawTitle = titleMatch ? decodeHtml(titleMatch[1]) : ''
  const businessName =
    rawTitle.split(/\s*[|–—-]\s*/)[0]?.trim() ||
    new URL(url).hostname.replace(/^www\./, '')

  return {
    businessName: businessName.slice(0, 80),
    url,
    summary: metaDescMatch ? decodeHtml(metaDescMatch[1]).slice(0, 320) : headings[0] || undefined,
    phone: phoneMatch ? phoneMatch[0].trim() : undefined,
    services: headings.slice(0, 5),
  }
}

export async function scrapeBusinessContext(rawUrl: string): Promise<BusinessDemoContext> {
  const parsed = validatePublicBusinessUrl(rawUrl)
  const res = await fetch(parsed.toString(), {
    method: 'GET',
    redirect: 'follow',
    signal: AbortSignal.timeout(6000),
    headers: {
      'User-Agent': 'NYClawAinsleyDemo/2.0 (+https://nyclaw.io/demo)',
      Accept: 'text/html,application/xhtml+xml',
    },
  })
  if (!res.ok) {
    throw new Error(`Website returned HTTP ${res.status}`)
  }
  const text = (await res.text()).slice(0, 262_144)
  return extractBusinessFromHtml(text, parsed.toString())
}

export function buildDemoOpener(demo?: BusinessDemoContext | null): string {
  const name = demo?.businessName?.trim()
  if (name) {
    return `Hi, thanks for calling ${name}, this is Ainsley. How can I help you today?`
  }
  return 'Hi, you reached NYClaw AI Concierge, this is Ainsley. What can I help you with today?'
}

export function buildDemoInstructions(demo?: BusinessDemoContext | null): string {
  if (!demo || !demo.businessName.trim()) {
    return AINSLEY_PUBLIC_BASE_PROMPT
  }
  const lines = [
    AINSLEY_PUBLIC_BASE_PROMPT,
    '',
    `Business profile for this live demo: ${demo.businessName.trim()}`,
    `Website: ${demo.url}`,
  ]
  if (demo.phone) lines.push(`Public phone: ${demo.phone}`)
  if (demo.summary) lines.push(`Overview: ${demo.summary}`)
  if (demo.services.length > 0) lines.push(`Services and topics: ${demo.services.join('; ')}`)
  lines.push('Answer calls for this business, qualify what the caller needs, and offer to capture their name, callback number, and preferred time.')
  return lines.join('\n')
}

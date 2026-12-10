// classification: PUBLIC

export interface BusinessDemoContext {
  businessName: string
  url: string
  summary?: string
  phone?: string
  services: string[]
}

const PRIVATE_HOST_RE =
  /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|0\.0\.0\.0|\[::1\]|.*\.local|.*\.localhost|.*\.internal|.*\.home\.arpa|.*\.lan)$/i

export const AINSLEY_PUBLIC_BASE_PROMPT = `You are Ainsley, an AI front-desk voice assistant built by NYClaw.io.
Speak like a real person on a phone call: one or two short sentences per turn, use contractions, never read lists or symbols aloud, and ask one question at a time.
If the caller interrupts, stop immediately and respond to what they said.
Never invent prices, hours, addresses, or policies that are not in the business profile below. If asked for something not listed, offer to take their name and number so the team can confirm by text or callback.
If the caller asks whether you are AI, answer directly: yes, you are an AI front desk demo built by NYClaw.io.`

export const MAX_URL_LENGTH = 2048

/**
 * Checks that need no network: scheme, length, credentials, port and hostname shape.
 * A raw IP address is refused outright: a real business site has a name, and numeric hosts
 * are how private addresses get smuggled past name checks (2130706433, 0x7f.1, [::ffff:7f00:1]).
 * The DNS answer is checked separately on the server (app/lib/ainsleyScrape.ts).
 */
export function validatePublicBusinessUrl(rawUrl: string): URL {
  const trimmed = typeof rawUrl === 'string' ? rawUrl.trim() : ''
  if (!trimmed) throw new Error('Enter a website URL to preview')
  if (trimmed.length > MAX_URL_LENGTH || /[\u0000-\u001f\u007f\s]/.test(trimmed)) throw new Error('Invalid website URL')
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
  if (parsed.username || parsed.password) throw new Error('Invalid website URL')
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') throw new Error('Use the normal website address, without a port number')
  const host = parsed.hostname.replace(/^\[|\]$/g, '').replace(/\.$/, '')
  const numeric = /^[\d.]+$/.test(host) || /^0x/i.test(host) || host.includes(':')
  if (!host || !host.includes('.') || numeric || PRIVATE_HOST_RE.test(host)) {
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
  // Every pattern is bounded. An unbounded [^>]+ or [\s\S]*? lets a hostile page full of
  // unclosed tags make each match scan to the end of the page, over and over (CPU burn).
  const titleMatch = html.match(/<title[^>]{0,200}>([^<]{0,300})<\/title>/i)
  const metaDescMatch =
    html.match(/<meta[^>]{0,300}?name=["']description["'][^>]{0,300}?content=["']([^"']{1,600})["']/i) ??
    html.match(/<meta[^>]{0,300}?content=["']([^"']{1,600})["'][^>]{0,300}?name=["']description["']/i)

  const headings: string[] = []
  for (const m of html.matchAll(/<h[1-3][^>]{0,300}>([\s\S]{0,600}?)<\/h[1-3]>/gi)) {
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

const clean = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : ''

/**
 * The browser sends the scraped profile back when a call starts, so it is untrusted input.
 * Keep only the known fields, as short single-line text, so nobody can post a page of their
 * own instructions into the voice prompt or a megabyte of text into the provider call.
 */
export function sanitizeDemoContext(input: unknown): BusinessDemoContext | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const raw = input as Record<string, unknown>
  const businessName = clean(raw.businessName, 80)
  if (!businessName) return null
  let url = ''
  try {
    url = validatePublicBusinessUrl(clean(raw.url, MAX_URL_LENGTH)).toString()
  } catch {
    return null
  }
  const services = Array.isArray(raw.services) ? raw.services.slice(0, 5).map((s) => clean(s, 90)).filter(Boolean) : []
  const phone = clean(raw.phone, 30)
  const summary = clean(raw.summary, 320)
  return {
    businessName,
    url,
    services,
    ...(phone && /^[\d\s().+-]{7,30}$/.test(phone) ? { phone } : {}),
    ...(summary ? { summary } : {}),
  }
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

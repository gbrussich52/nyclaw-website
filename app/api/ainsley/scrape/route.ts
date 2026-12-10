// classification: PUBLIC
import { NextRequest, NextResponse } from 'next/server'
import { clientKey } from '../../../../lib/client-key'
import { createRateLimiter } from '../../../../lib/rate-limit'
import { ScrapeError, scrapeBusinessContext } from '../../../lib/ainsleyScrape'

export const runtime = 'nodejs'
export const maxDuration = 15

// Each preview makes the server fetch a stranger's website. Ten an hour per visitor is plenty
// for a real person trying a few sites, and stops the endpoint being used as a free scraper.
const limiter = createRateLimiter({ name: 'ainsley-scrape', max: 10, windowMs: 60 * 60 * 1000 })
const MAX_BODY = 4096
const noStore = { 'Cache-Control': 'no-store' }

export async function POST(req: NextRequest) {
  const rate = await limiter.limit(clientKey(req.headers))
  if (!rate.allowed) return NextResponse.json({ error: 'Too many previews. Try again in a little while.' }, { status: 429, headers: noStore })

  let url = ''
  try {
    const raw = await req.text()
    if (raw.length > MAX_BODY) return NextResponse.json({ error: 'Invalid request' }, { status: 413, headers: noStore })
    const body = JSON.parse(raw) as unknown
    const value = body && typeof body === 'object' && !Array.isArray(body) ? (body as { url?: unknown }).url : undefined
    url = typeof value === 'string' ? value : ''
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400, headers: noStore })
  }

  try {
    const context = await scrapeBusinessContext(url)
    return NextResponse.json(context, { headers: noStore })
  } catch (err) {
    // Only our own visitor-safe messages go back. Anything else (a library error, a stack
    // detail, an internal hostname) is logged and replaced with a plain message.
    if (err instanceof ScrapeError) return NextResponse.json({ error: err.message }, { status: 400, headers: noStore })
    console.error('[ainsley-scrape] unexpected error:', err instanceof Error ? err.message : err)
    return NextResponse.json({ error: 'Could not read that website' }, { status: 400, headers: noStore })
  }
}

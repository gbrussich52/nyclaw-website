// classification: PUBLIC
import { NextRequest, NextResponse } from 'next/server'
import { clientKey } from '../../../../lib/client-key'
import { createRateLimiter } from '../../../../lib/rate-limit'
import { buildDemoInstructions, buildDemoOpener, sanitizeDemoContext } from '../../../lib/ainsleyDemo'

export const runtime = 'nodejs'
export const maxDuration = 15

const XAI_CLIENT_SECRETS_URL = 'https://api.x.ai/v1/realtime/client_secrets'
const XAI_REALTIME_MODEL = process.env.XAI_REALTIME_MODEL || 'grok-voice-latest'
const AINSLEY_VOICE = process.env.AINSLEY_VOICE || 'eve'

// Each POST mints a voice token billed to NYClaw's xAI account, and nothing else stood in the
// way: anyone could script this endpoint and run up the bill. Ten calls per visitor per hour
// covers testing multiple prospect URLs with retries; the daily cap bounds the worst case across everyone.
const perVisitor = createRateLimiter({ name: 'ainsley-session-v2', max: 10, windowMs: 60 * 60 * 1000 })
const perDay = createRateLimiter({ name: 'ainsley-session-day', max: Number(process.env.AINSLEY_DAILY_CAP) || 150, windowMs: 24 * 60 * 60 * 1000 })
const MAX_BODY = 8192
const noStore = { 'Cache-Control': 'no-store' }

/** Browsers always send Origin on a POST. Refuse calls made from other sites' pages. */
function sameSite(req: NextRequest): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return true // non-browser clients; the rate limits still apply
  let host: string
  try {
    host = new URL(origin).host
  } catch {
    return false
  }
  const allowed = new Set(['nyclaw.io', 'www.nyclaw.io', req.nextUrl.host])
  if (process.env.VERCEL_URL) allowed.add(process.env.VERCEL_URL)
  return allowed.has(host)
}

export async function GET() {
  return NextResponse.json(
    {
      configured: Boolean(process.env.XAI_API_KEY),
      model: XAI_REALTIME_MODEL,
      voice: AINSLEY_VOICE,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.XAI_API_KEY?.trim()
    .replace(/^["']|["']$/g, '')
    .replace(/^Bearer\s+/i, '')
    .trim()
  if (!apiKey) {
    return NextResponse.json(
      {
        error: 'voice_not_configured',
        configured: false,
        message: 'The live voice line is not switched on yet. The website preview still works.',
      },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  if (!sameSite(req)) return NextResponse.json({ error: 'Start the demo from nyclaw.io' }, { status: 403, headers: noStore })
  // The shared limiter lets traffic through when Redis is down (resetAt 0), which is right for
  // leads. Here every pass costs money, so an unknown count is treated as a no.
  const visitor = await perVisitor.limit(clientKey(req.headers))
  if (!visitor.allowed || visitor.resetAt === 0) return NextResponse.json({ error: 'rate_limited', message: 'You have started a few calls already. Try again in an hour, or book a call with us.' }, { status: 429, headers: noStore })
  const day = await perDay.limit('all')
  if (!day.allowed || day.resetAt === 0) return NextResponse.json({ error: 'rate_limited', message: 'The live demo line is busy today. Try again tomorrow, or book a call with us.' }, { status: 429, headers: noStore })

  try {
    const raw = await req.text().catch(() => '')
    if (raw.length > MAX_BODY) return NextResponse.json({ error: 'Invalid request' }, { status: 413, headers: noStore })
    let body: unknown = {}
    try {
      body = raw ? JSON.parse(raw) : {}
    } catch {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400, headers: noStore })
    }
    const demo = sanitizeDemoContext(body && typeof body === 'object' ? (body as { demo?: unknown }).demo : null)
    const instructions = buildDemoInstructions(demo)
    const opener = buildDemoOpener(demo)

    const tokenRes = await fetch(XAI_CLIENT_SECRETS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ expires_after: { seconds: 300 } }),
      signal: AbortSignal.timeout(10_000),
    })

    if (!tokenRes.ok) {
      const rawErr = await tokenRes.text().catch(() => '')
      const safeDetail = rawErr
        .replace(/xai-[A-Za-z0-9_-]+/g, '[redacted]')
        .replace(/Bearer\s+\S+/gi, 'Bearer [redacted]')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 220)
      console.error('[ainsley-session] xAI rejected client_secrets:', tokenRes.status, safeDetail)
      return NextResponse.json(
        // The provider's own error text stays in the log; visitors get the status only.
        { error: `Voice provider returned HTTP ${tokenRes.status}` },
        { status: 502, headers: { 'Cache-Control': 'no-store' } }
      )
    }

    const tokenData = (await tokenRes.json()) as {
      value?: string
      client_secret?: { value?: string }
      expires_at?: number
    }
    const clientSecret = tokenData.value || tokenData.client_secret?.value
    if (!clientSecret) {
      return NextResponse.json(
        { error: 'Voice provider did not return an ephemeral token' },
        { status: 502, headers: { 'Cache-Control': 'no-store' } }
      )
    }

    return NextResponse.json(
      {
        clientSecret,
        expiresAt: tokenData.expires_at ?? null,
        model: XAI_REALTIME_MODEL,
        voice: AINSLEY_VOICE,
        opener,
        instructions,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err) {
    console.error('[ainsley-session] failed:', err instanceof Error ? err.message : err)
    return NextResponse.json(
      { error: 'Session initialization failed' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}

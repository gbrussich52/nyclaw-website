// classification: PUBLIC
import { NextRequest, NextResponse } from 'next/server'
import {
  buildDemoInstructions,
  buildDemoOpener,
  type BusinessDemoContext,
} from '../../../lib/ainsleyDemo'

export const runtime = 'nodejs'
export const maxDuration = 15

const XAI_CLIENT_SECRETS_URL = 'https://api.x.ai/v1/realtime/client_secrets'
const XAI_REALTIME_MODEL = process.env.XAI_REALTIME_MODEL || 'grok-voice-latest'
const AINSLEY_VOICE = process.env.AINSLEY_VOICE || 'eve'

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
        message: 'Live voice line is pending XAI_API_KEY activation in Vercel environment variables.',
      },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  try {
    const body = (await req.json().catch(() => ({}))) as { demo?: BusinessDemoContext | null }
    const demo = body.demo ?? null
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
        {
          error: `Voice provider returned HTTP ${tokenRes.status}`,
          detail: safeDetail || undefined,
        },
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
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Session initialization failed' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}

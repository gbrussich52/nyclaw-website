// classification: PUBLIC
import { NextRequest, NextResponse } from 'next/server'
import { scrapeBusinessContext } from '../../../lib/ainsleyDemo'

export const runtime = 'nodejs'
export const maxDuration = 15

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { url?: unknown }
    const url = typeof body.url === 'string' ? body.url : ''
    const context = await scrapeBusinessContext(url)
    return NextResponse.json(context, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not read that website'
    return NextResponse.json({ error: message }, { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }
}

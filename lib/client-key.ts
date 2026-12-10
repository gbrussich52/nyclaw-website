// classification: PUBLIC
import { isIP } from 'node:net'

/**
 * The visitor's IP for rate limiting, as Vercel reports it. Anything that is not a plain IP
 * (missing, oversized, a header someone stuffed with junk) shares one 'unknown' bucket, so
 * sending a fake header cannot buy a fresh allowance.
 */
export function clientKey(headers: Headers): string {
  const forwarded = headers.get('x-vercel-forwarded-for') || headers.get('x-forwarded-for') || ''
  const address = forwarded.split(',')[0].trim()
  return address.length <= 45 && isIP(address) ? address : 'unknown'
}

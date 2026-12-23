// classification: PUBLIC
// Claude Opus 5.5, 2026-12-10, why: the demo fetches any website a stranger types, so it is the
// site's easiest door for an attacker (server-side request forgery). Hardened after an
// attacker-minded review (Giani's rule, Dec 10: test like a hacker, fix every flaw found):
//   - the old fetch followed redirects blindly, so a public page could bounce it to a private
//     address; now every hop is re-checked and there are at most 3
//   - the hostname's DNS answers are checked, so a public-looking name that resolves to a
//     private or cloud metadata address is refused
//   - the page is read as a stream and cut at 256 KB, so a huge or endless page cannot
//     exhaust memory; only HTML is read
// Claude Opus 5.6, 2026-12-23, why: the connection now goes to the very address that was checked. Before: fetch()
// looked the name up again, so a DNS server that changed its answer could reach a private address.
import { lookup as dnsLookup } from 'node:dns/promises'
import { request as httpRequest } from 'node:http'
import { request as httpsRequest } from 'node:https'
import { isIP, type LookupFunction } from 'node:net'
import { Readable } from 'node:stream'
import { createBrotliDecompress, createGunzip, createInflate } from 'node:zlib'
import { extractBusinessFromHtml, validatePublicBusinessUrl, type BusinessDemoContext } from './ainsleyDemo'

export const MAX_REDIRECTS = 3
export const MAX_BYTES = 256 * 1024
export const TIMEOUT_MS = 6000

/** Errors safe to show a visitor. Anything else becomes a generic message. */
export class ScrapeError extends Error {}

const v4ToInt = (ip: string) => ip.split('.').reduce((n, part) => n * 256 + Number(part), 0)
const V4_BLOCKED: [string, number][] = [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
]
function isBlockedV4(ip: string): boolean {
  const value = v4ToInt(ip)
  return V4_BLOCKED.some(([net, bits]) => {
    const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0
    return ((value & mask) >>> 0) === ((v4ToInt(net) & mask) >>> 0)
  })
}

/** Private, loopback, link-local, metadata, multicast and documentation ranges, v4 and v6. */
export function isBlockedAddress(address: string): boolean {
  const ip = address.replace(/^\[|\]$/g, '').replace(/%.*$/, '').toLowerCase()
  const kind = isIP(ip)
  if (kind === 4) return isBlockedV4(ip)
  if (kind !== 6) return true
  if (ip === '::' || ip === '::1') return true
  const mapped = ip.match(/^(?:0{0,4}:){0,5}ffff:(\d+\.\d+\.\d+\.\d+)$/) ?? ip.match(/^64:ff9b::(\d+\.\d+\.\d+\.\d+)$/)
  if (mapped) return isBlockedV4(mapped[1])
  const hexMapped = ip.match(/^(?:0{0,4}:){0,5}ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/)
  if (hexMapped) {
    const hi = parseInt(hexMapped[1], 16), lo = parseInt(hexMapped[2], 16)
    return isBlockedV4(`${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`)
  }
  const first = parseInt(ip.split(':')[0] || '0', 16)
  if ((first & 0xfe00) === 0xfc00) return true // fc00::/7 unique local
  if ((first & 0xffc0) === 0xfe80) return true // fe80::/10 link local
  if ((first & 0xff00) === 0xff00) return true // multicast
  if (ip.startsWith('64:ff9b:') || ip.startsWith('2001:db8:') || ip.startsWith('100::')) return true
  return false
}

export interface ScrapeDeps {
  lookup?: (host: string) => Promise<{ address: string }[]>
  fetch?: PinnedFetch
}

type PinnedFetch = (url: string, init: { signal: AbortSignal; headers: Record<string, string> }, addresses: string[]) => Promise<Response>

const defaultLookup = async (host: string) => dnsLookup(host, { all: true, verbatim: true })

async function assertPublicHost(url: URL, lookup: NonNullable<ScrapeDeps['lookup']>): Promise<string[]> {
  let answers: { address: string }[]
  try {
    answers = await lookup(url.hostname.replace(/\.$/, ''))
  } catch {
    throw new ScrapeError('We could not find that website')
  }
  if (!answers.length || answers.some((a) => isBlockedAddress(a.address))) {
    throw new ScrapeError('Private or local network URLs are not allowed')
  }
  return answers.map((a) => a.address)
}

/** One GET that connects only to `addresses`. The name is never looked up again. Redirects are returned, not followed. */
export const pinnedFetch: PinnedFetch = (url, init, addresses) =>
  new Promise((resolve, reject) => {
    const target = new URL(url)
    const answers = addresses.map((address) => ({ address, family: isIP(address) }))
    const lookup: LookupFunction = (_host, options, callback) =>
      options.all ? callback(null, answers) : callback(null, answers[0].address, answers[0].family)
    const send = target.protocol === 'https:' ? httpsRequest : httpRequest
    const req = send(target, { method: 'GET', signal: init.signal, headers: { ...init.headers, 'Accept-Encoding': 'gzip, br' }, lookup, agent: false }, (res) => {
      const headers = new Headers()
      for (const [name, value] of Object.entries(res.headers)) if (value !== undefined) headers.set(name, String(value))
      const status = res.statusCode ?? 502
      if (status >= 300 && status < 400) {
        res.destroy()
        return resolve(new Response(null, { status, headers }))
      }
      const encoding = String(res.headers['content-encoding'] ?? '').toLowerCase()
      const unzip = encoding === 'gzip' ? createGunzip() : encoding === 'br' ? createBrotliDecompress() : encoding === 'deflate' ? createInflate() : null
      if (unzip) res.on('error', (err) => unzip.destroy(err))
      const body = unzip ? res.pipe(unzip) : res
      body.on('close', () => res.destroy())
      try {
        resolve(new Response(Readable.toWeb(body) as ReadableStream<Uint8Array>, { status, headers }))
      } catch (err) {
        res.destroy()
        reject(err)
      }
    })
    req.on('error', reject)
    req.end()
  })

async function readCapped(res: Response, maxBytes: number): Promise<string> {
  if (!res.body) return ''
  const reader = res.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: false })
  let text = ''
  let received = 0
  while (received < maxBytes) {
    const { done, value } = await reader.read()
    if (done) break
    const room = maxBytes - received
    const chunk = value.byteLength > room ? value.subarray(0, room) : value
    received += chunk.byteLength
    text += decoder.decode(chunk, { stream: true })
  }
  await reader.cancel().catch(() => undefined)
  return text.slice(0, maxBytes)
}

export async function scrapeBusinessContext(rawUrl: string, deps: ScrapeDeps = {}): Promise<BusinessDemoContext> {
  const lookup = deps.lookup ?? defaultLookup
  const doFetch = deps.fetch ?? pinnedFetch
  let url: URL
  try {
    url = validatePublicBusinessUrl(rawUrl)
  } catch (err) {
    throw new ScrapeError(err instanceof Error ? err.message : 'Invalid website URL')
  }
  const deadline = AbortSignal.timeout(TIMEOUT_MS)

  for (let hop = 0; ; hop++) {
    const addresses = await assertPublicHost(url, lookup)
    let res: Response
    try {
      res = await doFetch(url.toString(), {
        signal: deadline,
        headers: {
          'User-Agent': 'NYClawAinsleyDemo/2.0 (+https://nyclaw.io/demo)',
          Accept: 'text/html,application/xhtml+xml',
        },
      }, addresses)
    } catch {
      throw new ScrapeError('That website did not answer in time')
    }
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location')
      if (!location) throw new ScrapeError(`Website returned HTTP ${res.status}`)
      if (hop >= MAX_REDIRECTS) throw new ScrapeError('That website redirects too many times')
      let next: URL
      try {
        next = new URL(location, url)
      } catch {
        throw new ScrapeError('That website redirects somewhere invalid')
      }
      try {
        url = validatePublicBusinessUrl(next.toString())
      } catch (err) {
        throw new ScrapeError(err instanceof Error ? err.message : 'That website redirects somewhere we will not follow')
      }
      continue
    }
    if (!res.ok) throw new ScrapeError(`Website returned HTTP ${res.status}`)
    const type = (res.headers.get('content-type') || '').toLowerCase()
    if (type && !type.includes('text/html') && !type.includes('application/xhtml')) {
      throw new ScrapeError('That address is not a web page')
    }
    const html = await readCapped(res, MAX_BYTES)
    return extractBusinessFromHtml(html, url.toString())
  }
}

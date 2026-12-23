// Claude Opus 5.6, 2026-12-23, why: the scraper must connect to the address that was checked, never to a second DNS answer.
import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { gzipSync } from 'node:zlib'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { pinnedFetch } from '../../app/lib/ainsleyScrape'

let server: Server
let port = 0
const init = () => ({ signal: AbortSignal.timeout(3000), headers: { Accept: 'text/html' } })

beforeAll(async () => {
  server = createServer((req, res) => {
    if (req.url === '/move') return void res.writeHead(302, { location: 'http://other.invalid/' }).end()
    if (req.url === '/zip') return void res.writeHead(200, { 'content-type': 'text/html', 'content-encoding': 'gzip' }).end(gzipSync('<p>zipped</p>'))
    res.writeHead(200, { 'content-type': 'text/html' }).end(`<p>${req.headers.host}</p>`)
  })
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
  port = (server.address() as AddressInfo).port
})
afterAll(() => new Promise((done) => server.close(done)))

describe('pinnedFetch', () => {
  // `.invalid` never resolves, so an answer proves the given address was used and DNS was not asked.
  it('connects to the checked address and keeps the site name', async () => {
    const res = await pinnedFetch(`http://shop.invalid:${port}/`, init(), ['127.0.0.1'])
    expect(await res.text()).toBe(`<p>shop.invalid:${port}</p>`)
  })
  it('reads a compressed page', async () => {
    expect(await (await pinnedFetch(`http://shop.invalid:${port}/zip`, init(), ['127.0.0.1'])).text()).toBe('<p>zipped</p>')
  })
  it('returns a redirect without following it', async () => {
    const res = await pinnedFetch(`http://shop.invalid:${port}/move`, init(), ['127.0.0.1'])
    expect([res.status, res.headers.get('location')]).toEqual([302, 'http://other.invalid/'])
  })
})

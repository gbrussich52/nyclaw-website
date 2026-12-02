// PUBLIC. Claude Sonnet 5.5, 2026-11-30: the browser gates must pass on a page that never goes
// network idle, and must still fail when the page never renders.
import { describe, expect, it } from 'vitest'
import { settle, gotoSettled } from '../lib/uat-settle.mjs'

const fakePage = ({ rendered = true, idle = 'never' } = {}) => {
  const calls = []
  return {
    calls,
    goto: async (url, opts) => { calls.push(['goto', url, opts.waitUntil]); return { status: () => 200 } },
    waitForSelector: async (sel, opts) => {
      calls.push(['selector', sel, opts.timeout])
      if (!rendered) throw new Error('Waiting for selector `h1` failed: Waiting failed: 30000ms exceeded')
    },
    waitForNetworkIdle: async (opts) => {
      calls.push(['idle', opts.timeout])
      if (idle === 'never') throw new Error('Timed out after waiting 3000ms')
      if (idle === 'broken') throw new Error('Protocol error: Target closed')
    },
  }
}

describe('uat settle', () => {
  it('passes when the heading rendered but the network never goes idle', async () => {
    const page = fakePage({ idle: 'never' })
    const res = await gotoSettled(page, 'http://x/')
    expect(res.status()).toBe(200)
    expect(page.calls[0]).toEqual(['goto', 'http://x/', 'load'])
    expect(page.calls[1][0]).toBe('selector')
  })
  it('fails when the page never renders a heading (page down or blank)', async () => {
    await expect(settle(fakePage({ rendered: false }))).rejects.toThrow(/selector/)
  })
  it('does not swallow a real browser error from the idle wait', async () => {
    await expect(settle(fakePage({ idle: 'broken' }))).rejects.toThrow(/Target closed/)
  })
  it('bounds the idle wait well under the 30s page timeout', async () => {
    const page = fakePage({ idle: 'ok' })
    await settle(page)
    expect(page.calls.find((c) => c[0] === 'idle')[1]).toBeLessThanOrEqual(5000)
  })
})

// PUBLIC.
// Claude Sonnet 5.5, 2026-11-30: browser gates waited for the network to go idle (30s cap). The home
// page keeps Next.js link prefetches and the favicon in flight on a slow runner, so idle never came
// and release checks failed on a healthy build (main runs 2026-11-26 and 2026-11-29, PR 2026-11-30).
// Prove the page rendered instead: load event, then a visible heading. A down or blank page still fails.
export async function settle(page, { proof = 'h1', proofTimeout = 30000, idleTimeout = 3000 } = {}) {
  await page.waitForSelector(proof, { timeout: proofTimeout })
  // Short best-effort wait so scripts that type or click right away see a hydrated page.
  // A timeout here is expected when prefetches linger and is not a failure.
  try {
    await page.waitForNetworkIdle({ idleTime: 500, concurrency: 2, timeout: idleTimeout })
  } catch (error) {
    if (error?.name !== 'TimeoutError' && !/timed out|timeout/i.test(String(error?.message))) throw error
  }
}

export async function gotoSettled(page, url, options = {}) {
  const response = await page.goto(url, { waitUntil: 'load' })
  await settle(page, options)
  return response
}

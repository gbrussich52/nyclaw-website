# 2026-11-30: browser gates wait for a rendered heading, not network idle

Claude Sonnet 5.5, 2026-11-30.

## What changed
- New `scripts/lib/uat-settle.mjs`: `gotoSettled(page,url)` loads the page (`load` event), waits up to 30s for a visible `h1`, then waits at most 3s for network idle and ignores that timeout.
- `scripts/customer-path-uat.mjs`: `open()` uses `settle(page)` in place of `waitForNetworkIdle` (30s).
- `scripts/workflow-kits-uat.mjs`, `scripts/workflow-fit-uat.mjs`: `page.goto(..., {waitUntil:'networkidle2'})` became `gotoSettled(page, ...)`. The 404 page uses `h1, main` as proof.
- New test `scripts/__tests__/uat-settle.test.mjs`.
- Not changed: `scripts/workflow-blueprint-uat.mjs` (not run in CI, still uses `networkidle0`).

## Prior behavior
The gates required the network to go idle (at most 2 connections for 500 ms, 30s cap). The home page keeps Next.js link prefetches (`/knowledge/*`) and `/favicon.ico` in flight on the CI runner, so idle never came. Failures: main runs on 2026-11-26 and 2026-11-29 (customer-path, "network idle /", 3 pending), PR run 46436018210 on 2026-11-30 (kits, navigation to `/?workflow_kit=...`). Other runs of the same code passed, and nyclaw.io answers every probed page in under 0.3 s.

## Why
The check, not the site, was wrong. A page that rendered and loaded was reported as failed, which turned the NYClaw release receipt red and, through `scripts/sensors/nyclaw_release_ci.py`, `com.giani.revenue-sensor`. A missing page still fails: the `load` navigation throws on a refused connection, and a missing `h1` fails after 30s.

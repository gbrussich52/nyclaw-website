# NYClaw.io

Live lead-gen site for the AI Solution Builder offering. SEO is the growth lever, on a standing weekly cadence, not a one-time event.

## Gotchas

- `middleware.ts` runs on every request, so it stays fast. The one allowed network call is the Upstash rate limiter (`lib/rate-limit.ts`): async, 2s timeout, fail-open, so an outage adds latency but never blocks traffic. `lib/__tests__/middleware-fetch.test.ts` fails on any other unbounded fetch.
- Indexability (noindex, blocked robots, missing canonicals) is guarded by `lib/__tests__/indexability.test.ts`. A deliberate noindex goes in its allowlist and gets flagged to Giani.
- Mail credentials live in env vars only; never hardcode.
- Public site: no PII or internal metric names in logs or public output.
- A new page needs an entry in `lib/atoms.ts` and `app/sitemap.ts`. Every lead form uses `app/hooks/useLiveForm.ts`.
- Don't add features, files or refactors nobody asked for. Real bugs you find on the way: fix them, each in its own commit.
- Content work follows `docs/OFFERINGS-REFRESH-LOOP.md`; do not improvise content randomly.

<!-- BEGIN:nextjs-agent-rules -->

## Principles

Follow these. Do things our way, not the way you assume a site should work.
- Product: `docs/PRODUCT.md`
- Design: `DESIGN.md`
- Threat model, and what is out of scope: `docs/SECURITY.md`
- Reviewing a change: `REVIEW.md`

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- eval-gate v1 -->
## Eval gate (every change, every task)

Full rule: [`docs/EVAL-GATE.md`](docs/EVAL-GATE.md). Same text in every repo. In short:

- **Before changing anything**, name the check that fails today on the problem and record its baseline (run twice). No failing check, no change.
- **One root cause per round.** Rerun. Keep only if held-out cases improved too and nothing regressed. A fix round never edits its test, fixtures, baseline or grader; that is a separate eval-fix round.
- **2 rounds in a row with no measurable gain: stop editing.** Sort what's left (eval bug, harness bug, noise, real, out of scope) and report. Hard cap 6 rounds per task.
- **Docs, research and posts:** every claim sourced; a separate validator pass checks each one; ship at zero unsupported.
- **Report with real output:** baseline, final, rounds kept and reverted, why it stopped, what it cost.
- **This repo's check:** `npm run verify`, the same gates CI runs. The `verify` skill says how to use it. (Claude Opus 5.6, 2026-12-23. Prior: `npm test` and `npm run lint`; Next 16 removed `next lint`, so that half could not run.)

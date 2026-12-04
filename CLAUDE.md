# NYClaw.io

Live lead-gen site for the AI Solution Builder offering. SEO is the growth lever, on a standing weekly cadence, not a one-time event.

## Gotchas

- `middleware.ts` runs on every request, so it stays fast. The one allowed network call is the Upstash rate limiter (`lib/rate-limit.ts`): async, 2s timeout, fail-open, so an outage adds latency but never blocks traffic. `lib/__tests__/middleware-fetch.test.ts` fails on any other unbounded fetch.
- Indexability (noindex, blocked robots, missing canonicals) is guarded by `lib/__tests__/indexability.test.ts`. A deliberate noindex goes in its allowlist and gets flagged to Giani.
- Mail credentials live in env vars only; never hardcode.
- Public site: no PII or internal metric names in logs or public output.
- Content work follows `docs/OFFERINGS-REFRESH-LOOP.md`; do not improvise content randomly.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

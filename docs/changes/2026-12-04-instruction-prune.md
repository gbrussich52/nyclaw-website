---
classification: PRIVATE
---
# 2026-12-04 instruction prune (nyclaw-website, CLAUDE.md)

By Claude Sonnet 5.5. No whole files were deleted.

| What it said | Why it went | What replaces it |
|---|---|---|
| Stack list (Next 16, React 19, Tailwind 3, nodemailer, lucide) | Restated by `package.json` | `package.json` |
| `googleapis` removed, do not reintroduce | Enforced by a check | `lib/__tests__/deps.test.ts` |
| Key commands (dev, build, lint, test) and which tests exist | Restated by `package.json` scripts and `lib/__tests__/` | `package.json` |
| Layout list (app, content, docs, scripts, middleware) | Restated by `ls` | the tree |
| DESIGN.md "stale as of 2026-07-28" | Stale: DESIGN.md now says it documents the shipped Dusk system | `DESIGN.md` header |
| No pages that hurt indexability without flagging | Enforced by a check (kept as one line pointing at it) | `lib/__tests__/indexability.test.ts` |
| Middleware: no blocking network calls, only the 2s fail-open Upstash call | Enforced by a check (the why is kept) | `lib/__tests__/middleware-fetch.test.ts` |
| Current focus paragraph and weekly refresh command block | Status text, restated by the loop doc | `docs/OFFERINGS-REFRESH-LOOP.md` |
| Related memory pointer | Restated by the memory index | `.claude/memory/MEMORY.md` |

Kept on purpose: the Next.js agent-rules block (`next dev` rewrites it, so removing it only creates diff noise), and both safety lines (mail credentials, no PII).

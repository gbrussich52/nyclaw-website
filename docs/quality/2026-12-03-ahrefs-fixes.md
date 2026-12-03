---
classification: PRIVATE
---
# nyclaw.io Ahrefs fixes, 2026-12-03 (Claude Sonnet 5.5)

Branch `fix/ahrefs-2026-12-03`. Each item was re-checked on the live site first; all were still true.

| Ahrefs issue | What changed | Old behavior | Why |
|---|---|---|---|
| Orphan page `/support` | `app/layout.tsx`: "Support" link in the footer nav, same `Link` style | No page linked to `/support` (sitemap only) | Gives it an internal inlink on every page |
| Meta description too short `/support` | `app/support/page.tsx`: one `SUPPORT_DESCRIPTION` constant (141 chars) used for description, og and twitter | 72 characters: "How to get help with Local Work, Cited and the NYClaw contractor finder." | Adds only facts on the page (email, correction requests) |
| Open Graph incomplete `/demo` | `app/demo/page.tsx`: `openGraph.images` = the site's shared `/opengraph-image` | The page's `openGraph` block replaced the site default and carried no image | Reuses the existing 1200x630 image |
| Page links to redirect / External 3XX (playbook) | `public/ai-operators-playbook.html`: 3 `docs.x.ai/grok-bot/*` links now `docs.grok.com/grok-bot/*`; `x.ai/news/grok-automations` now `grok.com/news/grok-automations` | Four 301/308 hops | Final URLs return 200; page titles match the vendor's (Skills and routines, Approvals security and privacy, Create and manage Bots, Automations in Grok) |
| Article schema missing, playbook | Same file: `Article` JSON-LD. Headline from the cover; author Giani Brussich (cover byline); datePublished 2026-03-23 (first git commit of the file); dateModified 2026-11-16 (cover "Updated") | No JSON-LD | An Article with true data fits a guide |
| Article schema missing, `/dmca` | `app/components/JsonLd.tsx`: new `WebPageJsonLd`; `app/dmca/page.tsx` uses it, dateModified 2026-04-13 (the page's "Last updated") | Service/Org graph only | A policy is not an article, so no Article type was added. Whether Ahrefs accepts WebPage is unproven until the next crawl. If it still flags, keep as "kept, by design" |

Tests: `lib/__tests__/seo-schema.test.ts`, block "3 Dec Ahrefs fixes" (5 tests). Not run against old code.

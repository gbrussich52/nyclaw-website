# Review guide

<!-- Claude Opus 5.6, 2026-12-23: what a reviewer, human or AI, should look for in this repo. -->

Start with a count: "2 important, 1 nit". If nothing needs fixing, say that plainly and stop.

## Important: must be fixed, or answered with a reason

- A lead lost, blanked, sent twice, or confirmed before the server had it.
- A claim, number or client result with no source.
- A key, client detail or private plan in this public repo.
- A route that spends money or sends mail without a limit.
- A page with no way forward, or missing from `lib/atoms.ts` or `app/sitemap.ts`.
- An accidental noindex, a changed URL with no redirect, or a lost canonical.
- A test or fixture changed so that a change passes. That belongs in its own commit with a reason.
- A change that fixes nothing you can point to. Ask for the failing check.

## Evidence

Every finding gives a file and line, the steps that trigger it, and what the visitor sees. If you can't write the steps, don't post it.

## Limits

- Three nits at most. No style or naming requests. Design rules are in `DESIGN.md`.
- Review what the PR changed. Mark an older bug "pre-existing" and don't block on it.
- After three rounds, stop and question the approach.
- Skip `package-lock.json`, `docs/changes/`, `docs/plans/`, `docs/seo-reports/`.

An AI review never replaces the owner's yes, except where he has given a standing one in writing.

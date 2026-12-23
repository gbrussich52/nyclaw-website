---
name: verify
description: "Check a change to nyclaw.io by building it, running every gate in a real browser and trying to break it. Use before calling a change to the site done and before opening or merging a PR, including a new article. Not for changes to docs alone."
user-invocable: true
---

Prove the change does what it claims, then try to disprove it. The full rule is `docs/EVAL-GATE.md`.

1. **Show the problem first.** Name the check that fails today and paste its output. If nothing fails, say so and stop; you may be fixing nothing.
2. **Run everything:** `npm run verify`. It takes about three minutes and needs Chrome, no secrets and no network. After a build, `npm run verify:browser` runs the browser part alone.
3. **Attack what you touched.** For a form: a slow connection, a double press, Back, a dead network, script text in every field. For an API route: no origin, a huge body, a private address, the same call 100 times. For a page: a phone, no script, a link from outside with a tracking tag.
4. **Report** the commands, their last lines, and what you tried to break. Name what you could not run.

A new page also needs one entry in `lib/atoms.ts` and one in `app/sitemap.ts`, or the tests fail.

Never submit a real form on nyclaw.io, send a real email or start a real voice session to check a change. The gates mock them. If the same check fails once and passes once, find out why; don't just run it again.

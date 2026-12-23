# Threat model

<!-- Claude Opus 5.6, 2026-12-23: a short guide for building and reviewing. Status: DRAFT until Giani confirms. This repo is public: describe defenses, never an open hole. -->

Be strict on the first list. Don't add friction for the last one: a visitor who gives up on a form is a lost customer.

## What we protect, most important first

1. **Leads:** names, emails and what an owner told us about their business.
2. **Keys:** mail, storage, voice and admin. Environment variables only.
3. **The bill:** voice sessions and AI calls cost money each time.
4. **The name:** nobody should be able to send mail or publish through us.

## Who we defend against

| Attacker | What they try | What must hold |
|---|---|---|
| A script | Fake leads, or running up the voice bill | Rate limits, the hidden field and the 2-second check on forms; same-site only, per-visitor and daily caps on voice, closed when the counter is down |
| Someone feeding us a web address | Making our server fetch a private address | Every hop of the website preview is checked, and names that resolve to private addresses are refused |
| Text typed into a form | Script in our email or the admin page | `lib/sanitize.ts`, zod at every route, a size limit on the body |
| A stranger at `/admin` or `/api/admin` | Reading leads | Password check in constant time; no lead data in logs or public output |
| A reader of this public repo | Finding a key, a client or a plan | Nothing private is committed. Private drafts stay in the ignored folders. |

A form's bot check must never tell a real person their message arrived when it didn't.

## Always stop and ask the owner

A new vendor that sees leads, a new paid service, a change to who gets lead email, anything sent to a real person, or a deliberate noindex.

## Not worth defending here

- Copying of public pages.
- Someone passing the hidden-field check by hand.
- Inline scripts in the content policy. Next.js needs them; no visitor text is rendered as HTML.

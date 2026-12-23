# nyclaw.io

The website for NYClaw.io: practical AI help for small businesses in Westchester County and New York City.

```bash
npm install
npm run dev      # http://localhost:3000
npm run verify   # every check CI runs: copy, unit tests, build, links, types, and the browser gates
```

Copy `.env.example` to `.env.local` for mail, storage and voice. The site builds and `verify` passes without any of them. Node 24.

| Read | For |
|---|---|
| `CLAUDE.md` | rules for anyone, or any AI, changing the site |
| `DESIGN.md` | the design system that ships |
| `docs/PRODUCT.md`, `docs/SECURITY.md` | what we stand for, what we protect |
| `REVIEW.md` | what a review looks for |
| `lib/atoms.ts` | the map of every page and its next step |
| `LESSONS.md` | mistakes already made once |

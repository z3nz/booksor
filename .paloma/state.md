# booksor: Paloma state

**Project:** A free, fast Bible website (booksor.com) with 14 languages. Stack: Astro (static pages), Svelte (interactive pieces), TypeScript, SQLite built at build time, Cloudflare static hosting. See README.md and ROADMAP.md.

**Architecture & conventions:**
- `pnpm data` downloads eBible.org texts, builds `data/bible.sqlite`, and exports search, verse-of-the-day and cross-reference files to `public/`. Generated output is not committed.
- `data/translations.json` lists translations and their licenses.
- `src/i18n/` has one file per language. `src/lib/terms.ts` holds per-language search rules.
- Tests that need `public/search/` use `describe.skipIf(!existsSync(...))`, so they skip on clean checkouts. Data reads belong in `beforeAll`, not at describe scope.
- pnpm (pinned), Node 24. Don't commit `.env` files or secrets. Deployment is manual.

**Recent change:** `tests/spanish.test.ts` no longer crashes when search data is missing. Its file reads and `buildIndex` moved into `beforeAll`. The opening quote in the Spanish search `it.each` title was restored.

**Known issues:** The Spanish search suite is skipped until `pnpm data` has been run.

**Current focus:** Language and search quality, per ROADMAP.md.

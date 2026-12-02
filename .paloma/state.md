# booksor — Paloma state

**Project:** TypeScript book search indexing tool with multi-language support. Builds search indices from word data files and provides language-specific search capabilities.

**Architecture & conventions:**
- Tests use `describe.skipIf(!existsSync(...))` to skip suites when data files don't exist (clean checkouts)
- Search data lives in `public/search/words-{lang}.json` and is built on demand
- Language-specific tests (e.g., Spanish) load and index this data
- Test suite: 344 passed, 94 skipped when data missing; lint: 0 errors

**Recent fix (2026-12-02):** Fixed `tests/spanish.test.ts` crashing on clean checkouts. Moved `readFileSync` and `buildIndex` calls from describe block's top-level scope into a `beforeAll` hook. This prevents eager file access during test collection—now reads only happen if the suite actually runs, allowing `describe.skipIf` to work as intended.

**Status:** All tests passing, lint clean. Ready for new work.

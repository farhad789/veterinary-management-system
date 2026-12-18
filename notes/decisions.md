# Decisions log

Format: date | decision | why

- 2026-11-18 | Glass dashboard look (from the owner's video) is built once as React components and reused for a live section, mockup images and Instagram clips | One source keeps all three matching the site; separate pieces would drift.
- 2026-11-18 | Keep the site's teal accent, not the video's lime; draw the field backdrop in code; no autoplay video | Matches the site and CLAUDE.md rules (light pages, no autoplay).
- 2026-11-18 | All showcase numbers are sample data labelled "نمونه"; sources shown only for method and typical ranges (NASEM 2021; Goldsmith, UW-Madison Extension, 2026) | No invented data or citations; the video has no real data source.
- 2026-11-18 | Knowledge is built in this order: practical skill, then theory (books), then real market data | Owner's priority; prices must be dated, sourced and verified before use.
- 2026-12-18 | Exam-prep bank is a separate static page (`/prep/`) with progress saved only in the browser, Persian only, questions in a separate `bank.js` | Keeps the 53 KB quiz and app code untouched, needs no database or new library, and the owner can edit questions without touching code.

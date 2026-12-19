---
covers:
  - admin/outreach.html
  - admin/outreach.js
  - admin/outreach-core.mjs
  - admin/outreach.css
  - analytics.js
  - analytics.css
verified: 2026-12-19
code-hash: d04a9cf561e4
---
# Outreach and analytics

## Summary

For each job application Ali makes a link at `/admin/outreach.html`. The link
carries only fixed campaign labels and a random `r_…` code. Which company or
person it was for stays in that browser's storage, never in the repo. Google
Analytics runs only on the real site, and only after a visitor chooses "Allow
analytics" under *Privacy settings* in the footer. It records which sections
people look at and for how long, so Ali can see what interests readers.

## Decisions

- **OUT-1 · Application records live only in browser local storage; JSON and CSV
  exports are private; nothing about recipients goes into the public repo.** —
  `unknown` 2026-10-21
- **OUT-2 · Analytics load only after the visitor allows them; the prompt never
  opens by itself; Global Privacy Control is respected; unknown query parameters
  and paths are stripped.** — `unknown` 2026-10-25
- **OUT-3 · Only the allowlisted hostname sends analytics, to two measurement IDs
  through one tag loader; the admin pages send none and exclude that browser.** —
  `unknown`

## Watch out

- Browser storage doesn't sync: export JSON regularly and keep it private.
- The outreach code is not proof of who opened a link.

## History

- 2026-10-25 · The analytics prompt no longer opens by itself.
- 2026-10-21 · Analytics, outreach links and the local preview added.

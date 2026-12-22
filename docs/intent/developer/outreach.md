---
covers:
  - admin/outreach.html
  - admin/outreach.js
  - admin/outreach-core.mjs
  - admin/outreach.css
  - analytics.js
  - analytics.css
  - variant.mjs
  - variant-core.mjs
verified: 2026-12-22
code-hash: 83a5fc5e3d1a
---
# Outreach and analytics

## Summary

For each job application Ali makes a link at `/admin/outreach.html`. The link
carries only fixed campaign labels and a random `r_…` code. Which company or
person it was for stays in that browser's storage, never in the repo. Google
Analytics runs only on the real site, and only after a visitor chooses "Allow
analytics" under *Privacy settings* in the footer. It records which sections
people look at and for how long, so Ali can see what interests readers.

Japply, Ali's job hunter, makes a **personalised version** of the site for each
application: the CV's website link opens the site with that CV's title under
his name, its summary as the about text, its skills and projects first, and
that CV to download. The link carries a key after `#`, which no server sees;
the version is stored encrypted in the Worker, fetched by an id made from the
key, and decrypted in the visitor's browser. The Worker counts the opens.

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

- **OUT-4 · Personalised versions per application (PRJ-285, Japply #56): the
  link is the normal address with a key after `#t=` (32 hex characters), which
  never reaches a server. The page's head keeps the key for the visit and
  takes it out of the address bar before anything else reads it; `variant.mjs`
  fetches the version from the Worker by an id made from the key (a separate
  hash), decrypts it (AES-GCM, the id bound in) and shows it: the role, the
  about paragraphs, the order of skills, skill groups and projects, and the CV
  behind the download button, under the usual file name. Only the English page
  changes. A wrong, expired or missing version shows the normal site. Nothing
  tailored is in this repo, and nothing on the page says it was made for the
  reader.** Why: a recruiter who clicks the CV's link sees the side of Ali that
  matches the job, while the public repo would otherwise publish every company
  he applied to. — design: Japply's redesign section 14, `user:ali`
  2026-12-21; how `ai:claude-code/opus-5.5` 2026-12-22
- **OUT-5 · An open is counted on the server when a version is fetched (how
  many, the first and the last time; nothing about the visitor), with no
  consent banner; `#p=…` (Ali looking at it from Japply) is not counted.** —
  counting without consent `user:ali` 2026-12-22 (Ali knows the GDPR side);
  the preview `ai:claude-code/opus-5.5` 2026-12-22

## Watch out

- Browser storage doesn't sync: export JSON regularly and keep it private.
- The outreach code is not proof of who opened a link.
- An open is a fetch of the version: a mail scanner that runs pages can count
  as one, and a visitor who chose another language before sees the normal site
  and counts as none.
- Versions live 400 days in the Worker's KV store; the Worker must be redeployed
  by hand for a change to its code (cloudflare/alino/README.md).

## History

- 2026-12-22 · Personalised versions per application, with their opens (PRJ-285).
- 2026-10-25 · The analytics prompt no longer opens by itself.
- 2026-10-21 · Analytics, outreach links and the local preview added.

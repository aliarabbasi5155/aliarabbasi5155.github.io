---
covers:
  - _data/
  - _blog/
  - admin/config.yml
  - admin/index.html
verified: 2026-12-19
code-hash: e65223a315ae
---
# Content and CMS

## Summary

All text is data: CV sections in `_data/<lang>/*.yml` (the same files in `en`,
`it` and `fa`), blog posts in `_blog/<lang>/<slug>.md` (the same slug in every
language), menus and buttons in `_data/<lang>/ui.yml`, the languages and their
order in `_config.yml`. Ali edits it in Sveltia CMS at `/admin/`, signed in with a
GitHub fine-grained token for this repo only. Each save is a commit to `master`,
and the site rebuilds in a minute or two.

## Decisions

- **CMS-1 · Sveltia CMS with a fine-grained token (Contents: read and write, this
  repository only); no other login service.** — `unknown` 2026-10-04
- **CMS-2 · Lists are shared across languages (`i18n: duplicate`): adding,
  removing or reordering in English does the same in Italian and Persian; each
  item's text is per language.** — `unknown`
- **CMS-3 · A blog post's cover comes from its front matter (`image`,
  `image_thumb`, `image_alt`, `cover_side` for an upright picture); projects, jobs,
  degrees and publications can carry pictures with a caption per language.** —
  `unknown` 2026-11
- **CMS-4 · Alino's AI (provider, model, how often it teases) is a CMS setting
  ([alino.md](alino.md)).** — `unknown` 2026-11
- **CMS-5 · Locally, `./bin/dev` plus "Work with Local Repository" in Chrome or
  Edge edits the files without committing.** — `unknown`

## Watch out

- A CMS save publishes at once (it commits to `master`).
- The token never goes into the repo or these pages.

## History

- 2026-10-04 · Content moved into the CMS.

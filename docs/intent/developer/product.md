---
covers: []
verified: 2026-12-19
code-hash: e3b0c44298fc
---
# Product (Ali's personal site)

## Summary

Ali's personal site and CV at https://aliarabbasi5155.github.io: who he is, his
experience, projects, publications and a blog, in English (`/`), Italian (`/it/`)
and Persian (`/fa/`, right to left). The CV is a canvas of glass panes on a map;
blog posts have their own pages; Alino, an AI assistant, answers questions about
the CV. GitHub Pages builds it with Jekyll from `master`, so every commit to
`master` is published within minutes; changes can be tried first at `/lab/`.
Ali edits the text in a CMS at `/admin/` or by hand. A private "application
links" tool shows which application led to a visit.

## User story

> As a recruiter or reader, I want to see who Ali is and what he has built, in my
> language, on any device. — `unknown` (from the site and its history)

## Decisions

- **PRD-1 · One page, three languages (English, Italian, Persian), each at its own
  address.** — `unknown` 2026-10-04 and 2026-10-24 (from the git history)
- **PRD-2 · Published by GitHub Pages from `master`; no other hosting.** — `unknown`
- **PRD-3 · Content lives in data files, editable through the CMS.** — `unknown`
  2026-10-04; details in [content.md](content.md)
- **PRD-4 · The repo is public; tasks live in Linear (private), and nothing private
  goes into the repo or these pages.** — `user:ali` 2026-12-19 (set up intent here,
  with public docs and private tasks)

## Watch out

- Everything in this repo, these pages included, is public. Application records,
  their exports and tokens never go into it.

## History

- 2026-12-19 · Intent v5 set up ([Set up intent v5 for Personal Site](https://linear.app/ali-abbasi/issue/PRJ-190)).
- 2026-11 · The canvas, Alino, blog pages and the lab (19 commits up to 2026-11-14).
- 2026-11-04 · Local Image Studio added to the blog, updates and projects.
- 2026-10-24 · Italian version; 2026-10-04 Persian version and the CMS.

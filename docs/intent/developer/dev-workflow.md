---
covers:
  - AGENTS.md
  - _config.yml
  - bin/dev
  - Gemfile
  - tests/
  - lab/
verified: 2026-12-19
code-hash: db69f25b9e88
---
# Dev workflow

## Summary

Jekyll 3, as GitHub Pages runs it. Preview locally with `./bin/dev`
(http://127.0.0.1:4000, rebuilds on save); try changes on the real Pages at `/lab/` first.
Tests: `node --test tests/*.test.mjs`.
Tasks: the [Linear project Personal Site](https://linear.app/ali-abbasi/project/personal-site-ddeed932ecd5),
through `scripts/intent_tasks.py`. `master` is the live site: a merge publishes it.

## Decisions

- **DEV-1 · Intent v5: tasks in Linear (team PRJ, project Personal Site), docs in
  `docs/intent/`, Persian copies in `fa/`.** — `user:ali` 2026-12-19; set up
  `ai:claude-code/claude-opus-5-5`
- **DEV-2 · `docs`, `scripts`, `AGENTS.md` and `CLAUDE.md` are in `exclude:` of
  `_config.yml`, so Jekyll never turns them into pages of the site.** Why: intent
  pages have front matter, so Jekyll would otherwise publish them as pages. —
  `ai:claude-code/claude-opus-5-5` 2026-12-19
- **DEV-3 · Work goes through a branch and a PR; merging into `master` deploys.**
  The CMS is the exception: each CMS save is a commit to `master`. — `unknown`
- **DEV-4 · The lab: to try a change on the real GitHub Pages before it goes live,
  copy the file into `lab/` and change the copy (a stylesheet can `@import` the
  live one); put it live with `git mv -f lab/<file> <file>`. The lab is hidden from
  search and analytics; with nothing but its three pages, it is the live site.** —
  `unknown` 2026-11 (from the README)

## Watch out

- `python3 -m http.server` or VS Code Live Server show raw Jekyll front matter;
  use `./bin/dev`.
- After a change to `_config.yml`, check that the built site has the same files
  as before (GitHub's `jekyll-build-pages` image builds it locally).

## Open questions and proposals

- **R-DEV-1 · Give the local preview its own port block** from
  `~/Repos/LocalCaddy/ports.toml` instead of Jekyll's default 4000, which other
  tools also use. — `ai:claude-code/claude-opus-5-5` 2026-12-19 · open

## History

- 2026-12-19 · Intent v5 set up ([Set up intent v5 for Personal Site](https://linear.app/ali-abbasi/issue/PRJ-190)).

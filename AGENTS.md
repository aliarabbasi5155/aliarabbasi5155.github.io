# Personal Site (aliarabbasi5155.github.io)

General rules for every project are in the global `AGENTS.md`
(`~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `~/.copilot/copilot-instructions.md`,
from the `intent-system` repo).
This file adds this project's specifics.

- **What:** Ali's personal site and CV at https://aliarabbasi5155.github.io, in English, Italian and Persian: the CV as a canvas of glass panes, a blog with a page per post, and Alino, an AI assistant that answers from the CV (through a Cloudflare Worker); built by GitHub Pages (Jekyll) from `master`; content editable in the CMS at `/admin/`.
- **Mode:** `combined` (the global default).
- **Repos / layout:** one public repo, default branch `master` (it is the live site: a merge publishes it). `_layouts/cv.html` the page, `_data/<lang>/` and `_blog/<lang>/` the content, `admin/` the CMS and the application-links tool, `lab/` copies being tried at `/lab/` before going live, `cloudflare/alino/` Alino's Worker (deployed by hand in Cloudflare), `tests/` Node tests.
- **Docs** in `docs/intent/`: `developer/` holds the rules (follow its `README.md`), decisions and questions. English is the source of truth; every `fa/` folder is a generated copy: never read it as a source, never edit it. `docs`, `scripts`, `AGENTS.md` and `CLAUDE.md` are excluded from the Jekyll build (DEV-2).
- **Tasks** (intent v5, DEV-1): in the tracker, [Linear project Personal Site](https://linear.app/ali-abbasi/project/personal-site-ddeed932ecd5) (team `PRJ`), changed only through `python3 scripts/intent_tasks.py`. Branch names: `<type>/<number>-<slug>` from `master`; one PR each, squash-merged.
- **Checks before a commit:** `node --test tests/*.test.mjs`; after a `_config.yml` change, build with GitHub's `jekyll-build-pages` image and compare the files with the last build; docs: `python3 scripts/intent_check.py`, then `python3 scripts/intent_translate.py` (only changed pages; slow, so in the background).
- **Local addresses:** http://127.0.0.1:4000 (`./bin/dev`).
- **Careful:** the repo and these docs are public: no private hostnames, IPs, tokens or API keys (Alino's key lives only in Cloudflare), application records or exports. Analytics IDs and the allowlist in `_config.yml` are public by design.

---
covers:
  - ask.js
  - selection-ask.js
  - cloudflare/
  - _data/alino.yml
  - alino.json
  - cv.txt
verified: 2026-12-22
code-hash: 231a441e3b2a
---
# Alino (the assistant on the site)

## Summary

Alino is Ali's assistant on the site: the coral orb that follows the visitor
(or the `/` key). A visitor asks one question and gets one short, warm answer
from Ali's CV, often with a joke first. Numbered references fly to the lines
they come from. Off-topic questions get one of ten friendly refusals. An AI model
(DeepSeek or OpenAI, chosen in the CMS) writes the answers through a small
Cloudflare Worker that keeps the API key secret. If the Worker can't be reached,
the page answers on its own from the best-matching CV lines. Selected text on
the site gets an "Ask Alino about this" chip.

## Decisions

- **ASK-1 · Every question stands alone: only the question, its language and
  whether it's the first are sent; nothing is kept.** — `unknown` 2026-11
- **ASK-2 · The key lives only in Cloudflare's encrypted secrets, never in the
  repo, the page or a chat; the Worker adds the CV (`cv.txt` per language) to
  each question.** — `unknown` 2026-11; setup in
  [cloudflare/alino/README.md](../../../cloudflare/alino/README.md)
- **ASK-3 · Which AI, the model and how often Alino teases are set in the CMS
  (Settings → Alino's AI, `_data/alino.yml`, published as `/alino.json`; the
  Worker rereads it every few minutes).** — `unknown` 2026-11
- **ASK-4 · Alino's words on the page (hello, suggested questions, bubbles,
  refusals) are site text under Site text → Alino in each language.** — `unknown`

- **ASK-5 · The same Worker keeps the personalised versions of the site
  (OUT-4): `GET /v/<id>` for the page (the site's origins only; `?p=1` not
  counted), `PUT` and `DELETE /v/<id>` and `POST /v-opens` for Japply with the
  upload key (the secret `UPLOAD_KEY`, compared in constant time, 24+
  characters). The ciphertext and the open counts live in the KV store bound as
  `VARIANTS`, 400 days; without it those addresses answer 503 and Alino is
  unchanged.** Why: the site already runs this Worker, and the versions can't be
  in the public repo. — design: Japply's redesign section 14 `user:ali`
  2026-12-21; how `ai:claude-code/opus-5.5` 2026-12-22; setup in
  [cloudflare/alino/README.md](../../../cloudflare/alino/README.md)

## Watch out

- Visitors' questions go to the chosen AI provider; each costs a fraction of a
  cent (DeepSeek is prepaid, so it can't overspend).
- The Worker is deployed by hand in Cloudflare's dashboard: a change to
  `cloudflare/alino/worker.js` does nothing until it is pasted and deployed there.

## History

- 2026-12-22 · The Worker keeps the personalised versions and their opens (PRJ-285).
- 2026-11 · Alino added, then made cleverer, with its AI switchable from the CMS.

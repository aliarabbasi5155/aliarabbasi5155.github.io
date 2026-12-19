---
covers:
  - ask.js
  - selection-ask.js
  - cloudflare/
  - _data/alino.yml
  - alino.json
  - cv.txt
verified: 2026-12-19
code-hash: cd201dc1d55a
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

## Watch out

- Visitors' questions go to the chosen AI provider; each costs a fraction of a
  cent (DeepSeek is prepaid, so it can't overspend).
- The Worker is deployed by hand in Cloudflare's dashboard: a change to
  `cloudflare/alino/worker.js` does nothing until it is pasted and deployed there.

## History

- 2026-11 · Alino added, then made cleverer, with its AI switchable from the CMS.

---
covers:
  - _layouts/
  - _includes/
  - index.html
  - fa/index.html
  - it/index.html
  - styles.css
  - canvas.css
  - script.js
  - dot-field.js
  - dot-portrait.js
  - live-photo.js
  - glass-rings.js
  - glass-rings.css
  - post.css
  - post.js
  - lightbox.js
  - share.js
  - patterns/
verified: 2026-12-22
code-hash: 5a3cd41c7433
---
# Site (the canvas, blog pages, themes, languages)

## Summary

The CV is one page laid out as a canvas: glass panes on a map over a moving dot
field, around a pane for Ali, wired to each section like a node graph. Visitors
move with the section list (and its small map), the pill at the foot, a drag, the
wheel, the arrow keys, or Esc for the whole map. On a phone each pane fills the
screen: swipe to move, pinch for the map. Experience, Projects, Education and
Publications are timelines whose items open and close. Each blog post has its own
page with a cover and share buttons. The site opens dark, with a light theme on a
switch. A first visit shows a language picker. `/cv.txt` is the CV as plain text.

## Decisions

- **SITE-1 · The canvas: panes on a map, one pane per screen on phones; each
  pane's place and size is the `places` line in `_layouts/cv.html`; mirrored right
  to left in Persian.** — `unknown` 2026-11 (from the git history)
- **SITE-2 · Timelines for Experience, Projects, Education and Publications;
  what is current starts open and has a coral dot.** — `unknown` 2026-11
- **SITE-3 · The dot field takes a shape per pane drawn from Ali's work (neural
  network, Lorenz attractor, knowledge graph, swiss roll, brain, Arak-to-Turin
  arc, football).** — `unknown` 2026-11
- **SITE-4 · Ali's photo breathes slightly; the face never changes; still with
  reduced motion.** — `unknown` 2026-11
- **SITE-5 · Blog posts have their own pages (`/blog/<slug>/` and the `/it/`,
  `/fa/` versions) with a cover, reading time, share buttons and the other
  languages.** — `unknown` 2026-11
- **SITE-6 · The site opens dark; the sun/moon switch changes to light,
  remembered in that browser.** — `unknown` 2026-11-06 (it used to follow the system)
- **SITE-7 · First visit to `/` opens on a language picker (one glass pane per
  culture); campaign links skip it; `/?picker` shows it without remembering.** —
  `unknown` 2026-10-28
- **SITE-8 · Colours live once in `styles.css` as `light-dark(…)`.** — `unknown`
- **SITE-9 · A personalised link (`#t=…`, OUT-4) skips the language picker like
  any link into the page; right after the picker's step the page keeps the key
  for the visit and removes it from the address bar, so the opening animation
  and everything else see the plain address.** — `ai:claude-code/opus-5.5`
  2026-12-22

## Watch out

- Try visual changes in the lab first ([dev-workflow.md](dev-workflow.md), DEV-4).

## History

- 2026-12-22 · A personalised link's key leaves the address bar at once (PRJ-285).
- 2026-11-14 · Ali's pane fits a phone screen.
- 2026-11-06 · Opens dark; the phone map, timelines and dot shapes went live.
- 2026-11 · The canvas became the site; blog posts got their own pages.
- 2026-10-28 · Language picker on the first visit.

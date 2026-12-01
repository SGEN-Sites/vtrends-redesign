# Brand system: "Into Focus"

## Daylight revision (client direction, 1 Dec 2026)
The client prefers a light site, like their earlier build. Grounds are white and fog; navy is used solid for the
form/CTA bands, the chooser, the footer, the sticky call bar and the caption bands of the home Services bento
(photos stay whole; captions sit beneath them, never on plates floating over them). The client's diamond photo collage leads the home page,
larger, built from the three real event photos with a restrained cinematic grade (`tools/grade-events.py`: filmic
curve, softer saturation, navy-teal shadows); accent diamonds are solid cyan, navy and grey, plus one outline. Inner
heroes frame their image in a large diamond. No decorative gradient fills, glows or gradient text anywhere; heading
accents use a deeper brand cyan (#1682B9, 4.3:1). The WebGL hero lens and the hero video loop were retired with the
dark hero; the Snellen headline and its cursor loupe, focus on scroll, the phoropter, the 3D map and the Compare and
Our Story effects remain. Floating lens and frame renders were removed everywhere at the client's request (Vision
Trends is not a lens maker). Light overrides live in `src/styles/07-light.css`.

A premium eye clinic at first light: deep navy rooms, daylight through exam-room glass, clean lens glass with a cyan
rim, and the moment a soft line snaps sharp. Values live only in `src/styles/01-tokens.css`.

## Identity
The classical small-caps VISION TRENDS wordmark with the ink-blue eye through the "O" is used untouched (the client's
own PNG, cropped to its ink). For the splash only, the same pixels are split by colour into the letters and the
eye/O, so the real eye "draws itself" with a conic mask before the page focuses in (once per session, about 1 s,
any input skips it, off under reduced motion).

## Colour (contrast measured 2026-12-01)
| token | hex | use |
|---|---|---|
| navy | #15295A | dominant: dark bands, text on light (14.0:1 on white) |
| ink | #203E7C | logo ink, support, heading accents on light (10.3:1) |
| cyan | #27AAE1 | actions, focus rings, lens rims only; buttons carry navy text (6.6:1), never white (2.65:1) |
| fog | #F2F6FB | light ground |
| steel | #4D5A75 | secondary text (6.9:1 on white) |
| on-navy | #EAF2FF / #B9C7E2 | text on navy (12.5:1 / 8.2:1) |

## Type
Figtree 800 for headlines (tight tracking, sentence case), Outfit 400 to 600 for body at 17px, a Cinzel small-caps serif
only for "Strength. Clarity. Partnership.", short brand lines and the opening mark of pull quotes. Self-hosted WOFF2
with size-matched fallbacks.

## Three planes
- **Back:** navy bands lit by one moving key light, a daylight beam and fine grain; fog and white bands with faint lens
  rings; sheets that overlap the band above; the logo's eye sweep as a divider.
- **Mid:** optical lens glass (thin bright edge, cyan rim on the light side, a specular arc) only over navy or photos:
  tier cards, the sticky call bar, the form panel, the ownership plate. Clear lens cards on light grounds.
- **Front:** the phoropter dials, the 3D map, team photos in lens rings.

## Signature moments (each used once per page at most)
Snellen headline with acuity marks and a cursor loupe · WebGL lens over the hero photo (sharp inside, soft outside,
drifting daylight shafts) · focus on scroll (soft to sharp near the centre) · "Better one, or two?" phoropter chooser ·
3D map of independents with Texas lit · Compare rows coming into focus one by one · Our Story as five lens clicks ·
tilt, glint and light sweep on tier and service cards · count-up figures.

## Motion rules
Animate transform, opacity and filter only; reveals use the individual `translate` property; hidden states are
gated on `html.js` with a 2.5 s fail-safe; pointer effects only for fine pointers; WebGL and the hero video load after
first paint and never under reduced motion, Save-Data or low device memory; everything is static and visible under
`prefers-reduced-motion`.

## Compact phone layouts (owner request, 1 Dec 2026)
Long sections are compact on phones without cutting anything off. Lists of short items become two-column grids (stat
and figure tiles 2x2, team two per row, vendor logos three per row, short card lists); tier tables put Silver, Gold and
Platinum side by side per benefit; nothing is cut off at the screen edge. The Services page shows all ten services as a
grid, the location cards sit two per row, and long-text rows (pillars, beliefs, events, testimonials, the location
pages' ten services) show one whole card at a time with a "1 / N" counter and arrows. One rhythm: 12px gaps, 16px 14px
card padding, equal heights per row. Forms, legal text, heroes, tier cards and the owner-approved sections (Services
bento, ownership, chooser) are left as they are. Styles: `src/styles/91-compact.css`; checks:
`private/tools/compact-check.mjs` (whole, flush, counters work) and `private/tools/section-audit.mjs` (heights).

# Vision Trends: website redesign ("Into Focus")

A static, platform-free rebuild of **www.vtrends.us** for Vision Trends, Inc (The Woodlands, Texas), the doctor alliance
for independent optometrists. It follows the site plan in the Vision Trends brand book (from the signed proposal): every
page type, the navigation, the footer, and a data-driven location system for state, county and city pages.

- **Preview:** https://sgen-sites.github.io/vtrends-redesign/
- **Plan and decisions:** [`docs/PLAN.md`](docs/PLAN.md) · **Pitch notes, open items, live-site defects:** [`docs/PITCH-NOTES.md`](docs/PITCH-NOTES.md)
- **Location pages from data (~3,900):** [`docs/DATA-PIPELINE.md`](docs/DATA-PIPELINE.md) · **Redirects:** [`docs/redirects.csv`](docs/redirects.csv)

## Build

Node 18+ only; no dependencies.

```bash
node src/build.mjs                                      # production build -> dist/ (canonicals on www.vtrends.us)
node src/build.mjs --out dist-preview --base /vtrends-redesign/ --origin https://sgen-sites.github.io
node tools/check-site.mjs dist /                        # links, titles, H1s, descriptions, OG, JSON-LD, alt, tier buttons
node tools/serve.mjs dist 8791                          # local preview
```

`src/pages/*.mjs` render `src/content/*` (one source of facts, each with its source) through `src/lib/` into `dist/`.
CSS (`src/styles/`, layered 01 tokens to 90 fixes) is inlined into every page; `src/scripts/site.js` is the only script
on most pages, `lens-gl.js` loads after first paint for the hero lens on capable desktops.

## Hooks for launch (set in `src/lib/layout.mjs`, `window.VT`)

| hook | what it does |
|---|---|
| `gtmId` | loads Google Tag Manager; GA4 events are pushed to `dataLayer`: `lead`, `call_tap`, `email_click`, `tier_chosen`, `booking`, `referral`, `video_play` (plus `form_step`, `consent_update`) |
| `formEndpoint` | where forms POST (JSON). Empty = preview: forms validate and land on their thank-you pages |
| `spamCheck.siteKey` | Cloudflare Turnstile; its script loads only when someone starts a form. Honeypot + timing checks always run |
| `bookingUrl` | shows "Pick a time" on the Free Practice Analysis thank-you page |

Every form carries hidden fields: `form_name`, `page_type`, `page_url`, `place_state`, `place_county`, `place_city`,
`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`. Tier buttons open the Free Practice Analysis
with `?tier=` preselected; location pages preselect the state.

## Imagery

Real client media (logo, team, events, vendor logos) is used as captured. Scenes of practices, labs and doctors at work
are AI-generated (fal FLUX1.1 [pro] Ultra; hero loop with Kling), marked `data-ai="generated"`, labelled in alt text and in
the footer, and never presented as members or real locations. Provenance: `src/assets/img/gen/PROVENANCE.json`.

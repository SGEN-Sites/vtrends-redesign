# Developer notes

- Build, hooks and imagery: [`../README.md`](../README.md)
- Plan and decisions: [`PLAN.md`](PLAN.md) · pitch notes and open items: [`PITCH-NOTES.md`](PITCH-NOTES.md)
- Deploying to production: [`DEPLOY.md`](DEPLOY.md) · design system: [`BRAND-SYSTEM.md`](BRAND-SYSTEM.md)
- What changed from the live site, section by section: [`CHANGE-LOG.md`](CHANGE-LOG.md)
- Location pages from data: [`DATA-PIPELINE.md`](DATA-PIPELINE.md) · redirect map: [`redirects.csv`](redirects.csv)

Source layout: `src/content/` (facts, each with its source), `src/pages/` (one module per page family), `src/lib/`
(layout, parts, helpers, map projection), `src/styles/` (01 tokens → 90 fixes, inlined at build), `src/scripts/`
(`site.js` everywhere, `lens-gl.js` on capable desktops), `src/assets/` (real client media, generated imagery with
`PROVENANCE.json`, fonts, sharing images). `tools/` holds the build helpers (`check-site.mjs`, `og.mjs`, `us-map.mjs`,
`prep-assets.py`, `serve.mjs`).

# Deploying www.vtrends.us

1. `node src/build.mjs` writes `dist/` with canonicals, sitemaps and structured data on `https://www.vtrends.us`.
2. Run `node tools/check-site.mjs dist /` and stop on anything but `CHECK-SITE: PASS`.
3. Upload `dist/` to any static host (Netlify, Cloudflare Pages, S3 + CloudFront, the SGEN platform). Serve
   `404.html` for unknown paths. Enable gzip or brotli; HTML can be cached briefly, `/assets/` for a year.
4. Redirects: `dist/_redirects` is in Netlify / Cloudflare Pages syntax and covers every old address, including the
   `?hsLang=en-us` variants. For other hosts, `docs/redirects.csv` lists the same 301s. The build also writes static
   stubs (meta refresh + canonical) at the old paths so nothing 404s even without server rules.
5. Search: submit `https://www.vtrends.us/sitemap.xml` (an index of `sitemap-core`, `-services`, `-states`,
   `-counties`, `-cities`) in Google Search Console. `robots.txt` allows everything; no page carries noindex.
6. Before launch, fill the hooks in `src/lib/layout.mjs` (`gtmId`, `formEndpoint`, `spamCheck.siteKey`, `bookingUrl`)
   and rebuild. Until `formEndpoint` is set, forms validate and land on their thank-you pages without sending.
7. Confirm every `[CONFIRM WITH CLIENT]` marker (`docs/PITCH-NOTES.md`) and remove it from `src/content/` before going
   live; the checker can be extended to fail on any marker left in `dist/`.

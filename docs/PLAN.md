# Vision Trends redesign: plan (Phase B, decided 2026-12-01)

## Sources (all read before deciding)
- Live site: www.vtrends.us, crawled 2026-12-01 (`audit/raw/`, 10 pages, HubSpot CMS, jQuery 1.7.1).
- Our earlier preview build (private repository, 2026-11-27), cloned to `audit/previous-build/`. Real assets reused from it:
  logo PNGs, 9 team headshots, 3 event photos, 125 named vendor logo placements.
- Brand book artifact (Dec 2026): site plan, 15-section location template, tokens, story pillars, open items.
- Press: Vision Monday, Daniel Breeman, 26 Feb 2023 (`audit/data/vm-article.html`).
- Podcast feed: feed.podbean.com/vtrends (`audit/data/podcast.json`, 4 episodes).
- Census Vintage 2025 population files + CBP 2023 (`audit/data/`), user-supplied NPI and CBP county figures.

## Definition of correct (what "done" means for this pitch)
1. Every page type in the brand book's plan exists, with the plan's nav and footer, and only live links.
2. Every word of client content survives (tiers + every benefit, services, testimonials, events, podcast, address,
   phone, Member Sign In -> members.vtrends.us). New copy is original and Vision Trends-specific; any fact we do
   not have is marked [CONFIRM WITH CLIENT]. No invented testimonials, results, credentials, member states.
3. No button leads nowhere: no `#` hrefs, no google.com, no mailto pretending to be a page, no misspelled email.
4. Performance: mobile Lighthouse 90+ on home, a service page, the Conroe page; LCP < 2.5 s; WebGL/3D after
   first paint, skipped under reduced motion / Save-Data / low-power.
5. SEO: "{Topic} | Vision Trends" titles, unique descriptions, one H1, JSON-LD (Organization, Service, FAQPage,
   BreadcrumbList), OG image, real alt text, no noindex, redirects incl. ?hsLang=en-us, split sitemaps.

## Art direction: "Into Focus"
A premium eye clinic at first light. Deep navy rooms, daylight through exam-room glass, clean lens glass with a
cyan rim, and the moment a soft line snaps sharp. Three planes: navy/fog/white bands (back), optical lens glass
(mid, only over photo or navy), floating lens/frame renders, phoropter dials and the 3D map (front).
Signature moments (each once): splash (the real logo's eye draws itself, the page focuses in), Snellen hero
headline with a cursor lens, focus-on-scroll, phoropter tier chooser, 3D map of independents, Compare comes into
focus row by row, Our Story as an eye exam (lens clicks).

## URL map (old URLs 301 to new; ?hsLang=en-us variants included)
| new | from |
|---|---|
| `/` | `/`, `/?hsLang=en-us` |
| `/our-story/` | `/about` |
| `/membership/` (+ `/membership/cold-start/`, `/membership/multi-location/`) | `/membership` |
| `/services/` + 10 service pages | `/solutions` |
| `/vendors/` + `/vendors/become-a-partner/` | `/vendor-partners` |
| `/resources/` + `/resources/podcast/<episode>/` | `/blog`, `/blog/all`, `/blog/topic/insider`, `/vt-sample-blog*`, `/blog/author/*` |
| `/free-practice-analysis/` (+ `/thank-you/`) | HubSpot share form link |
| `/compare/`, `/member-stories/`, `/refer-a-colleague/`, `/vt-cares/`, `/events/`, `/contact/`, `/privacy/`, `/terms/` | new |
| `/optometry-practice-management/` + `texas/` + `texas/montgomery-county/` + `.../conroe/` | new |

## Not built (with reason)
- The other ~3,900 location pages: the templates are data-driven (`src/content/locations/*.json`); each page is
  generated only when its local data block fills (brand book rule against doorway pages).
- Podcast transcripts: none published. Pulse On Your Practice: hosted on Vimeo (linked, not re-hosted).
- Booking calendar provider, spam-check provider key, GTM container id, form endpoint: hooks left, values [CONFIRM].

## Imagery
Real client media first (logo, team, events, vendor logos), never altered by AI. Generated (fal; Higgsfield had
0 credits on 2026-12-01): industry scenes only (exam lanes, frames walls, optical lab, lens finishing, doctors and
staff at work), labelled `data-ai`, in alt text and in the footer note; never captioned as a member or a real place.

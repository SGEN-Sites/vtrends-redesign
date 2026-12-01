# Location pages from data

The location system is one template (`src/pages/locations.mjs`) fed by data blocks (`src/content/locations.mjs`).
Texas, Montgomery County and Conroe are live samples. The rest of the ~3,900 pages in the first count (51 state,
1,313 county, 2,550 city pages: one for each place with at least six optometrists) are generated the same way.

## The rule against doorway pages
A place renders only when its data block is complete. A block without its local figures is never generated, so no
page exists that only swaps a place name into the same words.

## A data block
```js
'conroe': {
  level: 'city', slug: 'conroe', name: 'Conroe', county: 'montgomery-county', state: 'texas', abbr: 'TX',
  path: '/optometry-practice-management/texas/montgomery-county/conroe/', refreshed: '2026-12-01',
  figures: [ { id: 'ods', n: 27, label: 'optometrists', detail: '...', src: { label: 'CMS NPI Registry', date: '9 Nov 2026', url } }, ... ],
  intro: '...', faq: [ { q, a }, ... ],          // 5 to 7 local questions
  children: [ ... ],                              // counties of a state, cities of a county
}
```
State-level programs (Medicare contractor, Medicaid enrolment, licensing board) live once per state in `PROGRAMS`.

## Sources and refresh
| figure | source | refresh |
|---|---|---|
| Optometrists and organizations by city | CMS NPPES monthly data dissemination file (taxonomy 152W00000X), the same data as the NPI Registry | monthly |
| Population and growth since 2020 | U.S. Census Bureau Vintage population estimates (`co-est20xx-alldata.csv`, `sub-est20xx_<state>.csv`) | yearly |
| Offices of optometrists by size | U.S. Census Bureau County Business Patterns, NAICS 621320 (`cbp<yy>co.zip`, `cbp<yy>st.zip`) | yearly |
| Medicare contractor | CMS MAC jurisdiction map | when CMS changes it |
| Medicaid enrolment, licensing board | each state's program and board | on change |

A refresh script reads those files, writes one block per place that meets the threshold, stamps `refreshed`, and the
build regenerates the pages and the split sitemaps (`sitemap-states.xml`, `sitemap-counties.xml`,
`sitemap-cities.xml`).

## The 15 sections (brand book)
1 title and structured data naming the real Woodlands office · 2 breadcrumbs · 3 local headline + Free Practice
Analysis + Let's Talk · 4 the place at a glance (NPI, Census, CBP, dated and linked) · 5 getting paid in the state ·
6 services, linked · 7 the story, short · 8 membership levels from one source · 9 member stories, local first ·
10 local events, only when scheduled nearby · 11 how it works · 12 local FAQ · 13 nearby and related pages ·
14 the Free Practice Analysis form recording page, place and source · 15 sources with the refresh date.
Section 10 renders only when an event is scheduled near the place; none is, so the samples omit it.

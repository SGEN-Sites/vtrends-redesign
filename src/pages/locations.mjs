// locations.mjs: the location system. National directory + ONE template for state / county / city pages with the
// brand book's 15 sections. Any place in src/content/locations.mjs with a complete data block renders; a place
// without one is never generated. Structured data names only the real Woodlands office (the provider) and the
// place as areaServed: no local offices are implied anywhere.
import { esc, url, asset, icon, confirm, fmt } from '../lib/html.mjs';
import { head, ctaPair, crumbs, fpaForm, faq, btn, fpaHref, storyCard, steps, mapSection, STATES, svcGrid, tierCards } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE, TIERS, STORIES, LIVE, PROOF } from '../content/site.mjs';
import { SERVICES } from '../content/services.mjs';
import { PLACES, PROGRAMS, NATIONAL } from '../content/locations.mjs';
import { albers } from '../lib/geo.mjs';

const ROOT_CRUMB = ['Optometry Practice Management', '/optometry-practice-management/'];
const TEMPLATE_SECTIONS = ['Title and address, structured data naming the real Woodlands office', 'Breadcrumbs: Home, Optometry Practice Management, state, county, city', 'Local headline, what Vision Trends does, Free Practice Analysis and Let’s Talk', 'The place at a glance: NPI, Census and County Business Patterns figures, dated and linked', 'Getting paid in the state: Medicare contractor, Medicaid enrolment, licensing board', 'What Vision Trends does there, linking every service page', 'The story, short version', 'Membership levels, prices from one source', 'Member stories, local first', 'Local events, only when one is scheduled nearby', 'How it works: book the analysis, pick a level, use the programs', 'Local FAQ, five to seven questions', 'Nearby and related pages', 'The Free Practice Analysis form, recording page, place and source', 'Sources, with the date figures were refreshed'];
const HQ = { lon: -95.4613, lat: 30.1658 }; // The Woodlands (approximate town centre; used only to place the map pin)
const CONROE = { lon: -95.4561, lat: 30.3119 };
const longDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

const placeName = (pl) => pl.level === 'state' ? pl.name : `${pl.name}, ${pl.abbr}`;
const trail = (pl) => {
  const t = [ROOT_CRUMB];
  const st = pl.level === 'state' ? pl : PLACES[pl.state];
  if (st) t.push([st.name, st.path]);
  if (pl.level === 'city') { const co = PLACES[pl.county]; t.push([co.name, co.path]); }
  if (pl.level !== 'state') t.push([pl.name, pl.path]);
  return t;
};

// the state outline, extruded, with pins (HQ always; the page's own place when it is a city)
const stateArt = (abbr, pins = []) => {
  const s = STATES.find((x) => x.abbr === abbr);
  const xs = [...s.d.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  const minX = Math.min(...xs.map((p) => p[0])), maxX = Math.max(...xs.map((p) => p[0])), minY = Math.min(...xs.map((p) => p[1])), maxY = Math.max(...xs.map((p) => p[1]));
  const pad = 14, vb = `${(minX - pad).toFixed(1)} ${(minY - pad).toFixed(1)} ${(maxX - minX + pad * 2).toFixed(1)} ${(maxY - minY + pad * 2).toFixed(1)}`;
  const pinSvg = pins.map((p) => { const [x, y] = albers(p.lon, p.lat); return `<g class="sart__pin${p.home ? ' sart__pin--home' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="sart__pulse" r="9"/><circle class="sart__dot" r="3.6"/><text ${p.home ? 'x="-8" y="17" text-anchor="end"' : 'x="8" y="-8"'}>${esc(p.label)}</text></g>`; }).join('');
  return `<div class="sart" aria-hidden="true"><div class="sart__tilt" data-tilt-soft><svg viewBox="${vb}" class="sart__svg"><path class="sart__x3" d="${s.d}"/><path class="sart__x2" d="${s.d}"/><path class="sart__x1" d="${s.d}"/><path class="sart__top" d="${s.d}"/>${pinSvg}</svg></div></div>`;
};

const figureTiles = (pl) => `<div class="figs">${pl.figures.map((f) => `<div class="fig lenscard" data-focus><p class="fig__n" data-count="${f.n}">${fmt(f.n)}</p><p class="fig__l">${esc(f.label)}</p><p class="fig__d">${esc(f.detail)}</p><p class="fig__s"><a class="cite" href="${esc(f.src.url)}" target="_blank" rel="noopener">${esc(f.src.label)}, ${esc(f.src.date)}<span class="sr-only"> (opens in a new tab)</span></a></p></div>`).join('')}</div>`;

const bars = (pl) => {
  if (!pl.sizeBands) return '';
  const total = pl.sizeBands.rows.reduce((n, [, v]) => n + v, 0); const max = Math.max(...pl.sizeBands.rows.map(([, v]) => v));
  const small = pl.sizeBands.rows.slice(0, 2).reduce((n, [, v]) => n + v, 0);
  return `<figure class="bars" data-focus><figcaption class="bars__cap"><b>Offices of optometrists in ${esc(pl.name)}, by number of employees</b><span>County Business Patterns 2023. ${fmt(small)} of ${fmt(total)} (${Math.round(small / total * 100)}%) have fewer than 10 employees.</span></figcaption>
  <table class="bars__t"><thead class="sr-only"><tr><th scope="col">Employees</th><th scope="col">Offices</th></tr></thead><tbody>${pl.sizeBands.rows.map(([k, v], i) => `<tr tabindex="0" data-tip="${fmt(v)} offices · ${(v / total * 100).toFixed(1)}%"><th scope="row">${esc(k)}</th><td><span class="bars__bar" style="--w:${(v / max * 100).toFixed(1)}%"></span><span class="bars__v">${fmt(v)}</span></td></tr>`).join('')}</tbody></table>
  <p class="bars__bracket" aria-hidden="true"><span>Fewer than 10 employees: ${fmt(small)}</span></p></figure>`;
};

const programs = (pl) => {
  const pr = PROGRAMS[pl.abbr];
  if (!pr) return '';
  return `<div class="progs">${[['Medicare', pr.medicare, 'shield'], ['Medicaid', pr.medicaid, 'receipt'], ['Licensing', pr.licensing, 'doc']].map(([k, v, ic]) => `<a class="prog lenscard" href="${esc(v.url)}" target="_blank" rel="noopener" data-tilt>${icon(ic)}<p class="prog__k">${k}</p><p class="prog__n">${esc(v.name)}</p><p class="prog__d">${esc(v.detail)}</p><span class="svc__more">Official site ${icon('arrow-ne')}</span><span class="sr-only"> (opens in a new tab)</span></a>`).join('')}</div>
  <p class="progs__fit">${icon('receipt')} Where Vision Trends fits: <a href="${url('/services/insurance-billing-credentialing/')}">insurance billing and credentialing</a> with these programs is listed in every membership tier.</p>`;
};

function placePage(pl) {
  const name = placeName(pl);
  const t = trail(pl);
  const st = pl.level === 'state' ? pl : PLACES[pl.state];
  const place = { state: st.abbr, county: pl.level === 'county' ? pl.name : pl.level === 'city' ? PLACES[pl.county].name : '', city: pl.level === 'city' ? pl.name : '', abbr: st.abbr };
  const pins = [{ ...HQ, label: 'Vision Trends', home: true }];
  if (pl.slug === 'conroe') pins.push({ ...CONROE, label: 'Conroe' });
  if (pl.slug === 'montgomery-county') pins.push({ ...CONROE, label: 'Conroe (county seat)' });
  const children = (pl.children || []).map((c) => PLACES[c]).filter(Boolean);
  const nearby = [];
  if (pl.level !== 'state') nearby.push([st.name, st.path, 'State page']);
  if (pl.level === 'city') nearby.push([PLACES[pl.county].name, PLACES[pl.county].path, 'County page']);
  children.forEach((c) => nearby.push([c.name, c.path, c.level === 'county' ? 'County page' : 'City page']));
  const titleTopic = pl.level === 'state' ? `Optometry Practice Management in ${pl.name}` : `Optometry Practice Management in ${name}`;

  const main = `<section class="lhero" data-hero>
    <div class="lhero__bg" aria-hidden="true"><span class="lhero__grid"></span><span class="lhero__beam"></span></div>
    <div class="wrap lhero__in">
      ${crumbs(t)}
      <div class="lhero__grid2">
        <div class="lhero__copy" data-focus>
          <p class="kicker">${icon('pin')} ${pl.level === 'state' ? 'State page' : pl.level === 'county' ? 'County page' : 'City page'} · ${esc(name)}</p>
          <h1 class="h1">Practice management for independent optometrists in <em>${esc(name)}.</em></h1>
          <p class="lede">${esc(pl.intro)} Vision Trends is the doctor alliance for independent optometrists: vendor savings, insurance billing, a lab members can own a share of, and the people to help.</p>
          <div class="ctas"><a class="btn btn--primary" href="${esc(fpaHref({ state: st.abbr }))}" data-cta="loc-hero">Book a Free Practice Analysis ${icon('arrow')}</a><a class="btn btn--ghost btn--light" href="${url('/contact/')}" data-cta="loc-talk">Let’s talk ${icon('arrow')}</a></div>
          <p class="lhero__fresh">${icon('calendar')} Figures refreshed ${longDate(pl.refreshed)}</p>
        </div>
        ${stateArt(st.abbr, pins)}
      </div>
    </div>
  </section>
  <section class="band band--white" id="glance">
    <div class="wrap">${head({ k: 'At a glance', h: `${esc(name)}, <em>by the numbers.</em>`, lede: 'Every figure is dated and linked to its source.' })}${figureTiles(pl)}${bars(pl)}</div>
  </section>
  <section class="band band--fog band--sheet" id="getting-paid">
    <div class="wrap">${head({ k: 'Getting paid in ' + esc(st.name), h: 'Who pays, who enrols, <em>who licenses.</em>', lede: `The programs every ${esc(st.name)} optometry practice deals with, and where Vision Trends helps.` })}${programs(st)}</div>
  </section>
  <section class="band band--navy" id="services">
    <div class="wrap">${head({ k: 'What we do in ' + esc(pl.name), h: 'Ten services, <em>one alliance.</em>', lede: `The same services Vision Trends offers every member, available to practices in ${esc(name)}.`, light: true })}${svcGrid(SERVICES, [])}</div>
  </section>
  <section class="band band--white" id="story">
    <div class="wrap lstory">
      <div data-focus>${head({ k: 'The short version', h: 'Built by independents, <em>for independents.</em>' })}<p>Dr. Michael Toups built a six-location practice in North Houston over 30 years, then founded Vision Trends in 2007 with his long-time friend Dr. Douglas Inns “to protect the success of independent optometry, first and foremost.” It is still run from The Woodlands, with no franchise royalties and no brand requirements.</p>${btn('Our story', '/our-story/', 'outline')}</div>
      ${storyCard(STORIES[0])}
    </div>
  </section>
  <section class="band band--navy band--sheet" id="membership">
    <div class="wrap">${head({ k: 'Membership levels', h: 'The same prices <em>everywhere.</em>', lede: 'From one source: the tiers on vtrends.us.', light: true, center: true })}${tierCards({ compact: true })}</div>
  </section>
  <section class="band band--white" id="how">
    <div class="wrap">${head({ k: 'How it works', h: 'Three steps <em>from here.</em>' })}${steps([{ t: 'Book the analysis', d: 'A Free Practice Analysis shows where we can make instant impacts.' }, { t: 'Pick a level', d: 'Silver, Gold or Platinum, or the cold-start and multi-location levels.' }, { t: 'Use the programs', d: 'Vendor savings, billing, the lab, training and the financial services.' }])}</div>
  </section>
  <section class="band band--fog" id="faq">
    <div class="wrap faqwrap">${head({ k: 'Local questions', h: `About practising in <em>${esc(name)}.</em>` })}${faq(pl.faq, { id: 'loc-faq' })}</div>
  </section>
  ${nearby.length ? `<section class="band band--white" id="nearby"><div class="wrap">${head({ k: 'Nearby and related', h: 'Keep <em>exploring.</em>' })}<div class="rel">${nearby.map(([n, h, k]) => `<a class="rel__a" href="${url(h)}">${icon('pin')}<span><b>${esc(n)}</b><small>${esc(k)}</small></span>${icon('arrow')}</a>`).join('')}<a class="rel__a" href="${url(NATIONAL.path)}">${icon('map')}<span><b>National directory</b><small>The map of independents</small></span>${icon('arrow')}</a></div></div></section>` : ''}
  <section class="band band--navy" id="analysis">
    <div class="wrap closer__grid">${head({ k: 'Free Practice Analysis', h: `For your ${esc(pl.name)} <em>practice.</em>`, lede: esc(LIVE.fpaP), light: true })}${fpaForm({ id: 'start', place: { ...place }, compact: true })}</div>
  </section>
  <section class="band band--white" id="sources">
    <div class="wrap">${head({ k: 'Sources', h: 'Where these <em>numbers come from.</em>', lede: `Figures refreshed ${longDate(pl.refreshed)}.` })}
    <ol class="sources" role="list">${[...new Map(pl.figures.map((f) => [f.src.url + f.src.date, f.src])).values()].map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>, ${esc(s.date)}<span class="sr-only"> (opens in a new tab)</span></li>`).join('')}${PROGRAMS[st.abbr] ? Object.values(PROGRAMS[st.abbr]).map((v) => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.name)}</a>: ${esc(v.detail)}<span class="sr-only"> (opens in a new tab)</span></li>`).join('') : ''}<li>Vision Trends office, membership tiers and services: vtrends.us, captured 1 December 2026.</li></ol></div>
  </section>`;

  const areaServed = pl.level === 'state' ? { '@type': 'State', name: pl.name } : pl.level === 'county' ? { '@type': 'AdministrativeArea', name: `${pl.name}, Texas` } : { '@type': 'City', name: `${pl.name}, Texas` };
  return {
    path: pl.path, kind: 'location', og: 'loc-' + pl.slug, place,
    title: `${titleTopic} | Vision Trends`,
    description: `Practice management for independent optometrists in ${name}: local NPI, Census and County Business Patterns figures, Medicare and Medicaid basics, and Vision Trends membership.`.slice(0, 160),
    crumbs: t,
    schema: [{ '@type': 'Service', '@id': SITE.origin + pl.path + '#service', name: titleTopic, serviceType: 'Optometry practice management and doctor alliance membership', provider: { '@id': SITE.origin + '/#org' }, areaServed }, faqLd(pl.faq)],
    main,
  };
}

export default function build() {
  const pages = [];
  const live = Object.values(PLACES);
  // ---------------- national directory ----------------
  const finder = `<form class="finder lensglass" data-finder action="${url('/free-practice-analysis/')}" method="get">
    <label for="finder-state" class="finder__l">Find your state</label>
    <div class="finder__row"><select id="finder-state" name="state" data-finder-select required><option value="">Choose a state</option>${STATES.filter((s) => s.abbr.length === 2).map((s) => `<option value="${s.abbr}" data-href="${PLACES[s.slug] ? url(PLACES[s.slug].path) : ''}">${esc(s.name)}</option>`).join('')}</select><button class="btn btn--primary" type="submit">Go ${icon('arrow')}</button></div>
    <p class="finder__note" data-finder-note>Texas has a live page. Other states launch as their data blocks fill; until then, “Go” opens the Free Practice Analysis with your state filled in.</p>
  </form>`;
  pages.push({
    path: NATIONAL.path, kind: 'locations', og: 'locations',
    title: 'Optometry Practice Management by State | Vision Trends',
    description: 'Vision Trends practice management for independent optometrists, state by state: the map of independents, live Texas, Montgomery County and Conroe pages, and the local data behind them.',
    crumbs: [ROOT_CRUMB],
    main: `<section class="lhero lhero--dir" data-hero>
      <div class="lhero__bg" aria-hidden="true"><span class="lhero__grid"></span><span class="lhero__beam"></span></div>
      <div class="wrap lhero__in">
        ${crumbs([ROOT_CRUMB])}
        <div class="lhero__grid2">
          <div class="lhero__copy" data-focus><p class="kicker">${icon('map')} National directory</p><h1 class="h1">Optometry practice management, <em>state by state.</em></h1><p class="lede">Vision Trends served 360 optometric practice offices in 32 states in 2023, from one office in The Woodlands, Texas. Each state, county and city gets a page with the local numbers a practice owner actually uses.</p>${finder}</div>
          ${mapSection({ id: 'dir-map' })}
        </div>
      </div>
    </section>
    <section class="band band--white" id="live">
      <div class="wrap">${head({ k: 'Live now', h: 'Texas, <em>down to the city.</em>', lede: 'The first pages of the location system: one state, one county and one city, each with its data block filled.' })}
      <div class="lcards">${live.map((p) => `<a class="lcard lenscard" href="${url(p.path)}" data-tilt data-sweep><p class="kicker">${p.level === 'state' ? 'State' : p.level === 'county' ? 'County' : 'City'}</p><h3>${esc(placeName(p))}</h3><ul role="list">${p.figures.slice(0, 2).map((f) => `<li><b>${fmt(f.n)}</b> ${esc(f.label)}</li>`).join('')}</ul><span class="svc__more">Open the page ${icon('arrow')}</span></a>`).join('')}</div></div>
    </section>
    <section class="band band--navy band--sheet" id="system">
      <div class="wrap">${head({ k: 'How the location system works', h: `${fmt(NATIONAL.plan.states + NATIONAL.plan.counties + NATIONAL.plan.cities)} pages, <em>none of them thin.</em>`, lede: `${NATIONAL.plan.states} state, ${fmt(NATIONAL.plan.counties)} county and ${fmt(NATIONAL.plan.cities)} city pages in the first count: ${esc(NATIONAL.plan.rule)}. Each page is generated from data and goes live only when its local data block fills, so none are doorway pages.`, light: true })}
      <ol class="tmpl" role="list">${TEMPLATE_SECTIONS.map((s, i) => `<li class="tmpl__i" data-focus style="--i:${i}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(s)}</li>`).join('')}</ol></div>
    </section>
    <section class="band band--white"><div class="wrap"><div class="ctaband lenscard">${head({ k: 'One next step', h: 'Wherever your practice is.', lede: esc(LIVE.fpaP) })}${ctaPair('dir-close')}</div></div></section>`,
  });
  for (const pl of live) pages.push(placePage(pl));
  return pages;
}

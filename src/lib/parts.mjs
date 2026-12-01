// parts.mjs: reusable sections. Class prefixes: band/sec/btn (shared), tier-, svc-, fpa-, story-, map-, tl- ...
import { esc, url, asset, icon, ext, confirm, cite, genImg, genInfo, photo, fmt, cls, attr, keepWords } from './html.mjs';
import { SITE, TIERS, TIER_ROWS, STORIES, PROOF, TEAM, EVENTS, PODCAST, EXTRA_LEVELS } from '../content/site.mjs';
import { SERVICES } from '../content/services.mjs';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const media = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/media.json'), 'utf8'));
export const STATES = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/us-states.json'), 'utf8')).states;

// ---------- primitives ----------
export const btn = (label, href, v = 'primary', a = {}) => `<a class="btn btn--${v}${a.cls ? ' ' + a.cls : ''}" href="${esc(href.startsWith('tel:') || href.startsWith('http') ? href : url(href))}"${attr({ 'data-cta': a.cta, 'data-track': a.track, 'data-loc': a.loc, 'data-tier': a.tier, target: a.target, rel: a.target ? 'noopener' : null })}>${label}${a.noArrow ? '' : (href.startsWith('tel:') ? '' : icon(href.startsWith('http') ? 'arrow-ne' : 'arrow'))}</a>`;
export const fpaHref = (q = {}) => url('/free-practice-analysis/') + (Object.keys(q).length ? '?' + new URLSearchParams(q).toString() : '') + '#start';
export const ctaPair = (loc = 'section', q = {}, light = false) => `<div class="ctas"><a class="btn btn--primary" href="${esc(fpaHref(q))}" data-cta="${esc(loc)}">Free Practice Analysis ${icon('arrow')}</a><a class="btn btn--ghost${light ? ' btn--light' : ''}" href="${SITE.tel}" data-track="call_tap" data-loc="${esc(loc)}">${icon('phone')} Call ${SITE.phone}</a></div>`;
export const kicker = (t) => `<p class="kicker">${t}</p>`;
export const head = ({ k, h, lede, center, id, level = 2, light }) => `<div class="${cls('sec-head', center && 'sec-head--center', light && 'sec-head--light')}" data-focus>${k ? kicker(k) : ''}<h${level} class="h2"${id ? ` id="${id}"` : ''}>${h}</h${level}>${lede ? `<p class="lede">${lede}</p>` : ''}</div>`;
export const crumbs = (list) => `<nav class="crumbs" aria-label="Breadcrumb"><ol role="list"><li><a href="${url('/')}">Home</a></li>${list.map(([n, h], i) => i === list.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${url(h)}">${esc(n)}</a></li>`).join('')}</ol></nav>`;
// eye-sweep divider: the logo's own curve, used between bands
export const divider = (tone = 'navy') => `<div class="eyediv eyediv--${tone}" aria-hidden="true"><svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path class="eyediv__fill" d="M0 90V54C260 6 520-8 760 10s470 62 680 30v50z"/><path class="eyediv__line" d="M0 54C260 6 520-8 760 10s470 62 680 30"/></svg></div>`;

// ---------- inner-page hero ----------
export const pageHero = ({ k, h, lede, crumbsList, img, imgAlt, actions, aside, photoHtml, ratio, op }) => {
  const media = photoHtml || (img ? genImg(img, { alt: imgAlt || '', eager: true, sizes: '(max-width: 900px) 80vw, 560px', ratio: ratio || 16 / 9, pick: 1600 }) : '');
  return `<section class="phero" data-hero>
  <div class="wrap phero__in">
    ${crumbsList ? crumbs(crumbsList) : ''}
    <div class="phero__grid${media ? '' : ' phero__grid--solo'}">
      <div class="phero__copy" data-focus>
        ${k ? kicker(k) : ''}
        <h1 class="h1">${h}</h1>
        ${lede ? `<p class="lede">${lede}</p>` : ''}
        ${actions === undefined ? ctaPair('hero') : actions}
        ${aside ? `<div class="phero__aside">${aside}</div>` : ''}
      </div>
      ${media ? `<div class="phero__media" aria-hidden="false">
        <figure class="dia dia--img dia--hero" style="--x:50%;--y:50%;--op:${op || '50% 50%'}">${media}</figure>
        <span class="dia dia--cyan" style="--x:9%;--y:13%;--d:21%" data-depth="0.05" aria-hidden="true"></span>
        <span class="dia dia--navy" style="--x:92%;--y:86%;--d:19%" data-depth="0.09" aria-hidden="true"></span>
        <span class="dia dia--line" style="--x:11%;--y:88%;--d:16%" data-depth="0.07" aria-hidden="true"></span>
      </div>` : ''}
    </div>
  </div>
</section>`;
};

// ---------- the diamond collage (client motif) ----------
const ev = (n, alt, op, eager) => `<img src="${asset(`img/events/event-${n}-cine-800.webp`)}" srcset="${asset(`img/events/event-${n}-cine-800.webp`)} 800w, ${asset(`img/events/event-${n}-cine-1440.webp`)} 1440w" sizes="(max-width: 1000px) 60vw, 420px" width="800" height="450" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async" style="--op:${op}">`;
export const collage = () => `<div class="collage" data-collage>
  <span class="dia dia--cyan" style="--x:49.3%;--y:15.1%;--d:24.8%;--i:0" data-depth="0.05" aria-hidden="true"></span>
  <figure class="dia dia--img" style="--x:64.9%;--y:43.6%;--d:54.8%;--i:1;--op:58% 40%" data-depth="0.08">${ev(2, 'A doctor and a vendor partner talking at an exhibit booth', '58% 40%', true)}</figure>
  <figure class="dia dia--img" style="--x:22.8%;--y:57.8%;--d:45.7%;--i:2;--op:40% 35%" data-depth="0.06">${ev(1, 'Doctors and guests talking at an evening event', '40% 35%')}</figure>
  <figure class="dia dia--img" style="--x:49.3%;--y:72.3%;--d:24.8%;--i:3;--op:50% 40%" data-depth="0.11">${ev(3, 'Doctors talking with a vendor at an exhibit hall booth', '50% 40%')}</figure>
  <span class="dia dia--navy" style="--x:33.8%;--y:86.5%;--d:24.8%;--i:4" data-depth="0.13" aria-hidden="true"></span>
  <span class="dia dia--grey" style="--x:80.3%;--y:72.3%;--d:24.8%;--i:5" data-depth="0.05" aria-hidden="true"></span>
  <span class="dia dia--line" style="--x:64.9%;--y:86.5%;--d:24.8%;--i:6" data-depth="0.09" aria-hidden="true"></span>
</div>`;

// ---------- proof tiles ----------
export const stat = (s, extra = '') => `<div class="stat lenscard" data-tilt>
  <p class="stat__n" data-count="${esc(s.n)}">${esc(s.n)}</p><p class="stat__t">${esc(s.t)}${s.note ? ` <span class="stat__note">(${esc(s.note)})</span>` : ''}</p>
  <p class="stat__src">${cite(s.src)}${s.flag ? ' ' + confirm(s.flag) : ''}</p>${extra}
</div>`;
export const statRow = (keys = ['vendors', 'offices', 'founded', 'royalty']) => `<div class="stats">${keys.map((k) => stat(PROOF[k])).join('')}</div>`;

// ---------- tiers ----------
export const tierCard = (t, { compact } = {}) => `<article class="tier tier--${t.id}${t.id === 'gold' ? ' tier--feat' : ''}" data-tilt data-sweep id="tier-${t.id}">
  ${t.id === 'gold' ? '<p class="tier__flag">Best for medium-sized practices</p>' : ''}
  <header class="tier__head"><h3 class="tier__name">${t.name}</h3><p class="tier__price"><span class="tier__cur">$</span><span class="tier__amt">${t.price}</span><span class="tier__per">/mo</span></p><p class="tier__fit">${esc(t.fit)}</p><p class="tier__line">${esc(t.headline)}</p></header>
  ${compact ? '' : `<ul role="list" class="tier__list">${t.items.map((i) => `<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}</ul>`}
  <a class="btn ${t.id === 'gold' ? 'btn--primary' : 'btn--glass'} btn--block" href="${esc(fpaHref({ tier: t.id }))}" data-tier="${t.id}" data-cta="tier-${t.id}">Choose ${t.name} ${icon('arrow')}</a>
</article>`;
export const tierCards = (o = {}) => `<div class="tiers">${TIERS.map((t) => tierCard(t, o)).join('')}</div><p class="tiers__more">${esc(EXTRA_LEVELS)} <a href="${url('/membership/cold-start/')}">Cold start</a> · <a href="${url('/membership/multi-location/')}">Multi-location</a></p>`;
export const tierTable = () => `<div class="ttable-wrap" data-focus><table class="ttable">
  <caption class="sr-only">Membership tiers side by side, in each tier’s own wording from vtrends.us</caption>
  <thead><tr><th scope="col">What you get</th>${TIERS.map((t) => `<th scope="col" class="ttable__t ttable__t--${t.id}"><span>${t.name}</span><b>$${t.price}<small>/mo</small></b></th>`).join('')}</tr></thead>
  <tbody>${TIER_ROWS.map(([label, cells]) => `<tr><th scope="row">${esc(label)}</th>${cells.map((c, i) => `<td data-l="${TIERS[i].name}">${c === null ? `<span class="ttable__no">${icon('dash')}<span class="sr-only">Not listed for this tier</span></span>` : c === 'confirm' ? confirm() : `<span class="ttable__yes">${icon('check')}${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}
  <tr class="ttable__btns"><th scope="row"><span class="sr-only">Choose a tier</span></th>${TIERS.map((t) => `<td><a class="btn btn--${t.id === 'gold' ? 'primary' : 'outline'} btn--sm" href="${esc(fpaHref({ tier: t.id }))}" data-tier="${t.id}" data-cta="table-${t.id}">Choose ${t.name}</a></td>`).join('')}</tr></tbody>
</table><p class="ttable__key">${icon('dash')} = not listed for that tier on vtrends.us. Rows use each tier’s own wording.</p></div>`;

// "Better one, or two?" the phoropter chooser: three dials, the right tier clicks into focus with its button.
export const chooser = () => {
  const dials = [
    { id: 'size', label: 'Practice size', opts: [['start', 'Opening soon'], ['entry', 'Entry-level'], ['mid', 'Medium-sized'], ['high', 'High volume']] },
    { id: 'loc', label: 'Locations', opts: [['one', 'One'], ['two', 'Two or three'], ['many', 'Four or more']] },
    { id: 'need', label: 'What you need most', opts: [['save', 'Savings on cost of goods'], ['lab', 'Lab ownership & rebates'], ['ins', 'Insurance billing'], ['grow', 'Valuation, buy-in, accounting']] },
  ];
  return `<div class="phor" data-chooser>
  <div class="phor__body">
    <div class="phor__dials">${dials.map((d, n) => `<fieldset class="dial" data-dial="${d.id}">
      <legend class="dial__label"><span class="dial__name"><span class="dial__num">${n + 1}</span>${esc(d.label)}</span><span class="dial__knob" aria-hidden="true"><span class="dial__ticks"></span><span class="dial__needle"></span><span class="dial__cap"></span></span></legend>
      <div class="dial__opts">${d.opts.map(([v, l]) => `<label class="dial__opt"><input type="radio" name="ch-${d.id}" value="${v}"><span>${esc(l)}</span></label>`).join('')}</div>
    </fieldset>`).join('')}</div>
    <div class="phor__side" data-result aria-live="polite">
      <div class="phor__view">
        <div class="phor__lens" aria-hidden="true"><span class="phor__rim"></span><span class="phor__glare"></span></div>
        <div class="phor__result">
          <p class="phor__q">Better one, or two?</p>
          <p class="phor__tier" data-tier-name>Answer the three dials</p>
          <p class="phor__price" data-tier-price hidden></p>
          <div class="phor__ab" data-ab hidden><button type="button" class="phor__abbtn is-on" data-pick="0">1</button><button type="button" class="phor__abbtn" data-pick="1">2</button></div>
        </div>
      </div>
      <div class="phor__after">
        <p class="phor__why" data-why>Each answer sharpens the picture.</p>
        <a class="btn btn--primary" href="${esc(fpaHref())}" data-chooser-cta data-cta="chooser" aria-disabled="true">Free Practice Analysis ${icon('arrow')}</a>
        <p class="phor__extra" data-extra hidden></p>
      </div>
    </div>
  </div>
  <script type="application/json" data-tiers>${JSON.stringify(Object.fromEntries(TIERS.map((t) => [t.id, { name: t.name, price: t.price, fit: t.fit, line: t.headline, href: fpaHref({ tier: t.id }) }])))}</script>
  <script type="application/json" data-links>${JSON.stringify({ cold: url('/membership/cold-start/'), multi: url('/membership/multi-location/') })}</script>
</div>`;
};

// ---------- services ----------
export const svcCard = (s, { big, i = 0 } = {}) => `<article class="svc${big ? ' svc--big' : ''}" data-tilt data-sweep style="--i:${i}">
  ${big ? `<div class="svc__img">${genImg(s.img, { alt: s.imgAlt, widths: [960, 1600], pick: 960, sizes: '(max-width: 800px) 100vw, 50vw' })}</div>` : ''}
  <div class="svc__body">
    <span class="svc__ico">${icon(s.icon)}</span>
    <h3 class="svc__h"><a href="${url('/services/' + s.slug + '/')}">${keepWords(esc(s.name))}</a></h3>
    <p class="svc__p">${esc(s.short)}</p>
    <span class="svc__more" aria-hidden="true">Learn more ${icon('arrow')}</span>
  </div>
</article>`;
export const svcGrid = (list = SERVICES, bigs = ['insurance-billing-credentialing', 'vt-lab-solutions']) => `<div class="svcgrid">${list.map((s, i) => svcCard(s, { big: bigs.includes(s.slug), i })).join('')}</div>`;

// ---------- member stories ----------
const initials = (n) => n.replace(/,.*$/, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2);
export const storyCard = (s, { full } = {}) => `<figure class="story" data-tilt>
  <div class="story__face" aria-hidden="true"><span>${initials(s.name)}</span></div>
  <blockquote class="story__q"><p>“${esc(full ? s.quote : s.quote)}”</p></blockquote>
  <figcaption class="story__by"><b>${esc(s.name)}</b><span>${esc(s.practice)}</span>
    <span class="story__meta">${icon('pin')} City, tier and photo ${confirm()}</span></figcaption>
</figure>`;
export const storyGrid = () => `<div class="stories">${STORIES.map((s) => storyCard(s)).join('')}</div>`;

// ---------- FAQ ----------
export const faq = (list, { id = 'faq' } = {}) => `<div class="faq" id="${id}">${list.map((f, i) => `<details class="faq__item"${i === 0 ? ' open' : ''}><summary><span>${esc(f.q)}</span>${icon('plus')}</summary><div class="faq__a"><p>${esc(f.a)}${f.c ? ' ' + confirm(f.c) : ''}</p></div></details>`).join('')}</div>`;

// ---------- how it works ----------
export const steps = (list) => `<ol class="steps" role="list">${list.map((s, i) => `<li class="step" data-focus style="--i:${i}"><span class="step__n">${i + 1}</span><h3 class="step__h">${esc(s.t)}</h3><p>${esc(s.d)}</p></li>`).join('')}</ol>`;

// ---------- team ----------
export const teamGrid = () => `<ul class="team" role="list">${TEAM.map((m) => `<li class="team__m" data-tilt>
  <div class="team__lens">${photo(`img/team/${m.slug}-240.webp`, { alt: `${m.name}${m.role ? ', ' + m.role : ''}, Vision Trends`, w: 240, h: 240, srcset: `${asset(`img/team/${m.slug}-240.webp`)} 240w, ${asset(`img/team/${m.slug}-480.webp`)} 480w`, sizes: '(max-width: 600px) 40vw, 200px' })}</div>
  <p class="team__n">${esc(m.name)}${m.od ? ', OD' : ''}</p><p class="team__r">${m.role ? esc(m.role) : confirm('title')}</p></li>`).join('')}</ul>`;

// ---------- events ----------
export const eventCards = () => `<div class="events">${EVENTS.map((e, i) => `<article class="event" data-tilt style="--i:${i}">
  <div class="event__img">${photo(`img/events/${e.photo}-cine-800.webp`, { alt: ['Doctors and guests talking at an evening event', 'A doctor and a vendor partner talking at an exhibit booth', 'Doctors talking with a vendor at an exhibit hall booth'][Number(e.photo.slice(-1)) - 1], w: 800, h: 450, srcset: `${asset(`img/events/${e.photo}-cine-800.webp`)} 800w, ${asset(`img/events/${e.photo}-cine-1440.webp`)} 1440w`, sizes: '(max-width: 800px) 100vw, 33vw' })}</div>
  <div class="event__body"><span class="event__ico">${icon(e.icon)}</span><h3>${esc(e.name)}</h3><p>${esc(e.text)}</p><p class="event__date">${icon('calendar')} Next date ${confirm()}</p></div>
</article>`).join('')}</div>`;

// ---------- vendor logo wall ----------
export const logoMarquee = (vendors, n = 36) => {
  const pick = vendors.slice(0, n);
  const row = (list) => list.map((v) => `<li><img src="${asset(v.logo)}" alt="${esc(v.name)}" width="120" height="60" loading="lazy" decoding="async"></li>`).join('');
  const half = Math.ceil(pick.length / 2);
  return `<div class="marquee" data-marquee>
  <ul class="marquee__row" role="list">${row(pick.slice(0, half))}</ul><ul class="marquee__row" role="list" aria-hidden="true">${row(pick.slice(0, half))}</ul>
</div><div class="marquee marquee--rev" data-marquee>
  <ul class="marquee__row" role="list">${row(pick.slice(half))}</ul><ul class="marquee__row" role="list" aria-hidden="true">${row(pick.slice(half))}</ul>
</div>`;
};

// ---------- podcast ----------
export const episodeCard = (e, { feature } = {}) => `<article class="ep${feature ? ' ep--feat' : ''}" data-tilt>
  <div class="ep__art" aria-hidden="true">${icon('mic')}<span>No Fear,<br>No Limits</span></div>
  <div class="ep__body">
    <p class="ep__meta">${new Date(e.date + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · ${e.min} min</p>
    <h3 class="ep__h"><a href="${url('/resources/podcast/' + e.slug + '/')}">${esc(e.guest)}</a></h3>
    <p class="ep__p">${esc(e.notes.split('. ')[0].replace(/\.$/, ''))}.</p>
  </div>
</article>`;
export const audio = (e) => `<div class="player" data-player>
  <audio controls preload="none" src="${esc(e.audio)}" data-ep="${esc(e.slug)}"><a href="${esc(e.link)}">Listen on Podbean</a></audio>
</div>`;

// ---------- map of independents (SVG fetched on approach; list fallback without JS) ----------
export const mapSection = ({ id = 'map', light } = {}) => `<div class="usmap${light ? ' usmap--light' : ''}" id="${id}" data-usmap data-src="${asset('data/us-map.svg')}" data-texas="${url('/optometry-practice-management/texas/')}" data-fpa="${url('/free-practice-analysis/')}">
  <div class="usmap__stage" data-usmap-stage><div class="usmap__tilt" data-usmap-tilt><div class="usmap__svg" data-usmap-svg role="img" aria-label="Map of the United States. Texas, home of Vision Trends, is lit."></div><span class="usmap__sheen" aria-hidden="true"></span></div></div>
  <div class="usmap__panel lensglass" data-usmap-panel hidden aria-live="polite"></div>
  <noscript><p>Live location pages: <a href="${url('/optometry-practice-management/texas/')}">Texas</a>.</p></noscript>
  <div class="usmap__legend"><span class="usmap__key usmap__key--home"></span> Home: Texas <span class="usmap__key usmap__key--member"></span> Member states: 32 (2023) ${confirm('the member-state list, so the other 31 light up')}</div>
</div>`;

// ---------- forms ----------
const STATE_OPTS = (sel) => `<option value="">State</option>` + STATES.filter((s) => s.abbr.length === 2).map((s) => `<option value="${s.abbr}"${sel === s.abbr ? ' selected' : ''}>${esc(s.name)}</option>`).join('');
const field = (name, label, { type = 'text', req, auto, ph, half, inputmode } = {}) => `<div class="fld${half ? ' fld--half' : ''}"><label for="f-${name}">${esc(label)}${req ? ' <span aria-hidden="true">*</span>' : ''}</label><input id="f-${name}" name="${name}" type="${type}"${req ? ' required' : ''}${auto ? ` autocomplete="${auto}"` : ''}${ph ? ` placeholder="${esc(ph)}"` : ''}${inputmode ? ` inputmode="${inputmode}"` : ''}><p class="fld__err" data-err></p></div>`;
const chips = (name, legend, opts, type = 'radio') => `<fieldset class="chips"><legend>${esc(legend)}</legend><div class="chips__row">${opts.map(([v, l]) => `<label class="chip"><input type="${type}" name="${name}" value="${esc(v)}"><span>${esc(l)}</span></label>`).join('')}</div></fieldset>`;
const hiddenTrack = (kind, place = {}) => `<input type="hidden" name="form_name" value="${esc(kind)}"><input type="hidden" name="page_type" value=""><input type="hidden" name="page_url" value=""><input type="hidden" name="place_state" value="${esc(place.state || '')}"><input type="hidden" name="place_county" value="${esc(place.county || '')}"><input type="hidden" name="place_city" value="${esc(place.city || '')}">${['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].map((u) => `<input type="hidden" name="${u}" value="">`).join('')}<div class="hp" aria-hidden="true"><label>Leave this field empty<input type="text" name="company_website" tabindex="-1" autocomplete="off"></label></div><div data-spam-slot></div>`;
export const fpaForm = ({ tier = '', place = {}, id = 'start', compact } = {}) => `<form class="fpa lensglass" id="${id}" data-form="fpa" data-thanks="${url('/free-practice-analysis/thank-you/')}" action="${url('/free-practice-analysis/thank-you/')}" method="post" novalidate>
  <div class="fpa__top"><p class="fpa__title">Free Practice Analysis</p><p class="fpa__count" aria-live="polite">Step <b data-step-n>1</b> of 2</p></div>
  <div class="fpa__bar" aria-hidden="true"><span data-step-bar></span></div>
  <fieldset class="fpa__step" data-step="1"><legend class="fpa__legend">About you</legend>
    <div class="fpa__grid">${field('first_name', 'First name', { req: true, auto: 'given-name', half: true })}${field('last_name', 'Last name', { req: true, auto: 'family-name', half: true })}${field('email', 'Email', { type: 'email', req: true, auto: 'email' })}${field('phone', 'Phone', { type: 'tel', req: true, auto: 'tel', inputmode: 'tel' })}</div>
    <div class="fld"><label for="f-tier-${id}">Tier you’re curious about</label><select id="f-tier-${id}" name="tier" data-tier-select><option value="">Not sure yet</option>${TIERS.map((t) => `<option value="${t.id}"${tier === t.id ? ' selected' : ''}>${t.name}: $${t.price}/mo</option>`).join('')}<option value="cold-start">Cold start level</option><option value="multi-location">Multi-location level</option></select></div>
    <button type="button" class="btn btn--primary btn--block" data-next>Continue ${icon('arrow')}</button>
  </fieldset>
  <fieldset class="fpa__step" data-step="2" hidden><legend class="fpa__legend">Your practice</legend>
    <div class="fpa__grid">${field('practice_name', 'Practice name', { req: true, auto: 'organization' })}${field('practice_city', 'City', { auto: 'address-level2', half: true })}<div class="fld fld--half"><label for="f-state-${id}">State</label><select id="f-state-${id}" name="practice_state" autocomplete="address-level1">${STATE_OPTS(place.abbr)}</select></div>${field('practice_zip', 'ZIP code', { auto: 'postal-code', half: true, inputmode: 'numeric' })}</div>
    ${chips('locations', 'Locations', [['opening', 'Opening soon'], ['1', 'One'], ['2-3', 'Two or three'], ['4+', 'Four or more']])}
    ${chips('best_time', 'Best time to call', [['morning', 'Morning'], ['midday', 'Midday'], ['afternoon', 'Afternoon']])}
    ${compact ? '' : chips('interests', 'What should we look at?', [['cogs', 'Cost of goods'], ['insurance', 'Insurance billing'], ['lab', 'Lab'], ['staff', 'Staff training'], ['finance', 'Valuation or buy-in'], ['all', 'All of it']], 'checkbox')}
    <div class="fld"><label for="f-msg-${id}">Anything else?</label><textarea id="f-msg-${id}" name="message" rows="3"></textarea></div>
    <div class="fpa__nav"><button type="button" class="btn btn--ghost" data-back>${icon('arrow-l')} Back</button><button type="submit" class="btn btn--primary">Request my analysis ${icon('arrow')}</button></div>
  </fieldset>
  ${hiddenTrack('free-practice-analysis', place)}
  <p class="fpa__note">${icon('lock')} No cost, no obligation. Prefer to talk? <a href="${SITE.tel}" data-track="call_tap" data-loc="form">${SITE.phone}</a></p>
  <p class="form__preview" data-preview-note hidden>Preview build: this form shows the full flow and lands on the thank-you page; submissions are not sent yet.</p>
</form>`;

export const simpleForm = ({ kind, title, fields, submit, thanks, place = {}, extra = '' }) => `<form class="sform lenscard" data-form="${esc(kind)}" data-thanks="${url(thanks)}" action="${url(thanks)}" method="post" novalidate>
  ${title ? `<p class="sform__title">${esc(title)}</p>` : ''}
  <div class="fpa__grid">${fields.map((f) => f.select ? `<div class="fld${f.half ? ' fld--half' : ''}"><label for="f-${f.name}">${esc(f.label)}${f.req ? ' <span aria-hidden="true">*</span>' : ''}</label><select id="f-${f.name}" name="${f.name}"${f.req ? ' required' : ''}>${f.select.map((o) => `<option value="${esc(o === f.select[0] && f.blank ? '' : o)}">${esc(o)}</option>`).join('')}</select><p class="fld__err" data-err></p></div>` : f.area ? `<div class="fld"><label for="f-${f.name}">${esc(f.label)}${f.req ? ' <span aria-hidden="true">*</span>' : ''}</label><textarea id="f-${f.name}" name="${f.name}" rows="${f.rows || 4}"${f.req ? ' required' : ''}></textarea><p class="fld__err" data-err></p></div>` : f.check ? `<div class="fld fld--check"><label><input type="checkbox" name="${f.name}"${f.req ? ' required' : ''}> <span>${esc(f.label)}</span></label><p class="fld__err" data-err></p></div>` : field(f.name, f.label, f)).join('')}</div>
  ${extra}
  <button type="submit" class="btn btn--primary">${esc(submit)} ${icon('arrow')}</button>
  ${hiddenTrack(kind, place)}
  <p class="form__preview" data-preview-note hidden>Preview build: this form lands on its thank-you page; submissions are not sent yet.</p>
</form>`;

// ---------- related links ----------
export const related = (slugs) => `<div class="rel">${slugs.map((s) => {
  const svc = SERVICES.find((x) => x.slug === s);
  if (svc) return `<a class="rel__a" href="${url('/services/' + s + '/')}">${icon(svc.icon)}<span><b>${esc(svc.name)}</b><small>${esc(svc.short)}</small></span>${icon('arrow')}</a>`;
  const map = { 'cold-start': ['/membership/cold-start/', 'seed', 'Cold-start practices', 'Opening a practice from scratch'], 'multi-location': ['/membership/multi-location/', 'building', 'Multi-location owners', 'Two or more locations'], 'vt-cares': ['/vt-cares/', 'heart', 'VT Cares', 'When disaster hits a member'], events: ['/events/', 'calendar', 'Events & Community', 'National, local and Peer2Peer'] };
  const m = map[s]; return m ? `<a class="rel__a" href="${url(m[0])}">${icon(m[1])}<span><b>${esc(m[2])}</b><small>${esc(m[3])}</small></span>${icon('arrow')}</a>` : '';
}).join('')}</div>`;

// ---------- floating objects (front plane) ----------
const floatImg = (name, sizes) => { const v = genInfo(name); const list = v && v.length ? v : [{ w: 450, h: 450, file: `${name}-450.webp` }, { w: 900, h: 900, file: `${name}-900.webp` }]; const s0 = list[0]; return `<img src="${asset('img/gen/' + s0.file)}" srcset="${list.map((x) => `${asset('img/gen/' + x.file)} ${x.w}w`).join(', ')}" sizes="${sizes}" width="${s0.w}" height="${s0.h}" alt="" loading="lazy" decoding="async" data-ai="generated">`; };
export const floatLens = (c = '', depth = 0.18) => `<div class="float float--lens ${c}" data-depth="${depth}" aria-hidden="true">${floatImg('lens-float', '(max-width: 700px) 140px, 260px')}</div>`;
export const floatFrame = (c = '', depth = 0.12) => `<div class="float float--frame ${c}" data-depth="${depth}" aria-hidden="true">${floatImg('frame-float', '(max-width: 700px) 180px, 360px')}</div>`;

export { media };

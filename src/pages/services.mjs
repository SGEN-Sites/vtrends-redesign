// services.mjs: the Services hub (was /solutions, "VT Exclusives") and the ten service pages.
import { esc, url, asset, icon, genImg, confirm, cite } from '../lib/html.mjs';
import { head, ctaPair, pageHero, svcGrid, faq, steps, related, btn, fpaHref, stat, storyCard, divider, floatLens } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE, TIERS, LIVE, STORIES, SRC } from '../content/site.mjs';
import { SERVICES } from '../content/services.mjs';

const ORIGIN = SITE.origin;
const LIVE_SOLUTIONS = [
  ['Insurance Solutions', 'Insurance Billing + Credentialing - VT members using our insurance billing services see an average 20%-30% increase in insurance receivables.', 'insurance-billing-credentialing'],
  ['Financial Services', 'Doctor Buy-In Program, Practice Valuation Team, Practice Sales & Acquisition, Merchant Processing and even Business Insurance, your financial future is covered.', 'practice-valuation'],
  ['Ophthalmic Lab', 'Vision Trends members are eligible to own a share of a private lab, meaning you own your profits and keep your patients happy.', 'vt-lab-solutions'],
  ['Learning Solutions', 'Our 360-degree training standard trains staff and managers quickly and efficiently saving you staffing woes and pricey help wanted ads.', 'staff-training'],
];

const tierCell = (s, t) => {
  if (!s.tiers) return null;
  return s.tiers[t.id];
};

export default function build() {
  const pages = [];

  // ---------------- hub ----------------
  const matrix = `<div class="ttable-wrap" data-focus><table class="ttable ttable--svc">
    <caption class="sr-only">Which services each tier lists on vtrends.us</caption>
    <thead><tr><th scope="col">Service</th>${TIERS.map((t) => `<th scope="col" class="ttable__t ttable__t--${t.id}"><span>${t.name}</span><b>$${t.price}<small>/mo</small></b></th>`).join('')}</tr></thead>
    <tbody>${SERVICES.map((s) => `<tr><th scope="row"><a href="${url('/services/' + s.slug + '/')}">${esc(s.name)}</a></th>${TIERS.map((t) => { const c = tierCell(s, t); return `<td data-l="${t.name}">${c === null ? confirm() : c.length ? `<span class="ttable__yes">${icon('check')}${esc(c[0])}${c.length > 1 ? ` <small>+${c.length - 1} more</small>` : ''}</span>` : `<span class="ttable__no">${icon('dash')}<span class="sr-only">Not listed</span></span>`}</td>`; }).join('')}</tr>`).join('')}</tbody>
  </table><p class="ttable__key">${icon('dash')} = not listed for that tier on vtrends.us. Open items are marked for the client to confirm.</p></div>`;

  pages.push({
    path: '/services/', kind: 'services', og: 'services',
    title: 'Services for Independent Optometry Practices | Vision Trends',
    description: 'Ten Vision Trends services for independent optometrists: insurance billing, VT Lab Solutions, merchant processing, valuation, buy-in financing, bookkeeping, staff training and more.',
    crumbs: [['Services', '/services/']],
    main: pageHero({
      k: 'Services', h: 'The work, <em>not just the discount.</em>', lede: esc(LIVE.solutionsIntro), crumbsList: [['Services', '/services/']], img: 'optical-lab-edger', imgAlt: 'Illustration: a lens edger finishing an eyeglass lens in an optical lab',
    }) + `<section class="band band--white">
      <div class="wrap">
        ${head({ k: 'Four solution families', h: 'In-house solutions, <em>plus 100+ partners.</em>', lede: 'On vtrends.us these were four short cards. Each now opens its own pages.' })}
        <div class="fam">${LIVE_SOLUTIONS.map(([h, p, s], i) => `<a class="fam__c lenscard" href="${url('/services/' + s + '/')}" data-tilt data-sweep style="--i:${i}"><h3>${esc(h)}</h3><p>${esc(p)}</p><span class="svc__more">Learn more ${icon('arrow')}</span></a>`).join('')}</div>
      </div>
    </section>
    ${divider('navy')}<section class="band band--navy svcband">
      ${floatLens('svcband__lens', 0.2)}
      <div class="wrap">${head({ k: 'All ten', h: 'Every service has <em>its own page.</em>', lede: 'What it is, who it is for, what each tier includes, how it works and the questions owners ask.', light: true })}${svcGrid(SERVICES)}</div>
    </section>
    <section class="band band--white" id="by-tier">
      <div class="wrap">${head({ k: 'By tier', h: 'What each tier <em>lists.</em>', lede: 'From the tier lists on vtrends.us. Where a tier does not list a service, ask us: many are available to every member at a cost.' })}${matrix}
      <div class="ctaband lenscard">${head({ h: 'Not sure which services pay off first?', lede: esc(LIVE.fpaP) })}${ctaPair('services-hub')}</div></div>
    </section>`,
  });

  // ---------------- the ten service pages ----------------
  SERVICES.forEach((s, idx) => {
    const p = `/services/${s.slug}/`;
    const story = STORIES[idx % STORIES.length];
    const tierBlock = s.tiers ? `<div class="stiers">${TIERS.map((t) => {
      const items = s.tiers[t.id];
      return `<article class="stier stier--${t.id}${t.id === 'gold' ? ' stier--feat' : ''}" data-tilt data-sweep>
        <header><h3>${t.name}</h3><p class="stier__price">$${t.price}<small>/mo</small></p><p class="stier__fit">${esc(t.fit)}</p></header>
        ${items.length ? `<ul role="list">${items.map((i) => `<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}</ul>` : `<p class="stier__none">${icon('dash')} Not listed for ${t.name} on vtrends.us.</p>`}
        <a class="btn ${t.id === 'gold' ? 'btn--primary' : 'btn--outline'} btn--block btn--sm" href="${esc(fpaHref({ tier: t.id, service: s.slug }))}" data-tier="${t.id}" data-cta="svc-${s.slug}-${t.id}">Choose ${t.name} ${icon('arrow')}</a>
      </article>`;
    }).join('')}</div>${s.tiersNote ? `<p class="stiers__note">${esc(s.tiersNote)}</p>` : ''}${s.tiersConfirm ? `<p class="stiers__note">To confirm: ${confirm(s.tiersConfirm)}</p>` : ''}`
      : `<div class="stiers stiers--open lenscard"><p>${icon('layers')} ${esc(s.name)} is one of Vision Trends’ services, but the tier lists on vtrends.us do not say which tiers include it. ${confirm(s.tiersConfirm)}</p>${s.tiersExtra ? `<p>${esc(s.tiersExtra)}</p>` : ''}<div class="stiers__btns">${TIERS.map((t) => `<a class="btn btn--outline btn--sm" href="${esc(fpaHref({ tier: t.id, service: s.slug }))}" data-tier="${t.id}" data-cta="svc-${s.slug}-${t.id}">Ask about ${t.name}</a>`).join('')}</div></div>`;

    const proofTile = s.proof ? stat({ n: s.proof.n, t: s.proof.t, src: SRC.live, flag: s.proof.flag }) : '';
    const main = pageHero({
      k: esc(s.group), h: esc(s.name), lede: esc(s.lede), crumbsList: [['Services', '/services/'], [s.name, p]], img: s.img, imgAlt: s.imgAlt,
      actions: `<div class="ctas"><a class="btn btn--primary" href="${esc(fpaHref({ service: s.slug }))}" data-cta="svc-hero">Free Practice Analysis ${icon('arrow')}</a><a class="btn btn--ghost btn--light" href="${SITE.tel}" data-track="call_tap" data-loc="svc-hero">${icon('phone')} Call ${SITE.phone}</a></div>`,
      aside: proofTile ? `<div class="phero__proof">${proofTile}</div>` : '',
    }) + `<section class="band band--white svcp">
      <div class="wrap svcp__grid">
        <div class="svcp__what" data-focus>${head({ k: 'What it is', h: `${esc(s.name)}, <em>plainly.</em>` })}${s.what.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
        <aside class="svcp__who lenscard" data-focus><p class="kicker">Who it’s for</p><ul class="ticks" role="list">${s.who.map((w) => `<li>${icon('check')}<span>${esc(w)}</span></li>`).join('')}</ul></aside>
      </div>
    </section>
    <section class="band band--fog band--sheet" id="tiers">
      <div class="wrap">${head({ k: 'By tier', h: 'What each tier <em>includes.</em>', lede: 'Word for word from the tier lists on vtrends.us. Every button opens the Free Practice Analysis with that tier picked.' })}${tierBlock}</div>
    </section>
    <section class="band band--white">
      <div class="wrap">${head({ k: 'How it works', h: 'Three steps, <em>no surprises.</em>' })}${steps(s.how)}</div>
    </section>
    <section class="band band--navy svcproof">
      <div class="wrap svcproof__grid">${head({ k: 'Why trust it', h: 'Built by <em>practice owners.</em>', lede: 'Vision Trends was founded by two optometrists. The founder built a six-location practice before building the alliance.', light: true })}${storyCard(story)}</div>
    </section>
    <section class="band band--white">
      <div class="wrap faqwrap">${head({ k: 'Questions', h: `About ${esc(s.name.toLowerCase().startsWith('vt') ? s.name : s.name.toLowerCase())}.` })}${faq(s.faq, { id: 'svc-faq' })}</div>
    </section>
    <section class="band band--fog">
      <div class="wrap">
        <div class="ctaband lenscard">${head({ k: 'One next step', h: 'See what it would do <em>for your practice.</em>', lede: esc(LIVE.fpaP) })}<div class="ctas"><a class="btn btn--primary" href="${esc(fpaHref({ service: s.slug }))}" data-cta="svc-close">Free Practice Analysis ${icon('arrow')}</a><a class="btn btn--ghost" href="${SITE.tel}" data-track="call_tap" data-loc="svc-close">${icon('phone')} Call ${SITE.phone}</a></div></div>
        <h2 class="h3 rel__h">Related</h2>${related(s.related)}
      </div>
    </section>`;

    pages.push({
      path: p, kind: 'service', og: 'svc-' + s.slug,
      title: `${s.name} | Vision Trends`,
      description: `${s.short} ${s.name} for independent optometry practices, with what each Vision Trends tier includes.`.slice(0, 158),
      crumbs: [['Services', '/services/'], [s.name, p]],
      schema: [{ '@type': 'Service', '@id': ORIGIN + p + '#service', name: s.name, serviceType: s.name, description: s.lede, provider: { '@id': ORIGIN + '/#org' }, areaServed: { '@type': 'Country', name: 'United States' }, audience: { '@type': 'BusinessAudience', name: 'Independent optometry practices' } }, faqLd(s.faq.map((f) => ({ q: f.q, a: f.a })))],
      main,
    });
  });
  return pages;
}

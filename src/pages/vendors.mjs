// vendors.mjs: the vendor directory for practice owners (was /vendor-partners) and vendor recruitment on its own page.
import fs from 'node:fs';
import path from 'node:path';
import { esc, url, asset, icon, confirm, photo } from '../lib/html.mjs';
import { head, ctaPair, pageHero, simpleForm, btn, faq } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE, LIVE } from '../content/site.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const V = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/vendors.json'), 'utf8'));

export default function build() {
  const pages = [];
  const chips = `<div class="vfilter" data-vfilter>
    <label class="vfilter__search"><span class="sr-only">Search vendors</span>${icon('lens')}<input type="search" placeholder="Search ${V.unique} vendors" data-vsearch autocomplete="off"></label>
    <div class="vfilter__chips" role="group" aria-label="Filter by category"><button type="button" class="vchip is-on" data-vcat="all">All</button>${V.categories.map((c) => `<button type="button" class="vchip" data-vcat="${c.slug}">${esc(c.name)} <small>${c.vendors.length}</small></button>`).join('')}</div>
    <p class="vfilter__count" aria-live="polite" data-vcount></p>
  </div>`;
  const dir = V.categories.map((c) => `<section class="vcat" id="${c.slug}" data-vgroup="${c.slug}">
    <h2 class="vcat__h">${esc(c.name)} <span>${c.vendors.length}</span></h2>
    <ul class="vgrid" role="list">${c.vendors.map((v) => `<li class="vtile" data-vname="${esc(v.name.toLowerCase())}"><span class="vtile__logo"><img src="${asset(v.logo)}" alt="${esc(v.name)} logo" width="140" height="70" loading="lazy" decoding="async"></span><span class="vtile__n">${esc(v.name)}</span></li>`).join('')}</ul>
  </section>`).join('');

  pages.push({
    path: '/vendors/', kind: 'vendors', og: 'vendors',
    title: 'Vendor Partner Directory | Vision Trends',
    description: `${V.unique} Vision Trends vendor partners in ${V.categories.length} categories for independent optometry practices: frames, contact lenses, equipment, labs, pharma, EHR and more.`,
    crumbs: [['Vendors', '/vendors/']],
    schema: [{ '@type': 'ItemList', name: 'Vision Trends vendor partners', numberOfItems: V.unique, itemListElement: [...new Set(V.categories.flatMap((c) => c.vendors.map((v) => v.name)))].map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n })) }],
    main: pageHero({ k: 'Vendor directory', h: `${V.unique} partners. <em>Every area of your practice.</em>`, lede: `Vision Trends builds industry partnerships that support every area of the optometric practice. Members choose the programs that fit: ${V.categories.length} categories, from frames and contact lenses to equipment, labs, pharma and software.`, crumbsList: [['Vendors', '/vendors/']], img: 'frames-wall', imgAlt: 'Illustration: a frames wall in an independent optometry practice',
      actions: `<div class="ctas"><a class="btn btn--primary" href="#directory">Browse the directory ${icon('arrowDown')}</a><a class="btn btn--ghost btn--light" href="${url('/vendors/become-a-partner/')}">Are you a vendor? ${icon('arrow')}</a></div>` })
    + `<section class="band band--white" id="directory"><div class="wrap">${chips}<div class="vdir" data-vdir>${dir}</div>
      <p class="vnote">${icon('lock')} Member pricing and program details live in the <a href="${SITE.memberPortal}" target="_blank" rel="noopener">member portal<span class="sr-only"> (opens in a new tab)</span></a>. Logos are the vendors’ own marks, shown as on vtrends.us.</p></div></section>
    <section class="band band--navy"><div class="wrap closer__grid closer__grid--slim">${head({ k: 'For practice owners', h: 'Which programs pay off <em>for you?</em>', lede: 'A Free Practice Analysis compares what you pay today with member pricing.', light: true })}${ctaPair('vendors-close', {}, true)}</div></section>`,
  });

  const FAQ_VEND = [
    { q: 'Who are Vision Trends members?', a: 'Independent practices: 360 optometric practice offices in 32 states in 2023 (Vision Monday).' },
    { q: 'Do members have to use preferred vendors?', a: 'No. We offer our members choice, and members choose the programs that make the most sense for their practice.' },
    { q: 'Can we exhibit at member events?', a: 'National annual events include vendor partners; ask about exhibiting.', c: 'exhibitor packages and fees' },
    { q: 'What does a partnership involve?', a: 'Get in touch and we will see if becoming a preferred Vision Trends vendor partner is the right fit for your organization.', c: 'partnership terms' },
  ];
  pages.push({
    path: '/vendors/become-a-partner/', kind: 'vendors', og: 'partner',
    title: 'Become a Vendor Partner | Vision Trends',
    description: 'Become a preferred Vision Trends vendor partner and reach independent optometry practices across the U.S. Tell us about your company.',
    crumbs: [['Vendors', '/vendors/'], ['Become a vendor partner', '/vendors/become-a-partner/']],
    schema: [faqLd(FAQ_VEND)],
    main: pageHero({ k: 'For vendors', h: `${esc(LIVE.vendorsH1).replace('Partnerships', '<em>Partnerships</em>')}`, lede: esc(LIVE.vendorsP.join(' ')), crumbsList: [['Vendors', '/vendors/'], ['Become a vendor partner', '/vendors/become-a-partner/']], img: 'optical-lab-edger', imgAlt: 'Illustration: a lens edger finishing an eyeglass lens in an optical lab',
      actions: `<div class="ctas"><a class="btn btn--primary" href="#apply">Tell us about your company ${icon('arrowDown')}</a><a class="btn btn--ghost btn--light" href="${SITE.tel}" data-track="call_tap" data-loc="partner-hero">${icon('phone')} Call ${SITE.phone}</a></div>` })
    + `<section class="band band--white"><div class="wrap story-intro">
      <div data-focus>${head({ k: 'Why partner', h: 'Reach the independents, <em>on their terms.</em>', lede: esc(LIVE.vendorsIntro) })}<ul class="ticks" role="list"><li>${icon('check')}<span>360 practice offices in 32 states (Vision Monday, 2023)</span></li><li>${icon('check')}<span>A directory of ${V.unique} partners practice owners actually browse</span></li><li>${icon('check')}<span>National annual events, local market dinners and Peer2Peer meetings</span></li></ul></div>
      <div class="vfacade lenscard" data-video data-vimeo="1152029530">
        <button type="button" class="vfacade__btn" data-video-play aria-label="Play the video: Exhibitor Value (1 min 41 s, Vimeo)">${photo('img/brand/video-exhibitor-value.webp', { alt: '', w: 1280, h: 720 })}<span class="vfacade__play">${icon('play')}</span></button>
        <p class="vfacade__cap"><b>Exhibitor Value</b> · Vision Trends on Vimeo · 1:41</p>
      </div>
    </div></section>
    <section class="band band--navy band--sheet" id="apply"><div class="wrap closer__grid">${head({ k: 'Apply', h: 'Is a partnership <em>the right fit?</em>', lede: 'Tell us what you offer independent practices and how it helps them stay independent.', light: true })}
      ${simpleForm({ kind: 'vendor-partner', title: 'Vendor partnership inquiry', thanks: '/vendors/become-a-partner/thank-you/', submit: 'Send inquiry', fields: [{ name: 'company', label: 'Company', req: true, auto: 'organization' }, { name: 'name', label: 'Your name', req: true, auto: 'name', half: true }, { name: 'title', label: 'Title', auto: 'organization-title', half: true }, { name: 'email', label: 'Email', type: 'email', req: true, auto: 'email', half: true }, { name: 'phone', label: 'Phone', type: 'tel', auto: 'tel', half: true }, { name: 'website', label: 'Website', type: 'url', auto: 'url' }, { name: 'category', label: 'Category', select: ['Choose a category', ...V.categories.map((c) => c.name), 'Other'], blank: true, req: true }, { name: 'offer', label: 'What would you offer Vision Trends members?', area: true, req: true }] })}</div></section>
    <section class="band band--white"><div class="wrap faqwrap">${head({ k: 'Questions', h: 'Vendors <em>ask.</em>' })}${faq(FAQ_VEND, { id: 'vendor-faq' })}</div></section>`,
  });
  pages.push({
    path: '/vendors/become-a-partner/thank-you/', kind: 'thanks', og: 'partner',
    title: 'Thank You for Your Partnership Inquiry | Vision Trends',
    description: 'Your vendor partnership inquiry reached Vision Trends. We will be in touch.',
    crumbs: [['Vendors', '/vendors/'], ['Thank you', '/vendors/become-a-partner/thank-you/']],
    main: `<section class="phero phero--navy thanks" data-hero><div class="phero__bg"><span class="phero__scrim"></span><span class="phero__beam"></span></div><div class="wrap phero__in"><div class="thanks__lens" aria-hidden="true"><span></span></div><p class="kicker">Inquiry received</p><h1 class="h1" data-thanks-h>Thank you. <em>We’ll be in touch.</em></h1><p class="lede">Questions in the meantime? Call <a href="${SITE.tel}" data-track="call_tap" data-loc="partner-thanks">${SITE.phone}</a>.</p><div class="ctas">${btn('Browse the directory', '/vendors/', 'primary')}${btn('Our story', '/our-story/', 'ghost', { cls: 'btn--light' })}</div></div></section>`,
  });
  return pages;
}

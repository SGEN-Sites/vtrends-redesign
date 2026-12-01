// membership.mjs: Membership & Pricing (was /membership), cold-start and multi-location pages.
import { esc, url, icon, confirm, cite, genImg } from '../lib/html.mjs';
import { head, ctaPair, pageHero, tierCards, tierTable, chooser, faq, btn, fpaHref, storyCard, related, statRow, floatLens, divider } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE, TIERS, LIVE, STORIES, EXTRA_LEVELS, SRC } from '../content/site.mjs';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const vendors = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/vendors.json'), 'utf8'));
const cat = (n) => vendors.categories.find((c) => c.name === n) || { vendors: [] };
const ORIGIN = SITE.origin;

const FAQ_MEMBERSHIP = [
  { q: 'What does membership cost?', a: 'Silver is $249 a month, Gold $499 a month and Platinum $749 a month. Additional levels exist for cold-start practices and for owners of several locations.' },
  { q: 'Who can join?', a: 'Independent practices. Vision Trends has described its membership as open to independent optometrists, opticians and ophthalmologists throughout the U.S. (Vision Monday, Feb 2023).' },
  { q: 'Is there a contract or a minimum term?', a: 'Ask us for the current membership agreement.', c: 'term and minimum commitment' },
  { q: 'How do I cancel?', a: 'Ask us for the current terms.', c: 'cancellation notice' },
  { q: 'How are rebates paid?', a: 'Rebates grow with your tier: Basic, Enhanced, then Total.', c: 'how and when rebates are paid' },
  { q: 'Can I change tiers later?', a: 'Tell us when your practice changes and we will look at it together.', c: 'how tier changes work' },
  { q: 'Do I keep my own name and brand?', a: 'Yes. There are no franchise royalty fees and no brand requirements. You are your own doctor and an entrepreneur; we help you stay that way.' },
];
const DEFS = [
  ['Exclusive Negotiated Discounts', 'Member pricing negotiated with Vision Trends’ vendor partners. Every tier has it.'],
  ['Basic, Enhanced and Total Rebates', 'Rebates from vendor programs, growing with your tier.', 'what each level means in practice'],
  ['VT Lab Solutions rebate', 'A rebate on work sent to VT Lab Solutions: 5%, 7% or 10% by tier.'],
  ['Access to Lab Ownership', 'Gold members can own a share of the private lab behind VT Lab Solutions.', 'share structure and terms'],
  ['Annual Meeting Reimbursement', 'Vision Trends pays back part of your cost of attending the annual meeting: 25%, 50% or all of it, by tier.', 'which costs count'],
  ['Annual or Semi-Annual Practice Review', 'A sit-down review of your practice with Vision Trends: once a year at Silver and Gold, twice a year at Platinum.'],
];

export default function build() {
  const pages = [];
  const membershipSchema = { '@type': 'Service', '@id': ORIGIN + '/membership/#service', name: 'Vision Trends membership', serviceType: 'Doctor alliance membership for independent optometry practices', provider: { '@id': ORIGIN + '/#org' }, areaServed: { '@type': 'Country', name: 'United States' },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Membership tiers', itemListElement: TIERS.map((t) => ({ '@type': 'Offer', name: `${t.name} membership`, description: `${t.fit}. ${t.headline}.`, price: t.price, priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: t.price, priceCurrency: 'USD', unitText: 'MONTH', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } }, url: ORIGIN + '/free-practice-analysis/?tier=' + t.id })) } };

  pages.push({
    path: '/membership/', kind: 'membership', og: 'membership',
    title: 'Membership & Pricing | Vision Trends',
    description: 'Vision Trends membership for independent optometrists: Silver $249, Gold $499, Platinum $749 a month. Every benefit side by side, plus cold-start and multi-location levels.',
    crumbs: [['Membership & Pricing', '/membership/']],
    schema: [membershipSchema, faqLd(FAQ_MEMBERSHIP)],
    main: pageHero({ k: 'Membership & Pricing', h: 'Our Membership <em>Fits Your Needs</em>', lede: esc(LIVE.membershipIntro.join(' ')), crumbsList: [['Membership & Pricing', '/membership/']], img: 'exam-room-window', imgAlt: 'Illustration: a calm, daylit optometry exam room',
      actions: `<div class="ctas"><a class="btn btn--primary" href="#tiers">See the three tiers ${icon('arrowDown')}</a><a class="btn btn--ghost btn--light" href="${SITE.tel}" data-track="call_tap" data-loc="membership-hero">${icon('phone')} Call ${SITE.phone}</a></div>`,
      aside: `<ul class="phero__chips" role="list"><li><b>$249</b> Silver</li><li><b>$499</b> Gold</li><li><b>$749</b> Platinum</li></ul>` })
    + `<section class="band band--navy band--sheet tierband" id="tiers">
      ${floatLens('tierband__lens', 0.2)}
      <div class="wrap">${head({ k: 'We have membership options for every stage of your practice', h: 'Three tiers. <em>Every benefit listed.</em>', lede: 'Each tier’s list is word for word from vtrends.us. Every tier has its own button: it opens the Free Practice Analysis with that tier already picked.', light: true, center: true })}${tierCards()}</div>
    </section>
    <section class="band band--white" id="compare">
      <div class="wrap">${head({ k: 'Side by side', h: 'Every benefit, <em>tier by tier.</em>' })}${tierTable()}</div>
    </section>
    <section class="band band--fog band--sheet" id="fit">
      <div class="wrap">${head({ k: 'Which tier fits you?', h: 'Better one, <em>or two?</em>', lede: 'Three dials: practice size, locations and what you need most.', center: true })}${chooser()}</div>
    </section>
    <section class="band band--white" id="means">
      <div class="wrap means">
        <div>${head({ k: 'Membership Means:', h: 'What every member <em>gets.</em>' })}<ul class="ticks ticks--lg" role="list">${LIVE.membershipMeans.map((m) => `<li data-focus>${icon('check')}<span>${esc(m)}</span></li>`).join('')}</ul></div>
        <aside class="means__royalty lensglass lensglass--navy" data-tilt><p class="means__big">And perhaps, most important:</p><p class="means__no">${esc(LIVE.noRoyalty)}</p><p class="means__own">${esc(LIVE.ownDoctor)}</p></aside>
      </div>
    </section>
    <section class="band band--fog" id="definitions">
      <div class="wrap">${head({ k: 'Plain English', h: 'What the tier words <em>mean.</em>', lede: 'The definitions we can give today, and the ones Vision Trends will confirm before launch.' })}
      <dl class="defs">${DEFS.map(([t, d, c]) => `<div class="defs__i lenscard" data-focus><dt>${esc(t)}</dt><dd>${esc(d)}${c ? ' ' + confirm(c) : ''}</dd></div>`).join('')}</dl></div>
    </section>
    <section class="band band--white" id="levels">
      <div class="wrap">${head({ k: 'Additional levels', h: 'Opening a practice, <em>or running several?</em>', lede: esc(EXTRA_LEVELS) })}
      <div class="duo">
        <a class="duo__c lenscard" href="${url('/membership/cold-start/')}" data-tilt data-sweep>${icon('seed')}<h3>Cold-start practices</h3><p>For owners building a practice from scratch: equipment, frames, credentialing and the books, from the first lease to the first patient.</p><span class="svc__more">See the cold-start level ${icon('arrow')}</span></a>
        <a class="duo__c lenscard" href="${url('/membership/multi-location/')}" data-tilt data-sweep>${icon('building')}<h3>Multi-location owners</h3><p>For owners of two or more locations. Our founder built six; we know what changes when you add a door.</p><span class="svc__more">See the multi-location level ${icon('arrow')}</span></a>
      </div></div>
    </section>
    <section class="band band--white">
      <div class="wrap faqwrap">${head({ k: 'Questions', h: 'Term, cancellation, <em>eligibility, rebates.</em>' })}${faq(FAQ_MEMBERSHIP, { id: 'membership-faq' })}</div>
    </section>
    <section class="band band--navy">
      <div class="wrap closer__grid closer__grid--slim">${head({ k: 'One next step', h: LIVE.fpaH.replace('All the Difference', '<em>All the Difference</em>'), lede: esc(LIVE.fpaP), light: true })}${ctaPair('membership-close', {}, true)}</div>
    </section>`,
  });

  // ---------------- cold start ----------------
  const FAQ_COLD = [
    { q: 'Is there a membership level for a practice that is not open yet?', a: 'Yes. Vision Trends offers an additional membership level for independent practice owners building a cold start practice.' },
    { q: 'What does the cold-start level cost?', a: 'Ask us for the current price.', c: 'cold-start level name, price and what it includes' },
    { q: 'Which partners help with the build-out?', a: `The vendor directory lists ${cat('Real Estate & Store Design').vendors.map((v) => v.name).join(' and ')} under Real Estate & Store Design, and ${cat('Equipment').vendors.length} equipment partners.` },
    { q: 'Can you get me credentialed before I open?', a: 'Insurance Credentialing Services are part of every tier.', c: 'credentialing timeline for a new practice' },
    { q: 'Who finances a new practice?', a: 'Lenders in the vendor directory include Stearns Bank and Oakmont Capital Services.' },
  ];
  const coldSteps = [
    ['Site and design', 'Real estate and store design partners', '/vendors/#real-estate-and-store-design'],
    ['Equipment', `${cat('Equipment').vendors.length} equipment partners at member pricing`, '/vendors/#equipment'],
    ['Frames on the wall', `${cat('Frames & Sunwear').vendors.length} frames and sunwear partners`, '/vendors/#frames-and-sunwear'],
    ['Insurance panels', 'Credentialing with the plans you will take', '/services/insurance-billing-credentialing/'],
    ['Payments and books', 'Card processing and bookkeeping from day one', '/services/merchant-processing/'],
    ['Your first team', '360-degree training for every new hire', '/services/staff-training/'],
  ];
  pages.push({
    path: '/membership/cold-start/', kind: 'membership', og: 'cold-start',
    title: 'Cold-Start Optometry Practices | Vision Trends',
    description: 'Opening an independent optometry practice from scratch? Vision Trends has a cold-start membership level: vendor programs, credentialing, card processing, books and training.',
    crumbs: [['Membership & Pricing', '/membership/'], ['Cold-start practices', '/membership/cold-start/']],
    schema: [faqLd(FAQ_COLD)],
    main: pageHero({ k: 'Cold-start practices', h: 'Open independent. <em>Stay independent.</em>', lede: 'Plus, Vision Trends offers additional membership levels for independent practice owners building a cold start practice. Here is what the alliance brings before your first patient walks in.', crumbsList: [['Membership & Pricing', '/membership/'], ['Cold-start practices', '/membership/cold-start/']], img: 'practice-exterior', imgAlt: 'Illustration: an independent optometry practice building at dusk',
      actions: `<div class="ctas"><a class="btn btn--primary" href="${esc(fpaHref({ tier: 'cold-start' }))}" data-tier="cold-start" data-cta="cold-hero">Talk about your opening ${icon('arrow')}</a><a class="btn btn--ghost btn--light" href="${SITE.tel}" data-track="call_tap" data-loc="cold-hero">${icon('phone')} Call ${SITE.phone}</a></div>` })
    + `<section class="band band--white">
      <div class="wrap svcp__grid">
        <div data-focus>${head({ k: 'Who it’s for', h: 'Doctors building a practice <em>from the first lease.</em>' })}<p>A cold start is the hardest way into ownership and the most independent one. Every decision is yours: the location, the equipment, the frames, the plans you take, the people you hire.</p><p>Vision Trends was built by an owner who opened six locations. The cold-start level puts that experience, and 100+ vendor partners, behind your opening.</p></div>
        <aside class="lenscard svcp__who"><p class="kicker">The cold-start level</p><p>Name, price and inclusions ${confirm()}</p><p class="small">Until then, every cold-start conversation starts with a Free Practice Analysis of your plan.</p></aside>
      </div>
    </section>
    <section class="band band--navy band--sheet">
      <div class="wrap">${head({ k: 'From lease to first patient', h: 'Six things to get right, <em>and who helps.</em>', light: true })}
      <ol class="openlist" role="list">${coldSteps.map(([t, d, h], i) => `<li class="openlist__i lensglass" data-focus style="--i:${i}"><span class="openlist__n">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p><a href="${url(h)}">See how ${icon('arrow')}</a></li>`).join('')}</ol></div>
    </section>
    <section class="band band--white"><div class="wrap faqwrap">${head({ k: 'Questions', h: 'Opening <em>questions.</em>' })}${faq(FAQ_COLD, { id: 'cold-faq' })}</div></section>
    <section class="band band--fog"><div class="wrap"><div class="ctaband lenscard">${head({ k: 'One next step', h: 'Bring us your plan.', lede: 'A Free Practice Analysis works for a practice that does not exist yet: we look at the plan with you.' })}<div class="ctas"><a class="btn btn--primary" href="${esc(fpaHref({ tier: 'cold-start' }))}" data-tier="cold-start" data-cta="cold-close">Free Practice Analysis ${icon('arrow')}</a><a class="btn btn--ghost" href="${SITE.tel}" data-track="call_tap" data-loc="cold-close">${icon('phone')} Call ${SITE.phone}</a></div></div>${related(['multi-location', 'insurance-billing-credentialing', 'vendor-savings-analytics'])}</div></section>`,
  });

  // ---------------- multi-location ----------------
  const FAQ_MULTI = [
    { q: 'Is there a membership level for owners of several locations?', a: 'Yes. Vision Trends offers an additional membership level for independent practice owners owning multiple locations.' },
    { q: 'How is it priced?', a: 'Ask us for the current price.', c: 'multi-location level name, price and per-location terms' },
    { q: 'Can every location use the vendor programs?', a: 'Exclusive Negotiated Discounts are part of every tier.', c: 'how discounts apply across locations' },
    { q: 'Can you train staff across all our locations?', a: 'Our 360-degree training standard trains staff and managers quickly and efficiently; the online staff training program was designed to cross-train all employees.' },
    { q: 'Who on the team has run several locations?', a: 'Our founder, Dr. Michael Toups, built a 6 location practice in the North Houston area for over 30 years.' },
  ];
  const multi = [
    ['One view of the numbers', 'Fractional Accounting Services and Bookkeeping Services keep every location on the same books.', '/services/bookkeeping-fractional-accounting/', 'ledger'],
    ['Insurance across locations', 'Billing and credentialing for every doctor at every door.', '/services/insurance-billing-credentialing/', 'receipt'],
    ['The same standard everywhere', 'Cross-train staff so any team member can cover any location.', '/services/staff-training/', 'people'],
    ['Partners at each location', 'The Doctor Buy-In Program turns associates into owners.', '/services/doctor-buy-in-financing/', 'key'],
    ['Know what it is worth', 'Practice Valuation Services, listed with Platinum.', '/services/practice-valuation/', 'scale'],
    ['Twice-a-year review', 'Platinum includes a Semi-Annual Practice Review.', '/membership/#compare', 'eye'],
  ];
  pages.push({
    path: '/membership/multi-location/', kind: 'membership', og: 'multi-location',
    title: 'Multi-Location Optometry Practices | Vision Trends',
    description: 'For independent owners of two or more optometry locations: a Vision Trends membership level built by a founder who ran six. Books, billing, training and buy-ins across locations.',
    crumbs: [['Membership & Pricing', '/membership/'], ['Multi-location owners', '/membership/multi-location/']],
    schema: [faqLd(FAQ_MULTI)],
    main: pageHero({ k: 'Multi-location owners', h: 'Six locations taught us <em>what changes.</em>', lede: 'Plus, Vision Trends offers additional membership levels for independent practice owners owning multiple locations. Our founder built a 6 location practice in the North Houston area for over 30 years.', crumbsList: [['Membership & Pricing', '/membership/'], ['Multi-location owners', '/membership/multi-location/']], img: 'frames-wall', imgAlt: 'Illustration: a frames wall in an independent optometry practice',
      actions: `<div class="ctas"><a class="btn btn--primary" href="${esc(fpaHref({ tier: 'multi-location' }))}" data-tier="multi-location" data-cta="multi-hero">Talk about your locations ${icon('arrow')}</a><a class="btn btn--ghost btn--light" href="${SITE.tel}" data-track="call_tap" data-loc="multi-hero">${icon('phone')} Call ${SITE.phone}</a></div>` })
    + `<section class="band band--white">
      <div class="wrap">${head({ k: 'What matters at scale', h: 'Every door adds <em>complexity.</em>', lede: 'These are the services owners of several locations lean on most.' })}
      <div class="multi">${multi.map(([t, d, h, ic], i) => `<a class="multi__c lenscard" href="${url(h)}" data-tilt data-sweep style="--i:${i}">${icon(ic)}<h3>${esc(t)}</h3><p>${esc(d)}</p><span class="svc__more">Learn more ${icon('arrow')}</span></a>`).join('')}</div></div>
    </section>
    <section class="band band--navy band--sheet">
      <div class="wrap svcp__grid">${head({ k: 'The multi-location level', h: 'Priced for <em>more than one door.</em>', lede: 'The level’s name, price and per-location terms are being confirmed with Vision Trends.', light: true })}<div class="lensglass multi__note"><p>${confirm('level name, price and inclusions')}</p><p>Platinum, the tier for high volume practices, lists the services most multi-location owners use: fractional accounting, practice valuation, buy-in financing and a semi-annual review.</p>${btn('See Platinum', '/membership/#tier-platinum', 'primary', { cta: 'multi-platinum' })}</div></div>
    </section>
    <section class="band band--white"><div class="wrap faqwrap">${head({ k: 'Questions', h: 'Owners of several <em>locations ask.</em>' })}${faq(FAQ_MULTI, { id: 'multi-faq' })}</div></section>
    <section class="band band--fog"><div class="wrap"><div class="ctaband lenscard">${head({ k: 'One next step', h: 'Bring every location <em>into focus.</em>', lede: esc(LIVE.fpaP) })}<div class="ctas"><a class="btn btn--primary" href="${esc(fpaHref({ tier: 'multi-location' }))}" data-tier="multi-location" data-cta="multi-close">Free Practice Analysis ${icon('arrow')}</a><a class="btn btn--ghost" href="${SITE.tel}" data-track="call_tap" data-loc="multi-close">${icon('phone')} Call ${SITE.phone}</a></div></div>${related(['cold-start', 'bookkeeping-fractional-accounting', 'doctor-buy-in-financing'])}</div></section>`,
  });
  return pages;
}

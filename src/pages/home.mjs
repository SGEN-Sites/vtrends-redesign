// home.mjs: the story-led front door.
import { esc, url, asset, icon, genImg, genInfo, photo, confirm, cite } from '../lib/html.mjs';
import { head, ctaPair, collage, statRow, tierCards, chooser, svcGrid, storyGrid, mapSection, eventCards, logoMarquee, faq, fpaForm, divider, episodeCard, floatLens, floatFrame, btn, fpaHref } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE, LIVE, PRESS, FAQ_HOME, PODCAST, SRC } from '../content/site.mjs';
import { SERVICES } from '../content/services.mjs';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const vendors = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/vendors.json'), 'utf8'));
const cmp = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/compare.json'), 'utf8')).rows.filter((r) => r.source && r.source.url);
const cmpN = cmp.length, cmpBig = cmp.filter((r) => ['lens maker', 'vision benefits company'].includes(r.ownerType)).length;
const uniq = []; const seen = new Set();
for (const c of vendors.categories) for (const v of c.vendors) if (!seen.has(v.name)) { seen.add(v.name); uniq.push(v); }
// lead the wall with names doctors recognise from the live home page's own logo strip, then the rest
const lead = ['ABB Optical Group', 'Alcon', 'CooperVision', 'GSRX', 'Luxottica', 'ZEISS', 'VSP Vision', 'Johnson & Johnson', 'B+L', 'Topcon Healthcare', 'Marchon', 'Kering Eyewear', 'Eyefinity', 'Neurolens', 'Safilo'];
const wall = [...lead.map((n) => uniq.find((v) => v.name === n)).filter(Boolean), ...uniq.filter((v) => !lead.includes(v.name))];

export default function build() {
  const founders = PODCAST.episodes.find((e) => e.founders);
  const hero = `<section class="hero" data-hero>
  <div class="wrap hero__in">
    <div class="hero__copy">
      <p class="kicker">The doctor alliance for independent optometrists</p>
      <h1 class="snellen" data-snellen aria-label="Built by independents, for independents.">
        <span class="snellen__l" data-acuity="20/200">Built by</span>
        <span class="snellen__l" data-acuity="20/70">independents,</span>
        <span class="snellen__l" data-acuity="20/40">for independents.</span>
      </h1>
      <p class="lede hero__lede">100+ vendor partners, in-house insurance billing and credentialing, a lab you can own a share of, and a team in The Woodlands, Texas that does the work, not just the discount.</p>
      ${ctaPair('hero')}
      <ul class="hero__chips" role="list"><li>${icon('calendar')} Since 2007</li><li>${icon('handshake')} 100+ vendor partners</li><li>${icon('map')} 360 offices in 32 states (2023)</li></ul>
    </div>
    ${collage()}
  </div>
  <div class="snellen__loupe" data-loupe aria-hidden="true"></div>
</section>`;

  const OWN = [['lens', 'A lens maker', 'also sells you the lenses and frames'], ['shield', 'A vision benefits company', 'also sets your reimbursements'], ['chart', 'An investment firm', 'also wants its return']];
  const ownHead = (center) => head({ k: 'Who owns your alliance?', h: 'Half answer to a lens maker or a vision plan. <em>Ours answers to you.</em>', lede: `Of the ${cmpN} alliances and buying groups we could trace to a published source, ${cmpBig} now belong to EssilorLuxottica or VSP Vision. Vision Trends belongs to none of them: two optometrists founded it in 2007, and it is still privately owned and run from The Woodlands, Texas.`, center });
  const ownCta = (c = '') => `<p class="own__more${c}">${btn('See the sourced comparison', '/compare/', 'outline', { cta: 'home-owners' })}</p>`;
  const ownersSection = (v) => {
    if (v === 'a') return `<section class="band band--fog own own--a" id="owners"><div class="wrap own-a">
      <div class="own-a__copy">${ownHead()}${ownCta()}</div>
      <ol class="own-a__chart" role="list">${OWN.map(([ic, t, d], i) => `<li class="own-a__row" style="--i:${i}"><span class="own-a__ico">${icon(ic)}</span><span class="own-a__txt"><s>${t}</s><small>${d}</small></span></li>`).join('')}
        <li class="own-a__row own-a__row--sharp"><span class="own-a__ico">${icon('eye')}</span><span class="own-a__txt"><b>Optometrists</b><small>${esc(LIVE.ownDoctor)}</small></span><span class="own-a__tag">Vision Trends</span></li></ol>
    </div></section>`;
    if (v === 'b') return `<section class="band band--fog own own--b" id="owners"><div class="wrap">
      ${ownHead(true)}
      <ul class="own-b" role="list">${OWN.map(([ic, t, d], i) => `<li class="own-b__item" style="--i:${i}"><span class="own-b__dia" aria-hidden="true"><span>${icon(ic)}</span></span><s class="own-b__t">${t}</s><span class="own-b__d">${d}</span></li>`).join('')}
        <li class="own-b__item own-b__item--main"><span class="own-b__dia" aria-hidden="true"><span>${icon('eye')}<b>Optometrists</b></span></span><span class="own-b__t">Vision Trends</span><span class="own-b__d">${esc(LIVE.ownDoctor)}</span></li></ul>
      ${ownCta(' center')}
    </div></section>`;
    return `<section class="band band--fog band--sheet own" id="owners">
  <div class="wrap own__in">
    ${ownHead()}
    <div class="own__grid" data-focus-rows>
      ${OWN.map(([ic, t, d]) => `<div class="own__c own__c--blur"><span class="own__ico">${icon(ic)}</span><p class="own__t">${t}</p><p class="own__d">${d}</p></div>`).join('')}
      <div class="own__c own__c--sharp"><span class="own__ico">${icon('eye')}</span><p class="own__t">Optometrists</p><p class="own__d">${esc(LIVE.ownDoctor)}</p></div>
    </div>
    ${ownCta()}
  </div>
</section>`;
  };
  const owners = ownersSection('current');

  const who = `<section class="band band--white who" id="who">
  <div class="wrap who__grid">
    <div class="who__copy">
      ${head({ k: 'Membership Means Everything', h: 'A business partner for the practice <em>you</em> built.', lede: esc(LIVE.homeIntro) })}
      <ul class="ticks" role="list">${LIVE.homeList.map((l) => `<li data-focus>${icon('check')}<span>${esc(l)}</span></li>`).join('')}</ul>
      <p class="who__next">${esc(LIVE.homeNext)}</p>
      ${ctaPair('who')}
    </div>
    <div class="who__pillars">
      <p class="who__means">${esc(LIVE.means)}</p>
      ${LIVE.pillars.map((p, i) => `<article class="pillar lenscard" data-tilt data-sweep style="--i:${i}"><span class="pillar__n">0${i + 1}</span><h3>${esc(p.h)}</h3><p>${esc(p.p)}</p></article>`).join('')}
    </div>
  </div>
</section>`;

  const services = `<section class="band band--fog svcband" id="services">
  ${floatFrame('svcband__frame', 0.14)}
  <div class="wrap">
    ${head({ k: 'Services', h: 'The work, <em>not just the discount.</em>', lede: esc(LIVE.solutionsIntro) })}
    ${svcGrid(SERVICES)}
    <p class="svcband__all">${btn('Explore all ten services', '/services/', 'outline', { cta: 'home-services' })}</p>
  </div>
</section>`;

  const trust = `<section class="band band--white trust" id="founder">
  <div class="wrap trust__grid">
    <div class="trust__media" data-depth="0.06">
      <div class="trust__lens">${photo('img/team/michael-toups-480.webp', { alt: 'Dr. Michael Toups, founder and president of Vision Trends', w: 480, h: 480, srcset: `${asset('img/team/michael-toups-240.webp')} 240w, ${asset('img/team/michael-toups-480.webp')} 480w`, sizes: '(max-width: 800px) 70vw, 400px' })}</div>
      <span class="trust__ring" aria-hidden="true"></span>
    </div>
    <div class="trust__copy">
      ${head({ k: 'Built from the owner’s chair', h: 'Thirty years of running practices, <em>then an alliance.</em>', lede: 'Dr. Michael Toups built a 6 location practice in the North Houston area for over 30 years. In 2007 he and his long-time friend Dr. Douglas Inns founded Vision Trends “to protect the success of independent optometry, first and foremost.”' })}
      <blockquote class="pull"><p>“${esc(PRESS[0].q)}”</p><footer>${esc(PRESS[0].who)}, ${cite(SRC.vm)}</footer></blockquote>
      <p class="trust__links">${btn('Read our story', '/our-story/', 'outline', { cta: 'home-story' })} <a class="link" href="${url('/resources/podcast/' + founders.slug + '/')}">${icon('mic')} Hear the founders on the podcast</a></p>
    </div>
  </div>
  <div class="wrap">${statRow(['vendors', 'offices', 'founded', 'royalty'])}</div>
</section>`;

  const tiers = `<section class="band band--fog band--sheet tierband" id="membership">
  <div class="wrap">
    ${head({ k: 'Membership & Pricing', h: 'Better one, <em>or two?</em>', lede: 'Three questions, like a phoropter: turn the dials and the right tier clicks into focus. Or go straight to the tiers below; every one has its own button.', center: true })}
    ${chooser()}
    ${tierCards()}
    <p class="tierband__table">${btn('Compare every benefit side by side', '/membership/#compare', 'outline', { cta: 'home-tiers-table' })}</p>
  </div>
</section>`;

  const proof = `<section class="band band--white proof" id="stories">
  <div class="wrap">
    ${head({ k: 'Member stories', h: 'In members’ <em>own words.</em>', lede: 'What doctors said about Vision Trends on vtrends.us, word for word.' })}
    ${storyGrid()}
    <p class="proof__more">${btn('All member stories', '/member-stories/', 'outline', { cta: 'home-stories' })}</p>
  </div>
</section>`;

  const map = `<section class="band band--fog mapband" id="independents">
  <div class="wrap mapband__grid">
    <div class="mapband__copy">
      ${head({ k: 'The map of independents', h: '360 offices. 32 states. <em>One home.</em>', lede: 'Vision Trends served 360 optometric practice offices in 32 states in 2023, all run from The Woodlands, Texas. Every state, county and city gets its own page with the local numbers that matter to a practice owner.' })}
      <p>${btn('Open the national directory', '/optometry-practice-management/', 'primary', { cta: 'home-map' })}</p>
    </div>
    ${mapSection({ id: 'home-map' })}
  </div>
</section>`;

  const community = `<section class="band band--white community" id="community">
  <div class="wrap">
    ${head({ k: 'Events & community', h: 'Owners helping <em>owners.</em>', lede: esc(LIVE.pillars[3].p) })}
    ${eventCards()}
    <div class="community__duo">
      <article class="podfeat lenscard" data-tilt>
        <p class="kicker">${icon('mic')} No Fear, No Limits</p>
        <h3>Dr. Richard Kattouf interviews the founders</h3>
        <p>${esc(founders.notes)}</p>
        <p><a class="btn btn--primary btn--sm" href="${url('/resources/podcast/' + founders.slug + '/')}">Listen (${founders.min} min) ${icon('arrow')}</a></p>
      </article>
      <article class="caresfeat lenscard" data-tilt>
        <p class="kicker">${icon('heart')} VT Cares</p>
        <h3>When disaster hits a member, the alliance shows up.</h3>
        <p>After the 2017 hurricanes hit member practices, Vision Trends created VT Cares to help members hurt by natural disasters.</p>
        <p><a class="btn btn--outline btn--sm" href="${url('/vt-cares/')}">About VT Cares ${icon('arrow')}</a></p>
      </article>
    </div>
  </div>
</section>`;

  const partners = `<section class="band band--fog partners" id="partners">
  <div class="wrap">${head({ k: 'Industry partnerships', h: 'Industry Partnerships For Every Area Of <em>Your Practice.</em>', lede: `${vendors.unique} vendor partners in ${vendors.categories.length} categories, from frames and contact lenses to equipment, labs, pharma and software.`, center: true })}</div>
  ${logoMarquee(wall, 30)}
  <div class="wrap partners__cta">${btn('View Our Full Vendor Partner List', '/vendors/', 'outline', { cta: 'home-vendors' })}</div>
</section>`;

  const faqs = `<section class="band band--white" id="questions">
  <div class="wrap faqwrap">
    ${head({ k: 'Questions', h: 'Straight <em>answers.</em>' })}
    ${faq(FAQ_HOME, { id: 'home-faq' })}
  </div>
</section>`;

  const close = `<section class="band band--navy closer" id="analysis">
  <div class="wrap closer__grid">
    <div class="closer__copy">
      ${head({ k: 'Free Practice Analysis', h: esc(LIVE.fpaH).replace('All the Difference', '<em>All the Difference</em>'), lede: esc(LIVE.fpaP), light: true })}
      <ol class="closer__steps" role="list"><li><b>1</b> Tell us about you and your practice (two short steps).</li><li><b>2</b> We look at where the money goes today.</li><li><b>3</b> You see where we can make instant impacts, and decide.</li></ol>
      <p class="closer__line">${esc(LIVE.closingHome)}</p>
    </div>
    ${fpaForm({ id: 'start' })}
  </div>
</section>`;

  const optbar = (v) => `<div class="optbar"><div class="wrap optbar__in"><p><b>Layout option ${v.toUpperCase()}</b> for “Who owns your alliance?”</p><p class="optbar__links"><a href="#owners">Jump to the section</a>${v === 'a' ? `<a href="${url('/options/owners-b/')}#owners">Option B</a>` : `<a href="${url('/options/owners-a/')}#owners">Option A</a>`}<a href="${url('/')}#owners">Current</a></p></div></div>`;
  const options = ['a', 'b'].map((v) => ({
    path: `/options/owners-${v}/`, canonicalPath: '/', kind: 'home', og: 'home',
    title: `Layout Option ${v.toUpperCase()}: Who Owns Your Alliance? | Vision Trends`,
    description: `Review page: layout option ${v.toUpperCase()} for the “Who owns your alliance?” section of the Vision Trends home page, shown in context.`,
    main: optbar(v) + hero + ownersSection(v) + who + services + trust + tiers + proof + map + community + partners + faqs + close,
  }));
  return [...options, {
    path: '/', kind: 'home', og: 'home', splash: true,
    title: 'Doctor Alliance for Independent Optometrists | Vision Trends',
    description: 'Vision Trends is the doctor alliance for independent optometrists: 100+ vendor partners, insurance billing, a lab you can own a share of. Silver, Gold and Platinum from $249/mo.',
    preload: `<link rel="preload" as="image" imagesrcset="${asset('img/events/event-2-cine-800.webp')} 800w, ${asset('img/events/event-2-cine-1440.webp')} 1440w" imagesizes="(max-width: 1000px) 60vw, 420px">`,
    schema: [faqLd(FAQ_HOME)],
    main: hero + owners + who + services + trust + tiers + proof + map + community + partners + faqs + close,
  }];
}

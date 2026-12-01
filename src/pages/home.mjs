// home.mjs: the story-led front door.
import { esc, url, asset, icon, genImg, genInfo, photo, confirm, cite } from '../lib/html.mjs';
import { head, ctaPair, statRow, tierCards, chooser, svcGrid, storyGrid, mapSection, eventCards, logoMarquee, faq, fpaForm, divider, episodeCard, floatLens, floatFrame, btn, fpaHref } from '../lib/parts.mjs';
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
  const hero = `<section class="hero" data-hero data-lens-hero>
  <div class="hero__bg">
    <picture class="hero__pic"><source media="(max-width: 700px)" srcset="${asset('img/gen/hero-exam-lane-phone-800.webp')} 800w, ${asset('img/gen/hero-exam-lane-phone-1075.webp')} 1075w" sizes="100vw" width="800" height="1000">${genImg('hero-exam-lane', { alt: 'Illustration: a phoropter in a daylit optometry exam lane', eager: true, widths: [960, 1600, 2400], pick: 1600, ratio: 21 / 9, c: 'hero__img' })}</picture>
    <video class="hero__video" data-hero-video muted playsinline loop preload="none" aria-hidden="true" data-src-wide="${asset('video/hero-loop-1600.mp4')}" data-src-narrow="${asset('video/hero-loop-960.mp4')}"></video>
    <canvas class="hero__gl" data-gl aria-hidden="true"></canvas>
    <span class="hero__scrim"></span><span class="hero__beam"></span><span class="hero__flare"></span>
  </div>
  <div class="wrap hero__in">
    <div class="hero__copy">
      <p class="kicker kicker--lens">The doctor alliance for independent optometrists</p>
      <h1 class="snellen" data-snellen aria-label="Built by independents, for independents.">
        <span class="snellen__l" data-acuity="20/200">Built by</span>
        <span class="snellen__l" data-acuity="20/70">independents,</span>
        <span class="snellen__l" data-acuity="20/40">for independents.</span>
      </h1>
      <p class="lede hero__lede">100+ vendor partners, in-house insurance billing and credentialing, a lab you can own a share of, and a team in The Woodlands, Texas that does the work, not just the discount.</p>
      ${ctaPair('hero', {}, true)}
      <ul class="hero__chips" role="list"><li>${icon('calendar')} Since 2007</li><li>${icon('handshake')} 100+ vendor partners</li><li>${icon('map')} 360 offices in 32 states (2023)</li><li>${icon('shield')} No franchise royalties</li></ul>
    </div>
    <aside class="hero__plate lensglass" aria-label="Who owns Vision Trends">
      <p class="hero__plate-k">Who owns your alliance?</p>
      <p class="hero__plate-h">Optometrists.</p>
      <p class="hero__plate-p">Founded by Dr. Michael Toups and Dr. Douglas Inns in 2007. Not a lens maker, not a vision plan, not private equity.</p>
      <a class="hero__plate-a" href="${url('/compare/')}">Compare alliances ${icon('arrow')}</a>
    </aside>
  </div>
  <div class="snellen__loupe" data-loupe aria-hidden="true"></div>
  <a class="hero__down" href="#who" aria-label="Scroll to what Vision Trends does">${icon('arrowDown')}</a>
</section>`;

  const owners = `<section class="band band--fog band--sheet own" id="owners">
  ${floatLens('own__lens', 0.22)}
  <div class="wrap own__in">
    ${head({ k: 'Who owns your alliance?', h: 'Half answer to a lens maker or a vision plan. <em>Ours answers to you.</em>', lede: `Of the ${cmpN} alliances and buying groups we could trace to a published source, ${cmpBig} now belong to EssilorLuxottica or VSP Vision. Vision Trends belongs to none of them: two optometrists founded it in 2007, and it is still privately owned and run from The Woodlands, Texas.` })}
    <div class="own__grid" data-focus-rows>
      <div class="own__c own__c--blur"><span class="own__ico">${icon('lens')}</span><p class="own__t">A lens maker</p><p class="own__d">also sells you the lenses and frames</p></div>
      <div class="own__c own__c--blur"><span class="own__ico">${icon('shield')}</span><p class="own__t">A vision benefits company</p><p class="own__d">also sets your reimbursements</p></div>
      <div class="own__c own__c--blur"><span class="own__ico">${icon('chart')}</span><p class="own__t">An investment firm</p><p class="own__d">also wants its return</p></div>
      <div class="own__c own__c--sharp"><span class="own__ico">${icon('eye')}</span><p class="own__t">Optometrists</p><p class="own__d">${esc(LIVE.ownDoctor)}</p></div>
    </div>
    <p class="own__more">${btn('See the sourced comparison', '/compare/', 'outline', { cta: 'home-owners' })}</p>
  </div>
</section>`;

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

  const services = `${divider('navy')}<section class="band band--navy svcband" id="services">
  ${floatFrame('svcband__frame', 0.14)}
  <div class="wrap">
    ${head({ k: 'Services', h: 'The work, <em>not just the discount.</em>', lede: esc(LIVE.solutionsIntro), light: true })}
    ${svcGrid(SERVICES)}
    <p class="svcband__all">${btn('Explore all ten services', '/services/', 'ghost', { cls: 'btn--light', cta: 'home-services' })}</p>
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

  const tiers = `<section class="band band--navy band--sheet tierband" id="membership">
  <div class="wrap">
    ${head({ k: 'Membership & Pricing', h: 'Better one, <em>or two?</em>', lede: 'Three questions, like a phoropter: turn the dials and the right tier clicks into focus. Or go straight to the tiers below; every one has its own button.', light: true, center: true })}
    ${chooser()}
    ${tierCards()}
    <p class="tierband__table">${btn('Compare every benefit side by side', '/membership/#compare', 'ghost', { cls: 'btn--light', cta: 'home-tiers-table' })}</p>
  </div>
</section>`;

  const proof = `<section class="band band--fog proof" id="stories">
  <div class="wrap">
    ${head({ k: 'Member stories', h: 'In members’ <em>own words.</em>', lede: 'What doctors said about Vision Trends on vtrends.us, word for word.' })}
    ${storyGrid()}
    <p class="proof__more">${btn('All member stories', '/member-stories/', 'outline', { cta: 'home-stories' })}</p>
  </div>
</section>`;

  const map = `<section class="band band--navy mapband" id="independents">
  <div class="wrap mapband__grid">
    <div class="mapband__copy">
      ${head({ k: 'The map of independents', h: '360 offices. 32 states. <em>One home.</em>', lede: 'Vision Trends served 360 optometric practice offices in 32 states in 2023, all run from The Woodlands, Texas. Every state, county and city gets its own page with the local numbers that matter to a practice owner.', light: true })}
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

  return [{
    path: '/', kind: 'home', og: 'home', splash: true,
    title: 'Doctor Alliance for Independent Optometrists | Vision Trends',
    description: 'Vision Trends is the doctor alliance for independent optometrists: 100+ vendor partners, insurance billing, a lab you can own a share of. Silver, Gold and Platinum from $249/mo.',
    preload: `<link rel="preload" as="image" imagesrcset="${asset('img/gen/hero-exam-lane-phone-800.webp')} 800w, ${asset('img/gen/hero-exam-lane-phone-1075.webp')} 1075w" imagesizes="100vw" media="(max-width: 700px)" fetchpriority="high"><link rel="preload" as="image" imagesrcset="${(genInfo('hero-exam-lane') || []).map((x) => `${asset('img/gen/' + x.file)} ${x.w}w`).join(', ')}" imagesizes="100vw" media="(min-width: 701px)" fetchpriority="high">`,
    schema: [faqLd(FAQ_HOME)],
    main: hero + owners + who + services + trust + tiers + proof + map + community + partners + faqs + close,
  }];
}

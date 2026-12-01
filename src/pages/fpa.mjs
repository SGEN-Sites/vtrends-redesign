// fpa.mjs: Free Practice Analysis (two-step form, tier/service/state preselected from the URL) + thank-you page.
import { esc, url, asset, icon, confirm, photo } from '../lib/html.mjs';
import { head, ctaPair, pageHero, fpaForm, faq, statRow, storyCard, btn } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE, LIVE, STORIES, PODCAST } from '../content/site.mjs';

const FAQ_FPA = [
  { q: 'Is the analysis really free?', a: 'Yes. A Free Practice Analysis costs nothing and you decide what happens next.' },
  { q: 'What will you look at?', a: 'Where your money goes today: cost of goods, insurance receivables, lab work, card processing, staffing and the books. You pick what matters most in step two of the form.' },
  { q: 'What do I need to send?', a: 'Start with the form; we tell you what is useful after the first call.', c: 'the documents usually requested' },
  { q: 'How soon will you call?', a: 'At the best time you choose in the form.', c: 'response time' },
  { q: 'Do I have to be a member?', a: 'No. The analysis is how most practices meet Vision Trends.' },
];
const LOOK = [
  ['tag', 'Cost of goods', 'Frames, contact lenses, supplies: what you pay against member pricing.'],
  ['receipt', 'Insurance receivables', 'What is billed, what is collected, what is stuck.'],
  ['flask', 'Lab work', 'Where your lens work goes and what a rebate or a share would change.'],
  ['card', 'Card processing', 'Your effective rate, and the flat-fee or surcharge options.'],
  ['people', 'Staffing', 'Turnover, training and the roles that keep you up at night.'],
  ['ledger', 'The books', 'Whether your numbers are current enough to decide with.'],
];

export default function build() {
  const founders = PODCAST.episodes.find((e) => e.founders);
  return [{
    path: '/free-practice-analysis/', kind: 'fpa', og: 'fpa',
    title: 'Free Practice Analysis | Vision Trends',
    description: 'Book a Free Practice Analysis for your independent optometry practice. Two short steps; we show you the areas where Vision Trends can make instant impacts.',
    crumbs: [['Free Practice Analysis', '/free-practice-analysis/']],
    schema: [faqLd(FAQ_FPA), { '@type': 'Service', name: 'Free Practice Analysis', provider: { '@id': SITE.origin + '/#org' }, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, areaServed: { '@type': 'Country', name: 'United States' } }],
    main: `<section class="phero phero--navy phero--fpa" data-hero>
      <div class="phero__bg">${'<span class="phero__scrim"></span><span class="phero__beam"></span>'}</div>
      <div class="wrap phero__in">
        <nav class="crumbs" aria-label="Breadcrumb"><ol role="list"><li><a href="${url('/')}">Home</a></li><li aria-current="page">Free Practice Analysis</li></ol></nav>
        <div class="fpa-layout">
          <div class="fpa-layout__copy" data-focus>
            <p class="kicker">Free Practice Analysis</p>
            <h1 class="h1">A Free Practice Analysis Can Make <em>All the Difference</em></h1>
            <p class="lede">${esc(LIVE.fpaP)}</p>
            <ul class="ticks ticks--light" role="list"><li>${icon('check')}<span>Two short steps, about two minutes</span></li><li>${icon('check')}<span>No cost and no obligation</span></li><li>${icon('check')}<span>A real person from our office in The Woodlands calls you</span></li></ul>
            <p class="fpa-layout__call">Rather talk now? <a href="${SITE.tel}" data-track="call_tap" data-loc="fpa-hero">${icon('phone')} ${SITE.phone}</a></p>
          </div>
          ${fpaForm({ id: 'start' })}
        </div>
      </div>
    </section>
    <section class="band band--white">
      <div class="wrap">${head({ k: 'What we look at', h: 'Six places money <em>hides.</em>', lede: 'You choose which matter most in step two.' })}
      <div class="look">${LOOK.map(([ic, t, d], i) => `<div class="look__c lenscard" data-focus style="--i:${i}">${icon(ic)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div>
    </section>
    <section class="band band--fog band--sheet">
      <div class="wrap">${head({ k: 'Why trust it', h: 'Built by <em>practice owners.</em>', lede: 'Founded in 2007 by two optometrists. 360 practice offices in 32 states in 2023. No franchise royalties, no brand requirements.' })}${statRow(['founded', 'offices', 'vendors', 'royalty'])}</div>
    </section>
    <section class="band band--navy">
      <div class="wrap svcproof__grid">${head({ k: 'Proof', h: 'What kept <em>them.</em>', light: true })}${storyCard(STORIES[1])}</div>
    </section>
    <section class="band band--white">
      <div class="wrap faqwrap">${head({ k: 'Questions', h: 'Before you <em>ask.</em>' })}${faq(FAQ_FPA, { id: 'fpa-faq' })}
      <p class="center">${btn('Start my Free Practice Analysis', '/free-practice-analysis/#start', 'primary', { cta: 'fpa-faq' })}</p></div>
    </section>`,
  }, {
    path: '/free-practice-analysis/thank-you/', kind: 'thanks', og: 'fpa',
    title: 'Thank You | Vision Trends',
    description: 'Your Free Practice Analysis request reached Vision Trends. Here is what happens next, and what to read or hear while you wait.',
    crumbs: [['Free Practice Analysis', '/free-practice-analysis/'], ['Thank you', '/free-practice-analysis/thank-you/']],
    main: `<section class="phero phero--navy thanks" data-hero>
      <div class="phero__bg"><span class="phero__scrim"></span><span class="phero__beam"></span></div>
      <div class="wrap phero__in">
        <div class="thanks__lens" aria-hidden="true"><span></span></div>
        <p class="kicker">Request received</p>
        <h1 class="h1" data-thanks-h>Thank you. <em>Your practice is coming into focus.</em></h1>
        <p class="lede" data-thanks-p>A member of the Vision Trends team will call you at the time you picked. ${confirm('response time')}</p>
        <div class="ctas"><a class="btn btn--primary" href="${SITE.tel}" data-track="call_tap" data-loc="thanks">${icon('phone')} Call now: ${SITE.phone}</a><a class="btn btn--ghost btn--light" href="${asset('vision-trends.vcf')}" download>${icon('user')} Save our contact card</a><span data-booking-slot data-label="Pick a time"></span></div>
      </div>
    </section>
    <section class="band band--white">
      <div class="wrap">${head({ k: 'What happens next', h: 'Three steps <em>from here.</em>' })}
      <ol class="steps" role="list"><li class="step"><span class="step__n">1</span><h3 class="step__h">We call you</h3><p>At the time you chose, from our office in The Woodlands, Texas.</p></li><li class="step"><span class="step__n">2</span><h3 class="step__h">We look at the numbers</h3><p>The areas you picked: cost of goods, insurance, lab, processing, staff or books.</p></li><li class="step"><span class="step__n">3</span><h3 class="step__h">You see the impact</h3><p>We show you the areas where we can make instant impacts. You decide.</p></li></ol></div>
    </section>
    <section class="band band--fog">
      <div class="wrap">${head({ k: 'While you wait', h: 'Meet the people <em>behind the call.</em>' })}
      <div class="duo">
        <a class="duo__c lenscard" href="${url('/resources/podcast/' + founders.slug + '/')}" data-tilt>${icon('mic')}<h3>Hear the founders</h3><p>Dr. Richard Kattouf interviews Drs. Michael Toups and Douglas Inns (${founders.min} min).</p><span class="svc__more">Listen ${icon('arrow')}</span></a>
        <a class="duo__c lenscard" href="${url('/our-story/')}" data-tilt>${icon('eye')}<h3>Read our story</h3><p>Thirty years in the owner’s chair, then an alliance.</p><span class="svc__more">Our story ${icon('arrow')}</span></a>
      </div></div>
    </section>`,
  }];
}

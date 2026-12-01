// story.mjs: Our Story (was /about), Member Stories, VT Cares, Events & Community.
import { esc, url, asset, icon, confirm, cite, photo, genImg } from '../lib/html.mjs';
import { head, ctaPair, pageHero, teamGrid, storyCard, faq, eventCards, audio, btn, simpleForm, statRow, floatLens, divider, episodeCard } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE, LIVE, TIMELINE, STORIES, PRESS, EVENTS, PODCAST, TIERS, SRC, VM_FOUNDING } from '../content/site.mjs';

const PILLARS = [
  ['It started with a belief', `${VM_FOUNDING} The doctor is the best person to make decisions about patients’ care, not a buying group or private equity firm.`],
  ['Built from the owner’s chair', 'Dr. Toups built a six-location practice in North Houston over 30 years. Vision Trends was made by a practice owner for practice owners.'],
  ['Family owned and run', 'Home is The Woodlands, Texas. No corporate overlords, just a team of people dedicated to the future of independent optometry.', 'the exact “family owned” wording'],
  ['It keeps doctors independent', 'No franchise royalties, no brand requirements. You are your own doctor and an entrepreneur; we help you stay that way.'],
  ['It does the work, not just the discount', '100+ vendor partners, plus in-house insurance billing and credentialing, a doctor buy-in program, valuations, practice sales, merchant processing, business insurance, a lab members can own a share of, and staff training.'],
  ['It brings doctors together', 'National annual events, local market dinner meetings, Peer2Peer Practice Meetings, and the No Fear, No Limits podcast with Dr. Richard Kattouf.'],
  ['It takes care of its own', 'After the 2017 hurricanes hit member practices, Vision Trends set up VT Cares to help members hurt by natural disasters.'],
  ['It reaches across the country', '360 optometric practice offices in 32 states (Vision Monday, 2023).'],
];
// the image shown in the exam aperture for each lens click (real photos where they exist)
const SHOTS = {
  chair: { html: photo('img/team/michael-toups-960.webp', { alt: 'Dr. Michael Toups', w: 960, h: 960, srcset: `${asset('img/team/michael-toups-480.webp')} 480w, ${asset('img/team/michael-toups-960.webp')} 960w`, sizes: '(max-width: 900px) 62vw, 460px' }) },
  founding: { html: `<img src="${asset('img/brand/vt-logo-720.webp')}" width="720" height="314" alt="The Vision Trends logo" loading="lazy" class="aperture__logo">` },
  cares: { html: genImg('exam-room-window', { alt: 'Illustration: a calm, daylit optometry exam room', widths: [960, 1600], pick: 960, sizes: '480px' }) },
  reach: { html: photo('img/events/event-2-cine-800.webp', { alt: 'A doctor and a vendor partner talking at an exhibit booth', w: 800, h: 450 }) },
  today: { html: photo('img/events/event-3-cine-800.webp', { alt: 'Doctors talking with a vendor at an exhibit hall booth', w: 800, h: 450 }) },
};

export default function build() {
  const pages = [];
  const founders = PODCAST.episodes.find((e) => e.founders);

  // ---------------- Our Story ----------------
  const exam = `<section class="band band--fog exam" id="timeline">
    <div class="wrap">${head({ k: 'Our story as an eye exam', h: 'Five lens clicks. <em>Each one sharper.</em>', lede: 'Scroll through the history the way a patient reads a chart: every click brings the picture closer to focus.' })}
    <div class="exam__grid">
      <div class="exam__aperture" aria-hidden="true"><div class="aperture" data-aperture>${TIMELINE.map((t, i) => `<div class="aperture__shot${i === 0 ? ' is-on' : ''}" data-shot="${t.id}" style="--blur:${t.blur}px">${SHOTS[t.id].html}</div>`).join('')}<span class="aperture__rim"></span><span class="aperture__ticks"></span><span class="aperture__read" data-aperture-read>Lens 1</span></div></div>
      <ol class="exam__steps" role="list">${TIMELINE.map((t, i) => `<li class="exam__step" data-exam-step="${t.id}" data-focus><p class="exam__when"><span class="exam__lens">Lens ${i + 1}</span>${esc(t.when)}</p><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>${t.id === 'founding' ? `<p class="exam__src">${cite(SRC.vm)}</p>` : ''}${t.id === 'today' ? `<p><a class="link" href="${url('/compare/')}">Who owns your alliance? ${icon('arrow')}</a></p>` : ''}</li>`).join('')}</ol>
    </div></div>
  </section>`;

  pages.push({
    path: '/our-story/', kind: 'story', og: 'story', pageType: 'AboutPage',
    title: 'Our Story | Vision Trends',
    description: 'Vision Trends was founded in 2007 by Dr. Michael Toups and Dr. Douglas Inns to protect the success of independent optometry. Built from the owner’s chair in The Woodlands, Texas.',
    crumbs: [['Our Story', '/our-story/']],
    main: pageHero({ k: 'Our Story', h: 'Built from <em>the owner’s chair.</em>', lede: esc(LIVE.aboutP1), crumbsList: [['Our Story', '/our-story/']], photoHtml: photo('img/events/event-1-cine-1440.webp', { alt: 'Doctors and guests talking at an evening event', w: 1440, h: 810, eager: true, c: 'phero__img', srcset: `${asset('img/events/event-1-cine-800.webp')} 800w, ${asset('img/events/event-1-cine-1440.webp')} 1440w`, sizes: '100vw' }) })
    + `<section class="band band--white">
      <div class="wrap story-intro">
        <div data-focus>${head({ k: 'Why we exist', h: 'To protect the success of independent optometry, <em>first and foremost.</em>' })}<p>${esc(LIVE.aboutP2)}</p><p class="story-intro__src">Founding mission as reported by ${cite(SRC.vm)}</p></div>
        <figure class="story-intro__q lensglass lensglass--navy" data-tilt><blockquote><p>“${esc(PRESS[1].q)}”</p></blockquote><figcaption>${esc(PRESS[1].who)}, ${cite(SRC.vm)}</figcaption></figure>
      </div>
    </section>
    ${exam}
    <section class="band band--fog band--sheet" id="podcast">
      <div class="wrap pod-founders">
        <div>${head({ k: 'In their own voices', h: 'The founders, <em>on the record.</em>', lede: esc(founders.notes) })}${audio(founders)}<p class="small">${esc(PODCAST.name)} · ${new Date(founders.date + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} · ${founders.min} min · <a href="${url('/resources/podcast/' + founders.slug + '/')}">Episode page</a></p></div>
        <aside class="lenscard pod-founders__host"><p class="kicker">${icon('mic')} The host</p><h3>Dr. Richard Kattouf</h3><p>Introduced on the podcast as ${esc(PODCAST.hostRole)} (${esc(PODCAST.hostRoleSrc)}).</p></aside>
      </div>
    </section>
    <section class="band band--white" id="beliefs">
      <div class="wrap">${head({ k: 'The short version', h: 'Eight things <em>that are true.</em>' })}
      <div class="beliefs">${PILLARS.map(([h, p, c], i) => `<article class="belief lenscard" data-focus style="--i:${i}"><span class="belief__n">${i + 1}</span><h3>${esc(h)}</h3><p>${p.startsWith('“') ? p : esc(p)}${c ? ' ' + confirm(c) : ''}</p></article>`).join('')}</div></div>
    </section>
    <section class="band band--white band--sheet" id="team">
      <div class="wrap">${head({ k: 'Meet Our Team', h: 'No corporate overlords. <em>We’re here for you.</em>', lede: esc(LIVE.team) })}${teamGrid()}<p class="team__note">Team photos are Vision Trends’ own. ${confirm('short bios')}</p></div>
    </section>
    <section class="band band--white">
      <div class="wrap">${statRow(['founded', 'founder', 'offices', 'vendors'])}
      <div class="ctaband lenscard">${head({ k: 'Membership Means More', h: 'More savings. More support. <em>More freedom.</em>', lede: 'Contact us today to learn how a Vision Trends membership can unlock your practice’s potential.' })}${ctaPair('story-close')}</div></div>
    </section>`,
  });

  // ---------------- Member Stories ----------------
  pages.push({
    path: '/member-stories/', kind: 'stories', og: 'stories',
    title: 'Member Stories | Vision Trends',
    description: 'What independent optometrists say about Vision Trends, word for word: Scott Ryf, OD, Jane Strong, OD and Brett Howell, OD.',
    crumbs: [['Member Stories', '/member-stories/']],
    main: pageHero({ k: 'Member Stories', h: 'In members’ <em>own words.</em>', lede: 'Every quote below is word for word from vtrends.us. Photos, cities and tiers are added only with each doctor’s permission.', crumbsList: [['Member Stories', '/member-stories/']], photoHtml: photo('img/events/event-3-cine-1440.webp', { alt: 'Doctors talking with a vendor at an exhibit hall booth', w: 1440, h: 810, eager: true, c: 'phero__img', srcset: `${asset('img/events/event-3-cine-800.webp')} 800w, ${asset('img/events/event-3-cine-1440.webp')} 1440w`, sizes: '100vw' }) })
    + `<section class="band band--white">
      <div class="wrap">
        <div class="stories stories--full">${STORIES.map((s) => storyCard(s, { full: true })).join('')}
          <figure class="story story--pending" data-tilt><div class="story__face" aria-hidden="true"><span>ET</span></div><blockquote class="story__q"><p>Eye Trends Clear Lake’s story is next.</p></blockquote><figcaption class="story__by"><b>Eye Trends Clear Lake</b><span>${confirm('testimonial, photo and permission')}</span></figcaption></figure>
        </div>
      </div>
    </section>
    <section class="band band--fog">
      <div class="wrap svcproof__grid">${head({ k: 'Why they stay', h: 'Pricing brought them in. <em>People kept them.</em>', lede: 'Relationships, camaraderie and practice management tips from friends at the meetings: that is the part of membership a price list cannot show.' })}<div class="lensglass"><p>Are you a member with a story to tell?</p>${btn('Tell us your story', '/contact/?topic=story', 'primary', { cta: 'stories-tell' })}</div></div>
    </section>
    <section class="band band--white"><div class="wrap">${statRow(['vendors', 'offices', 'founded', 'royalty'])}<div class="ctaband lenscard">${head({ k: 'One next step', h: 'Write your own <em>story.</em>', lede: esc(LIVE.fpaP) })}${ctaPair('stories-close')}</div></div></section>`,
  });

  // ---------------- VT Cares ----------------
  const FAQ_CARES = [
    { q: 'Why was VT Cares created?', a: 'After the 2017 hurricanes hit member practices, Vision Trends set up VT Cares to help members hurt by natural disasters.' },
    { q: 'Who can receive help?', a: 'Vision Trends members whose practices are hurt by a natural disaster.', c: 'eligibility and how requests are reviewed' },
    { q: 'How do I give?', a: 'Use the form on this page or call 832-281-2020 and we will tell you how.', c: 'the giving method (link, check or event)' },
    { q: 'Is a gift tax-deductible?', a: 'Ask us before you give.', c: 'tax status of VT Cares' },
  ];
  pages.push({
    path: '/vt-cares/', kind: 'cares', og: 'cares',
    title: 'VT Cares | Vision Trends',
    description: 'VT Cares was created after the 2017 hurricanes hit member practices, to help Vision Trends members hurt by natural disasters. Find out how to give.',
    crumbs: [['Our Story', '/our-story/'], ['VT Cares', '/vt-cares/']],
    schema: [faqLd(FAQ_CARES)],
    main: pageHero({ k: 'VT Cares', h: 'When disaster hits a member, <em>the alliance shows up.</em>', lede: 'After the 2017 hurricanes hit member practices, Vision Trends set up VT Cares to help members hurt by natural disasters.', crumbsList: [['Our Story', '/our-story/'], ['VT Cares', '/vt-cares/']], img: 'exam-room-window', imgAlt: 'Illustration: a calm, daylit optometry exam room',
      actions: `<div class="ctas"><a class="btn btn--primary" href="#give">Ask how to give ${icon('arrowDown')}</a><a class="btn btn--ghost btn--light" href="${SITE.tel}" data-track="call_tap" data-loc="cares-hero">${icon('phone')} Call ${SITE.phone}</a></div>` })
    + `<section class="band band--white">
      <div class="wrap svcp__grid">
        <div data-focus>${head({ k: 'Why it exists', h: 'A practice is a life’s work. <em>A storm can take it in a night.</em>' })}<p>Independent practices do not have a corporate parent to fall back on when the water comes in. In 2017, hurricanes hit Vision Trends member practices, and the alliance decided its members would not face the recovery alone.</p><p>VT Cares is how the members of an alliance look after each other.</p></div>
        <aside class="lenscard svcp__who"><p class="kicker">Hurt by a disaster?</p><p>Members whose practices are hit by a natural disaster can call us at <a href="${SITE.tel}" data-track="call_tap" data-loc="cares-aside">${SITE.phone}</a>.</p><p class="small">${confirm('how relief requests are made and reviewed')}</p></aside>
      </div>
    </section>
    <section class="band band--navy band--sheet" id="give">
      <div class="wrap closer__grid">${head({ k: 'Give', h: 'Help the next practice <em>reopen.</em>', lede: 'Tell us how you would like to help and we will be in touch with the details.', light: true })}
      ${simpleForm({ kind: 'vt-cares', title: 'Ask how to give', thanks: '/vt-cares/thank-you/', submit: 'Send', fields: [{ name: 'name', label: 'Your name', req: true, auto: 'name' }, { name: 'email', label: 'Email', type: 'email', req: true, auto: 'email', half: true }, { name: 'phone', label: 'Phone', type: 'tel', auto: 'tel', half: true }, { name: 'organization', label: 'Practice or company', auto: 'organization' }, { name: 'message', label: 'How would you like to help?', area: true, rows: 3 }] })}</div>
    </section>
    <section class="band band--white"><div class="wrap faqwrap">${head({ k: 'Questions', h: 'About <em>VT Cares.</em>' })}${faq(FAQ_CARES, { id: 'cares-faq' })}</div></section>`,
  });
  pages.push({
    path: '/vt-cares/thank-you/', kind: 'thanks', og: 'cares',
    title: 'Thank You for Supporting VT Cares | Vision Trends',
    description: 'Thank you for offering to support VT Cares. Vision Trends will be in touch with how to give.',
    crumbs: [['VT Cares', '/vt-cares/'], ['Thank you', '/vt-cares/thank-you/']],
    main: `<section class="phero phero--navy thanks" data-hero><div class="phero__bg"><span class="phero__scrim"></span><span class="phero__beam"></span></div><div class="wrap phero__in"><div class="thanks__lens" aria-hidden="true"><span></span></div><p class="kicker">VT Cares</p><h1 class="h1" data-thanks-h>Thank you. <em>Someone’s practice will reopen sooner.</em></h1><p class="lede">We will be in touch with how to give. Questions now? Call <a href="${SITE.tel}" data-track="call_tap" data-loc="cares-thanks">${SITE.phone}</a>.</p><div class="ctas">${btn('Back to VT Cares', '/vt-cares/', 'ghost')}${btn('Our story', '/our-story/', 'primary')}</div></div></section>`,
  });

  // ---------------- Events & Community ----------------
  const FAQ_EVENTS = [
    { q: 'Does membership pay for the annual meeting?', a: 'Part or all of it: 25% Annual Meeting Reimbursement at Silver, 50% at Gold and 100% at Platinum.' },
    { q: 'When is the next national event?', a: 'Dates are announced to members.', c: 'next event dates and city' },
    { q: 'Are there meetings near me?', a: 'Local market dinner meetings and Peer2Peer Practice Meetings bring members together in their own markets.', c: 'current list of local markets' },
    { q: 'Is there continuing education?', a: 'Vision Trends has offered accredited CE for doctors and hands-on workshops on high value topics (Vision Monday, Feb 2023).' },
  ];
  pages.push({
    path: '/events/', kind: 'events', og: 'events',
    title: 'Events & Community | Vision Trends',
    description: 'National annual events, local market dinner meetings and Peer2Peer Practice Meetings for Vision Trends members, with annual meeting reimbursement by tier.',
    crumbs: [['Our Story', '/our-story/'], ['Events & Community', '/events/']],
    schema: [faqLd(FAQ_EVENTS)],
    main: pageHero({ k: 'Events & Community', h: 'Connect, learn, <em>and innovate.</em>', lede: esc(LIVE.pillars[3].p), crumbsList: [['Our Story', '/our-story/'], ['Events & Community', '/events/']], photoHtml: photo('img/events/event-2-cine-1440.webp', { alt: 'A doctor and a vendor partner talking at an exhibit booth', w: 1440, h: 810, eager: true, c: 'phero__img', srcset: `${asset('img/events/event-2-cine-800.webp')} 800w, ${asset('img/events/event-2-cine-1440.webp')} 1440w`, sizes: '100vw' }) })
    + `<section class="band band--white"><div class="wrap">${head({ k: 'Three ways to meet', h: 'National, local, <em>peer to peer.</em>' })}${eventCards()}</div></section>
    <section class="band band--fog band--sheet" id="reimbursement">
      <div class="wrap">${head({ k: 'Meeting reimbursement by tier', h: 'Membership helps pay <em>your way there.</em>' })}
      <div class="reimb">${TIERS.map((t, i) => { const pct = [25, 50, 100][i]; return `<div class="reimb__r" data-focus style="--pct:${pct}%"><p class="reimb__t">${t.name}</p><div class="reimb__bar"><span></span></div><p class="reimb__v">${pct}% <small>Annual Meeting Reimbursement</small></p></div>`; }).join('')}</div>
      <p class="center">${btn('See the tiers', '/membership/#tiers', 'primary', { cta: 'events-tiers' })}</p></div>
    </section>
    <section class="band band--fog"><div class="wrap story-intro">
      <div data-focus>${head({ k: 'Learning', h: 'Education at every level <em>of the practice.</em>' })}<p>Vision Trends has offered accredited CE for doctors, hands-on workshops on high value topics, an online staff training program and an online forum for practice management advice to owners (Vision Monday, Feb 2023).</p>${btn('360-degree staff training', '/services/staff-training/', 'outline')}</div>
      <figure class="story-intro__q lenscard" data-tilt><blockquote><p>“${esc(STORIES[1].short)}”</p></blockquote><figcaption>${esc(STORIES[1].name)}, ${esc(STORIES[1].practice)}</figcaption></figure>
    </div></section>
    <section class="band band--white"><div class="wrap faqwrap">${head({ k: 'Questions', h: 'About <em>events.</em>' })}${faq(FAQ_EVENTS, { id: 'events-faq' })}
    <div class="ctaband lenscard">${head({ k: 'One next step', h: 'Ask about the next meeting.', lede: 'Members hear about every event first. Not a member yet? Start with a Free Practice Analysis.' })}<div class="ctas">${btn('Ask about events', '/contact/?topic=events', 'outline', { cta: 'events-ask' })}<a class="btn btn--primary" href="${url('/free-practice-analysis/')}#start" data-cta="events-close">Free Practice Analysis ${icon('arrow')}</a></div></div></div></section>`,
  });
  return pages;
}

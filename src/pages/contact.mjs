// contact.mjs: Contact (+ thank-you) and Refer a Colleague (+ thank-you).
import { esc, url, asset, icon, confirm } from '../lib/html.mjs';
import { head, ctaPair, pageHero, simpleForm, btn, faq, mapSection } from '../lib/parts.mjs';
import { faqLd } from '../lib/layout.mjs';
import { SITE } from '../content/site.mjs';

const thanks = ({ path, k, h, p, title, description, crumbs, extra = '' }) => ({
  path, kind: 'thanks', og: 'default', title, description, crumbs,
  main: `<section class="phero phero--navy thanks" data-hero><div class="phero__bg"><span class="phero__scrim"></span><span class="phero__beam"></span></div><div class="wrap phero__in"><div class="thanks__lens" aria-hidden="true"><span></span></div><p class="kicker">${esc(k)}</p><h1 class="h1" data-thanks-h>${h}</h1><p class="lede">${p}</p><div class="ctas">${extra}</div></div></section>`,
});

export default function build() {
  const pages = [];
  const topics = ['Membership', 'A Free Practice Analysis', 'Services', 'Member support', 'Events', 'Vendor partnership', 'My member story', 'Media', 'Something else'];
  pages.push({
    path: '/contact/', kind: 'contact', og: 'contact', pageType: 'ContactPage',
    title: 'Contact | Vision Trends',
    description: 'Contact Vision Trends: call 832-281-2020, email memberservices@vtrends.us or visit 26014 Budde Rd., The Woodlands, TX 77380.',
    crumbs: [['Contact', '/contact/']],
    main: pageHero({ k: 'Contact', h: 'Call, write <em>or visit.</em>', lede: 'A real team in The Woodlands, Texas. No corporate overlords, just a team of people dedicated to the future of independent optometry.', crumbsList: [['Contact', '/contact/']], img: 'exam-room-window', imgAlt: 'Illustration: a calm, daylit optometry exam room', actions: '' })
    + `<section class="band band--white"><div class="wrap contact">
      <div class="contact__cards">
        <a class="ccard lenscard" href="${SITE.tel}" data-track="call_tap" data-loc="contact-card" data-tilt>${icon('phone')}<span><small>Call</small><b>${SITE.phone}</b></span></a>
        <a class="ccard lenscard" href="mailto:${SITE.email}" data-track="email_click" data-tilt>${icon('mail')}<span><small>Email</small><b>${SITE.email}</b></span></a>
        <a class="ccard lenscard" href="${SITE.directions}" target="_blank" rel="noopener" data-tilt>${icon('pin')}<span><small>Visit (directions open Apple Maps)</small><b>${esc(SITE.address.street)}<br>${esc(SITE.address.city)}, TX ${SITE.address.zip}</b></span><span class="sr-only"> (opens in a new tab)</span></a>
        <a class="ccard lenscard" href="${SITE.memberPortal}" target="_blank" rel="noopener" data-tilt>${icon('lock')}<span><small>Members</small><b>Member Sign In</b></span><span class="sr-only"> (opens in a new tab)</span></a>
        <p class="small">Office hours ${confirm()}</p>
      </div>
      ${simpleForm({ kind: 'contact', title: 'Send a message', thanks: '/contact/thank-you/', submit: 'Send message', fields: [{ name: 'name', label: 'Your name', req: true, auto: 'name' }, { name: 'email', label: 'Email', type: 'email', req: true, auto: 'email', half: true }, { name: 'phone', label: 'Phone', type: 'tel', auto: 'tel', half: true }, { name: 'practice', label: 'Practice', auto: 'organization' }, { name: 'topic', label: 'Topic', select: topics }, { name: 'message', label: 'Message', area: true, req: true }] })}
    </div></section>
    <section class="band band--navy band--sheet"><div class="wrap mapband__grid">${head({ k: 'Where we are', h: 'Home is <em>The Woodlands, Texas.</em>', lede: 'Vision Trends has been run from The Woodlands since 2007, and serves member practices across the country.', light: true })}${mapSection({ id: 'contact-map' })}</div></section>`,
  });
  pages.push(thanks({ path: '/contact/thank-you/', k: 'Message received', h: 'Thank you. <em>We’ll be in touch.</em>', p: `Need us sooner? Call <a href="${SITE.tel}" data-track="call_tap" data-loc="contact-thanks">${SITE.phone}</a>.`, title: 'Thank You | Vision Trends', description: 'Your message reached Vision Trends. We will be in touch.', crumbs: [['Contact', '/contact/'], ['Thank you', '/contact/thank-you/']], extra: btn('Back to the home page', '/', 'primary') + btn('Our story', '/our-story/', 'ghost', { cls: 'btn--light' }) }));

  const FAQ_REF = [
    { q: 'Will my colleague know I referred them?', a: 'Tell us in the message if you would rather we did not mention you.', c: 'how referrals are followed up' },
    { q: 'Is there a referral reward?', a: 'Ask us about current referral credits.', c: 'referral reward, if any' },
    { q: 'Who should I refer?', a: 'Any independent practice owner who wants to stay independent: a classmate, a former associate, the doctor across town.' },
  ];
  pages.push({
    path: '/refer-a-colleague/', kind: 'refer', og: 'refer',
    title: 'Refer a Colleague | Vision Trends',
    description: 'Know an independent optometrist who should see what Vision Trends does? Refer a colleague in one short form.',
    crumbs: [['Refer a Colleague', '/refer-a-colleague/']],
    schema: [faqLd(FAQ_REF)],
    main: pageHero({ k: 'Refer a Colleague', h: 'Know an independent <em>who should see this?</em>', lede: 'The best members come from other members. Introduce a colleague and we will take it from there, gently.', crumbsList: [['Refer a Colleague', '/refer-a-colleague/']], img: 'slit-lamp-exam', imgAlt: 'Illustration: an optometrist performing a slit-lamp exam', actions: `<div class="ctas"><a class="btn btn--primary" href="#refer">Refer a colleague ${icon('arrowDown')}</a></div>` })
    + `<section class="band band--white" id="refer"><div class="wrap closer__grid">
      <div>${head({ k: 'Why refer', h: 'Keep independents <em>independent.</em>', lede: 'Every independent practice that stays independent keeps the profession that way. Referring a colleague takes a minute.' })}<p>${confirm('referral reward, if any')}</p></div>
      ${simpleForm({ kind: 'referral', title: 'Refer a colleague', thanks: '/refer-a-colleague/thank-you/', submit: 'Send referral', fields: [{ name: 'your_name', label: 'Your name', req: true, auto: 'name', half: true }, { name: 'your_email', label: 'Your email', type: 'email', req: true, auto: 'email', half: true }, { name: 'your_practice', label: 'Your practice', auto: 'organization' }, { name: 'colleague_name', label: 'Colleague’s name', req: true, half: true }, { name: 'colleague_email', label: 'Colleague’s email', type: 'email', req: true, half: true }, { name: 'colleague_phone', label: 'Colleague’s phone', type: 'tel', half: true }, { name: 'colleague_practice', label: 'Colleague’s practice', half: true }, { name: 'colleague_city', label: 'City and state' }, { name: 'message', label: 'Anything we should know?', area: true, rows: 3 }, { name: 'consent', label: 'My colleague is happy for Vision Trends to contact them.', check: true, req: true }] })}
    </div></section>
    <section class="band band--fog"><div class="wrap faqwrap">${head({ k: 'Questions', h: 'About <em>referrals.</em>' })}${faq(FAQ_REF, { id: 'refer-faq' })}</div></section>`,
  });
  pages.push(thanks({ path: '/refer-a-colleague/thank-you/', k: 'Referral received', h: 'Thank you. <em>One more independent in focus.</em>', p: 'We will reach out to your colleague. Questions? Call <a href="' + SITE.tel + '" data-track="call_tap" data-loc="refer-thanks">' + SITE.phone + '</a>.', title: 'Thank You for Your Referral | Vision Trends', description: 'Your referral reached Vision Trends. We will reach out to your colleague.', crumbs: [['Refer a Colleague', '/refer-a-colleague/'], ['Thank you', '/refer-a-colleague/thank-you/']], extra: btn('Refer another colleague', '/refer-a-colleague/#refer', 'primary') + btn('Our story', '/our-story/', 'ghost', { cls: 'btn--light' }) }));
  return pages;
}

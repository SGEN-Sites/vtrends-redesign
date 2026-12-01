// legal.mjs: Privacy Policy and Terms of Use (drafts that describe what THIS site actually does, for Vision Trends'
// approval; the live site's footer "Privacy Policy" pointed at "#"), plus the 404 page.
import { esc, url, icon, confirm } from '../lib/html.mjs';
import { head, btn } from '../lib/parts.mjs';
import { SITE } from '../content/site.mjs';

const legal = ({ path, h, intro, sections, title, description }) => ({
  path, kind: 'legal', og: 'default', title, description, crumbs: [[h, path]],
  main: `<section class="phero phero--navy phero--slim" data-hero><div class="phero__bg"><span class="phero__scrim"></span><span class="phero__beam"></span></div><div class="wrap phero__in">
    <nav class="crumbs" aria-label="Breadcrumb"><ol role="list"><li><a href="${url('/')}">Home</a></li><li aria-current="page">${esc(h)}</li></ol></nav>
    <p class="kicker">Legal</p><h1 class="h1">${esc(h)}</h1><p class="lede">${intro}</p></div></section>
  <section class="band band--white"><div class="wrap prose-wrap"><div class="prose">
    <p class="prose__draft">${icon('doc')} Draft prepared 1 December 2026 from how this website works. ${confirm('legal review and approved text before launch')}</p>
    ${sections.map(([id, t, body]) => `<h2 id="${id}">${esc(t)}</h2>${body}`).join('')}
    <h2 id="contact">Contact</h2><p>${esc(SITE.legalName)}, ${esc(SITE.address.street)}, ${esc(SITE.address.city)}, TX ${SITE.address.zip}. Phone <a href="${SITE.tel}" data-track="call_tap" data-loc="legal">${SITE.phone}</a>. Email <a href="mailto:${SITE.email}" data-track="email_click">${SITE.email}</a>.</p>
  </div></div></section>`,
});

export default function build() {
  return [
    legal({
      path: '/privacy/', h: 'Privacy Policy', title: 'Privacy Policy | Vision Trends',
      description: 'How the Vision Trends website collects, uses and protects information from practice owners, vendors and visitors.',
      intro: 'What this website collects, why, and the choices you have.',
      sections: [
        ['collect', 'What we collect', `<p>Only what you type into a form, and basic usage data if you allow cookies.</p><ul><li><b>Free Practice Analysis:</b> your name, email, phone, the tier you are curious about, your practice’s name, city, state and ZIP, how many locations it has, the best time to call, the areas you want us to look at and any message.</li><li><b>Refer a Colleague:</b> your name, email and practice, and your colleague’s name, email, phone, practice and city. Please refer only colleagues who are happy to hear from us.</li><li><b>Contact, vendor partnership and VT Cares forms:</b> the details shown on each form.</li><li><b>With every form:</b> the page you sent it from, the place that page is about (for example Conroe, Texas) and any campaign tags in the link you followed (utm_source and similar), so we know which pages help practices.</li></ul>`],
        ['use', 'How we use it', `<p>To answer you, to prepare your Free Practice Analysis, to contact a colleague you referred, to run your membership if you join, and to improve the site. We do not sell personal information. ${confirm('data-sharing with vendor partners, if any')}</p>`],
        ['cookies', 'Cookies and analytics', `<p>The cookie bar asks before any analytics cookie is set. If you accept, the site may load Google Tag Manager and Google Analytics 4 to count visits and actions such as form requests, phone taps and tier choices. If you decline, no analytics cookies are set. You can change your choice at any time with “Cookie choices” in the footer.</p><p>The site remembers your cookie choice and, for your current visit only, whether you hid the call bar and which campaign link brought you here.</p>`],
        ['spam', 'Spam protection', '<p>Forms use a hidden field and timing checks to stop automated spam. If a spam-check service is switched on, its script loads only when you start filling in a form.</p>'],
        ['third', 'Content from other services', '<p>Podcast audio streams from Podbean when you press play. The Exhibitor Value video loads from Vimeo when you press play. Directions open Apple Maps. Member Sign In opens the Vision Trends member portal. Those services have their own privacy policies.</p>'],
        ['keep', 'How long we keep it', `<p>Only as long as needed for the purpose you gave it for. ${confirm('retention periods')}</p>`],
        ['rights', 'Your choices', `<p>Ask us to see, correct or delete what you sent us by emailing <a href="mailto:${SITE.email}" data-track="email_click">${SITE.email}</a> or calling <a href="${SITE.tel}" data-track="call_tap" data-loc="privacy">${SITE.phone}</a>.</p>`],
        ['children', 'Children', '<p>This site is for practice owners and businesses and is not directed to children.</p>'],
      ],
    }),
    legal({
      path: '/terms/', h: 'Terms of Use', title: 'Terms of Use | Vision Trends',
      description: 'The terms for using the Vision Trends website, including figures, third-party links and vendor trademarks.',
      intro: 'The rules for using this website. Membership itself is governed by your membership agreement.',
      sections: [
        ['use', 'Using this site', '<p>You may read, share and link to this site for your own business purposes. Please do not copy it wholesale or use it to send spam.</p>'],
        ['info', 'Information, not advice', '<p>The site describes Vision Trends’ programs and the market for independent optometry. It is not legal, tax, billing or financial advice for your practice. Talk to us, and to your own advisers, before you decide.</p>'],
        ['figures', 'Figures and sources', '<p>Every figure on this site names its source and date. Public data changes; check the source before relying on a number. Tier benefits are listed as published by Vision Trends and may change.</p>'],
        ['membership', 'Membership', `<p>Prices shown are monthly membership prices. Your membership agreement sets the term, cancellation and rebate rules. ${confirm('membership agreement reference')}</p>`],
        ['marks', 'Trademarks', '<p>Vision Trends and its logo belong to Vision Trends, Inc. Vendor names and logos belong to their owners and are shown to identify Vision Trends’ vendor partners.</p>'],
        ['links', 'Links to other sites', '<p>Links to other websites (the member portal, Podbean, Vimeo, Vision Monday, government data sources) are provided for convenience. We are not responsible for their content.</p>'],
        ['law', 'Governing law', `<p>${confirm('governing law and liability wording')}</p>`],
      ],
    }),
    {
      path: '/404', kind: 'notfound', og: 'default',
      title: 'Page Not Found | Vision Trends',
      description: 'This page is out of focus. Find what you need from the Vision Trends home page, services or membership pages.',
      main: `<section class="phero phero--navy nf" data-hero><div class="phero__bg"><span class="phero__scrim"></span><span class="phero__beam"></span></div><div class="wrap phero__in">
        <p class="nf__chart" aria-hidden="true"><span>4 0 4</span><span>O U T</span><span>O F</span><span>F O C U S</span></p>
        <h1 class="h1">This page is <em>out of focus.</em></h1><p class="lede">The address may have changed when the site was rebuilt. These will get you there:</p>
        <div class="ctas">${btn('Home', '/', 'primary')}${btn('Services', '/services/', 'ghost', { cls: 'btn--light' })}${btn('Membership & Pricing', '/membership/', 'ghost', { cls: 'btn--light' })}${btn('Free Practice Analysis', '/free-practice-analysis/', 'ghost', { cls: 'btn--light' })}</div>
      </div></section>`,
    },
  ];
}

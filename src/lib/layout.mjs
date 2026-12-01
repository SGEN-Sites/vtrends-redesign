// layout.mjs: the page shell. head (SEO, OG, JSON-LD, config hooks), header + mega menus + drawer, footer,
// sticky call bar, slim cookie bar, splash. Pages pass { path, title, description, main, crumbs, schema, ... }.
import fs from 'node:fs';
import path from 'node:path';
import { esc, url, asset, icon, ext, base, isPreview, cls } from './html.mjs';
import { SITE } from '../content/site.mjs';
import { SERVICES } from '../content/services.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
let CSS = '';
let ORIGIN = SITE.origin;     // canonical origin (always production)
let DEPLOY = SITE.origin;     // where this build is served (OG image URLs must resolve where shared)
export const setCss = (c) => { CSS = c; };
export const setDeployOrigin = (o) => { DEPLOY = o.replace(/\/$/, ''); };
const abs = (p) => ORIGIN + (p.startsWith('/') ? p : '/' + p);
const deployAbs = (p) => DEPLOY + base() + String(p).replace(/^\//, '');

// ---------------- navigation (one name for the services: "Services") ----------------
const GROUPS = [['Insurance & lab', ['insurance-billing-credentialing', 'vt-lab-solutions', 'vendor-savings-analytics']], ['Financial', ['merchant-processing', 'practice-valuation', 'doctor-buy-in-financing', 'practice-sales-acquisition', 'business-insurance', 'bookkeeping-fractional-accounting']], ['People', ['staff-training']]];
const svc = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
export const NAV = [
  { label: 'Services', href: '/services/', mega: 'services' },
  { label: 'Membership & Pricing', href: '/membership/', items: [['Membership & Pricing', '/membership/', 'Three tiers, every benefit, side by side'], ['Cold-start practices', '/membership/cold-start/', 'Opening a practice from scratch'], ['Multi-location owners', '/membership/multi-location/', 'Two or more locations'], ['Free Practice Analysis', '/free-practice-analysis/', 'See where we can make instant impacts']] },
  { label: 'Locations', href: '/optometry-practice-management/', items: [['National directory', '/optometry-practice-management/', 'The map of independents'], ['Texas', '/optometry-practice-management/texas/', 'Home state since 2007'], ['Montgomery County, TX', '/optometry-practice-management/texas/montgomery-county/', 'Our own county'], ['Conroe, TX', '/optometry-practice-management/texas/montgomery-county/conroe/', 'City page sample']] },
  { label: 'Compare', href: '/compare/' },
  { label: 'Our Story', href: '/our-story/', items: [['Our Story', '/our-story/', 'Built from the owner’s chair'], ['Member Stories', '/member-stories/', 'In members’ own words'], ['VT Cares', '/vt-cares/', 'When disaster hits a member'], ['Events & Community', '/events/', 'National, local and Peer2Peer'], ['Contact', '/contact/', 'Call, write or visit']] },
  { label: 'Resources', href: '/resources/', items: [['Resources', '/resources/', 'Podcast, videos and guides'], ['No Fear, No Limits podcast', '/resources/#podcast', 'Four episodes with Dr. Kattouf'], ['Vendor directory', '/vendors/', '108 vendor partners'], ['Become a vendor partner', '/vendors/become-a-partner/', 'For vendors'], ['Refer a Colleague', '/refer-a-colleague/', 'Know an independent OD?']] },
];

const megaServices = () => `<div class="mega mega--services" id="mega-services" data-mega>
  <div class="mega__in wrap">
    <div class="mega__cols">${GROUPS.map(([g, list]) => `<div class="mega__col"><p class="mega__h">${esc(g)}</p><ul role="list">${list.map((s) => `<li><a class="mega__link" href="${url('/services/' + s + '/')}">${icon(svc[s].icon)}<span><b>${esc(svc[s].nav)}</b><small>${esc(svc[s].short)}</small></span></a></li>`).join('')}</ul></div>`).join('')}</div>
    <aside class="mega__aside lensglass">
      <p class="kicker">Not sure where to start?</p>
      <p class="mega__big">One conversation shows you which services pay off first.</p>
      <a class="btn btn--primary" href="${url('/free-practice-analysis/')}" data-cta="nav-mega">Free Practice Analysis ${icon('arrow')}</a>
      <a class="mega__all" href="${url('/services/')}">All ten services ${icon('arrow')}</a>
    </aside>
  </div>
</div>`;

const dropdown = (n, i) => `<div class="drop" id="drop-${i}" data-mega><ul role="list" class="drop__list">${n.items.map(([l, h, d]) => `<li><a href="${url(h)}"><b>${esc(l)}</b><small>${esc(d)}</small></a></li>`).join('')}</ul></div>`;

const header = (p) => `<a class="skip" href="#main">Skip to content</a>
<header class="hdr" data-hdr>
  <div class="hdr__util"><div class="wrap hdr__util-in">
    <p class="hdr__line">${esc(SITE.line)}</p>
    <div class="hdr__util-links">
      <a class="hdr__tel" href="${SITE.tel}" data-track="call_tap" data-loc="header">${icon('phone')}<span>${SITE.phone}</span></a>
      <a class="hdr__member" href="${SITE.memberPortal}" rel="noopener" target="_blank">${icon('lock')}<span>Member Sign In</span><span class="sr-only"> (opens the member portal in a new tab)</span></a>
    </div>
  </div></div>
  <div class="hdr__main"><div class="wrap hdr__in">
    <a class="hdr__logo" href="${url('/')}" aria-label="Vision Trends home"><img src="${asset('img/brand/vt-logo-360.webp')}" srcset="${asset('img/brand/vt-logo-360.webp')} 360w, ${asset('img/brand/vt-logo-720.webp')} 720w" sizes="126px" width="126" height="55" alt="Vision Trends"></a>
    <nav class="nav" aria-label="Main">
      <ul role="list" class="nav__list">${NAV.map((n, i) => {
        const on = p.path === n.href || (n.href !== '/' && p.path.startsWith(n.href)) || (n.items || []).some(([, h]) => h === p.path);
        if (!n.mega && !n.items) return `<li><a class="nav__a${on ? ' is-on' : ''}" href="${url(n.href)}"${on ? ' aria-current="page"' : ''}>${esc(n.label)}</a></li>`;
        const id = n.mega ? 'mega-services' : `drop-${i}`;
        return `<li class="nav__item${n.mega ? ' nav__item--mega' : ''}"><a class="nav__a${on ? ' is-on' : ''}" href="${url(n.href)}"${on ? ' aria-current="page"' : ''}>${esc(n.label)}</a><button class="nav__more" type="button" aria-expanded="false" aria-controls="${id}"><span class="sr-only">${esc(n.label)} menu</span>${icon('chev')}</button>${n.mega ? megaServices() : dropdown(n, i)}</li>`;
      }).join('')}</ul>
    </nav>
    <div class="hdr__act">
      <a class="hdr__call" href="${SITE.tel}" data-track="call_tap" data-loc="header-icon" aria-label="Call Vision Trends at ${SITE.phone}">${icon('phone')}</a>
      <a class="btn btn--primary btn--sm hdr__cta" href="${url('/free-practice-analysis/')}" data-cta="header">Free Practice Analysis</a>
      <button class="hdr__burger" type="button" aria-expanded="false" aria-controls="drawer" data-drawer-open><span class="sr-only">Open menu</span>${icon('menu')}</button>
    </div>
  </div></div>
</header>
<div class="drawer" id="drawer" data-drawer hidden>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer__top"><img src="${asset('img/brand/vt-logo-360.webp')}" width="130" height="57" alt="Vision Trends"><button class="drawer__x" type="button" data-drawer-close><span class="sr-only">Close menu</span>${icon('close')}</button></div>
    <a class="btn btn--primary btn--block" href="${url('/free-practice-analysis/')}" data-cta="drawer">Free Practice Analysis ${icon('arrow')}</a>
    <div class="drawer__duo"><a class="btn btn--ghost" href="${SITE.tel}" data-track="call_tap" data-loc="drawer">${icon('phone')} ${SITE.phone}</a><a class="btn btn--ghost" href="${SITE.memberPortal}" target="_blank" rel="noopener">${icon('lock')} Member Sign In<span class="sr-only"> (opens in a new tab)</span></a></div>
    <nav aria-label="Menu"><ul role="list" class="drawer__nav">
      <li><details><summary>Services</summary><ul role="list"><li><a href="${url('/services/')}">All services</a></li>${SERVICES.map((s) => `<li><a href="${url('/services/' + s.slug + '/')}">${esc(s.nav)}</a></li>`).join('')}</ul></details></li>
      ${NAV.slice(1).map((n) => n.items ? `<li><details><summary>${esc(n.label)}</summary><ul role="list">${n.items.map(([l, h]) => `<li><a href="${url(h)}">${esc(l)}</a></li>`).join('')}</ul></details></li>` : `<li><a class="drawer__a" href="${url(n.href)}">${esc(n.label)}</a></li>`).join('')}
    </ul></nav>
  </div>
</div>`;

// ---------------- footer ----------------
const FOOT = [
  ['Services', [['All services', '/services/'], ...SERVICES.map((s) => [s.nav, '/services/' + s.slug + '/'])]],
  ['Membership', [['Membership & Pricing', '/membership/'], ['Cold-start practices', '/membership/cold-start/'], ['Multi-location owners', '/membership/multi-location/'], ['Compare alliances', '/compare/'], ['Free Practice Analysis', '/free-practice-analysis/'], ['Locations', '/optometry-practice-management/']]],
  ['Company', [['Our Story', '/our-story/'], ['Member Stories', '/member-stories/'], ['VT Cares', '/vt-cares/'], ['Events & Community', '/events/'], ['Refer a Colleague', '/refer-a-colleague/'], ['Contact', '/contact/']]],
  ['Resources', [['Resources', '/resources/'], ['No Fear, No Limits podcast', '/resources/#podcast'], ['Vendor directory', '/vendors/'], ['Become a vendor partner', '/vendors/become-a-partner/'], ['Site map', '/sitemap/']]],
];
const footer = () => `<footer class="ftr" data-ftr>
  <div class="ftr__cta"><div class="wrap ftr__cta-in">
    <p class="ftr__cta-h">See your practice <em>in focus.</em></p>
    <div class="ftr__cta-act"><a class="btn btn--primary" href="${url('/free-practice-analysis/')}" data-cta="footer">Free Practice Analysis ${icon('arrow')}</a><a class="btn btn--ghost btn--light" href="${SITE.tel}" data-track="call_tap" data-loc="footer">${icon('phone')} Call ${SITE.phone}</a></div>
  </div></div>
  <div class="wrap ftr__grid">
    <div class="ftr__brand">
      <img src="${asset('img/brand/vt-logo-white-360.webp')}" width="170" height="74" alt="Vision Trends" loading="lazy">
      <p class="ftr__line">${esc(SITE.line)}</p>
      <address class="ftr__addr">${esc(SITE.legalName)}<br>${esc(SITE.address.street)}<br>${esc(SITE.address.city)}, ${SITE.address.region} ${SITE.address.zip}</address>
      <p class="ftr__contact"><a href="${SITE.tel}" data-track="call_tap" data-loc="footer-contact">${icon('phone')} ${SITE.phone}</a><a href="mailto:${SITE.email}" data-track="email_click">${icon('mail')} ${SITE.email}</a></p>
      <div class="ftr__members"><p class="ftr__h">Members</p>
        <a href="${SITE.memberPortal}" target="_blank" rel="noopener">${icon('lock')} Member Sign In<span class="sr-only"> (opens in a new tab)</span></a>
        <a href="${SITE.remoteSupport}" target="_blank" rel="noopener">${icon('receipt')} Insurance Billing Remote Support<span class="sr-only"> (opens in a new tab)</span></a>
        <a href="${SITE.facebook}" target="_blank" rel="noopener">${icon('facebook')} Facebook<span class="sr-only"> (opens in a new tab)</span></a>
      </div>
    </div>
    ${FOOT.map(([h, links]) => `<div class="ftr__col"><details class="ftr__fold" open><summary class="ftr__h">${esc(h)}</summary><ul role="list">${links.map(([l, hr]) => `<li><a href="${url(hr)}">${esc(l)}</a></li>`).join('')}</ul></details></div>`).join('')}
  </div>
  <div class="wrap ftr__legal">
    <p>© 2026 ${esc(SITE.legalName)}. All rights reserved.</p>
    <p class="ftr__links"><a href="${url('/privacy/')}">Privacy Policy</a><a href="${url('/terms/')}">Terms of Use</a><button type="button" class="ftr__cookie" data-cookie-reopen>Cookie choices</button></p>
    <p class="ftr__ai">Scenes of practices, labs and doctors at work marked “Illustration” are AI-generated images, not Vision Trends members, staff or locations. Team and event photos are Vision Trends’ own.</p>
  </div>
  <p class="ftr__giant" aria-hidden="true"><span>Strength.</span> <span>Clarity.</span> <span>Partnership.</span></p>
</footer>`;

const stickyBar = () => `<div class="sbar" data-sbar hidden>
  <div class="sbar__in">
    <a class="sbar__call" href="${SITE.tel}" data-track="call_tap" data-loc="sticky">${icon('phone')}<span><small>Call</small> ${SITE.phone}</span></a>
    <a class="sbar__fpa" href="${url('/free-practice-analysis/')}" data-cta="sticky"><span>Free Practice Analysis</span>${icon('arrow')}</a>
    <button class="sbar__x" type="button" data-sbar-close><span class="sr-only">Hide this bar</span>${icon('close')}</button>
  </div>
</div>`;

const cookieBar = () => `<div class="cbar" data-cbar hidden role="region" aria-label="Cookie choices">
  <p>We use cookies to see which pages help practices most. <a href="${url('/privacy/')}#cookies">Details</a></p>
  <div class="cbar__act"><button type="button" class="cbar__no" data-consent="denied">Decline</button><button type="button" class="cbar__ok" data-consent="granted">Accept</button></div>
</div>`;

const splash = () => `<div class="splash" data-splash aria-hidden="true">
  <div class="splash__mark">
    <img class="splash__base" src="${asset('img/brand/vt-logo-base-720.webp')}" width="360" height="157" alt="">
    <img class="splash__eye" src="${asset('img/brand/vt-logo-eye-720.webp')}" width="360" height="157" alt="">
  </div>
</div>`;

// ---------------- JSON-LD ----------------
const orgLd = () => ({
  '@type': 'Organization', '@id': ORIGIN + '/#org', name: SITE.name, legalName: SITE.legalName, url: ORIGIN + '/',
  logo: deployAbs('assets/img/brand/vt-logo-600.png'), telephone: '+1-832-281-2020', email: SITE.email,
  address: { '@type': 'PostalAddress', streetAddress: '26014 Budde Rd.', addressLocality: 'The Woodlands', addressRegion: 'TX', postalCode: '77380', addressCountry: 'US' },
  foundingDate: '2007', founder: [{ '@type': 'Person', name: 'Michael Toups', honorificSuffix: 'OD' }, { '@type': 'Person', name: 'Douglas Inns', honorificSuffix: 'OD' }],
  slogan: SITE.promise, sameAs: [SITE.facebook, SITE.podcastHome], areaServed: { '@type': 'Country', name: 'United States' },
});
const crumbsLd = (crumbs) => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...crumbs].map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(h) })) });
export const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })) });

// ---------------- the page ----------------
export const page = (p) => {
  const canonical = abs(p.canonicalPath || p.path);
  const og = p.og || 'default';
  const graph = [orgLd(), { '@type': 'WebSite', '@id': ORIGIN + '/#site', url: ORIGIN + '/', name: SITE.name, publisher: { '@id': ORIGIN + '/#org' } },
    { '@type': p.pageType || 'WebPage', '@id': canonical + '#page', url: canonical, name: p.title, description: p.description, isPartOf: { '@id': ORIGIN + '/#site' }, about: { '@id': ORIGIN + '/#org' } }];
  if (p.crumbs && p.crumbs.length) graph.push(crumbsLd(p.crumbs));
  for (const s of p.schema || []) graph.push(s);
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  const cfg = { base: base(), preview: isPreview(), gtmId: '', formEndpoint: '', spamCheck: { provider: 'turnstile', siteKey: '' }, bookingUrl: '', pageType: p.kind || 'page', place: p.place || null };
  return `<!doctype html>
<html lang="en-US" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="Vision Trends">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(deployAbs(`assets/og/${og}.jpg`))}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.ogAlt || 'Vision Trends: the doctor alliance for independent optometrists')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#15295a">
<link rel="icon" href="${asset('img/brand/favicon-48.png')}" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${asset('img/brand/apple-touch-icon.png')}">
<link rel="preload" href="${asset('fonts/figtree/800.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/outfit/regular.woff2')}" as="font" type="font/woff2" crossorigin>
${p.preload || ''}
<style>${CSS}</style>
<script>document.documentElement.className='js';${p.splash ? "try{if(!sessionStorage.getItem('vt.splash')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('splash-on');sessionStorage.setItem('vt.splash','1')}}catch(e){}" : ''}window.dataLayer=window.dataLayer||[];window.VT=${JSON.stringify(cfg)};
(function(c){if(!c.gtmId)return;var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtm.js?id='+c.gtmId;dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});document.head.appendChild(s);})(window.VT);</script>
<script type="application/ld+json">${ld}</script>
<script src="${asset('js/site.js')}" defer></script>
</head>
<body class="${cls('pg-' + (p.kind || 'page'), p.bodyClass)}">
${p.splash ? splash() : ''}
${header(p)}
<main id="main" tabindex="-1">
${p.main}
</main>
${footer()}
${stickyBar()}
${cookieBar()}
</body>
</html>
`;
};

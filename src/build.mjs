// build.mjs: render every page module in src/pages into a static site. Node builtins only, no dependencies.
//   node src/build.mjs [--out dist] [--base /] [--origin https://www.vtrends.us]
// Each src/pages/*.mjs default-exports build() -> [{ path, title, description, main, ...page options }].
// "/x/" is written as x/index.html, "/404" as 404.html. Canonicals always use the production origin; --origin only
// changes where sharing images resolve (the preview's own host), so a shared preview link unfurls correctly.
import fs from 'node:fs';
import path from 'node:path';
import { setBase, url, asset, esc, base, loadGen } from './lib/html.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const OUT = path.resolve(ROOT, opt('--out', 'dist'));
setBase(opt('--base', '/'));
const t0 = Date.now();
loadGen(path.join(ROOT, 'src/assets/img/gen'), fs, path);
const { page, setCss, setDeployOrigin } = await import('./lib/layout.mjs');
const { SITE } = await import('./content/site.mjs');
const ORIGIN = SITE.origin;
setDeployOrigin(opt('--origin', ORIGIN));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// ---- assets ----
const copyDir = (s, d) => { fs.mkdirSync(d, { recursive: true }); for (const f of fs.readdirSync(s)) { if (f === '.DS_Store') continue; const a = path.join(s, f), b = path.join(d, f === 'PROVENANCE.json' ? 'provenance.json' : f); fs.statSync(a).isDirectory() ? copyDir(a, b) : fs.copyFileSync(a, b); } };
copyDir(path.join(ROOT, 'src/assets'), path.join(OUT, 'assets'));
// CSS: concatenated in file order, light minify, inlined into every page (no render-blocking request)
const css = fs.readdirSync(path.join(ROOT, 'src/styles')).filter((f) => f.endsWith('.css')).sort().map((f) => fs.readFileSync(path.join(ROOT, 'src/styles', f), 'utf8')).join('\n')
  .replace(/__ASSETS__/g, asset(''))
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}').replace(/\s{2,}/g, ' ');
setCss(css);
fs.mkdirSync(path.join(OUT, 'assets/js'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'src/scripts'))) if (f.endsWith('.js')) fs.writeFileSync(path.join(OUT, 'assets/js', f), fs.readFileSync(path.join(ROOT, 'src/scripts', f), 'utf8').replace(/^\s*\/\*[\s\S]*?\*\/\n/, ''));

// ---- the map of independents: one SVG, fetched by the page when it approaches ----
{
  const { albers } = await import('./lib/geo.mjs');
  const states = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/us-states.json'), 'utf8')).states;
  const [hx, hy] = albers(-95.4613, 30.1658);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 975 610" aria-hidden="true" focusable="false"><defs><linearGradient id="txGlow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9adcf5"/><stop offset=".55" stop-color="#27aae1"/><stop offset="1" stop-color="#1b6fa8"/></linearGradient><filter id="txBloom" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feColorMatrix in="b" values="0 0 0 0 .15  0 0 0 0 .67  0 0 0 0 .88  0 0 0 .9 0" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g>${states.map((s) => `<path class="st${s.abbr === 'TX' ? ' is-home' : ''}" d="${s.d}" data-abbr="${s.abbr}" data-name="${esc(s.name)}"/>`).join('')}</g><g class="pin" transform="translate(${hx.toFixed(1)} ${hy.toFixed(1)})"><circle class="pulse" r="10"/><circle class="dot" r="4.5"/><text x="10" y="-10">The Woodlands</text></g></svg>`;
  fs.mkdirSync(path.join(OUT, 'assets/data'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'assets/data/us-map.svg'), svg);
}
// ---- contact card for the thank-you pages ----
fs.writeFileSync(path.join(OUT, 'assets/vision-trends.vcf'), ['BEGIN:VCARD', 'VERSION:3.0', 'N:;;;;', 'FN:Vision Trends', 'ORG:Vision Trends\\, Inc', `TEL;TYPE=WORK,VOICE:+1-832-281-2020`, `EMAIL;TYPE=WORK:${SITE.email}`, 'ADR;TYPE=WORK:;;26014 Budde Rd.;The Woodlands;TX;77380;USA', `URL:${ORIGIN}/`, 'END:VCARD', ''].join('\r\n'));

// ---- pages ----
const pagesDir = path.join(ROOT, 'src/pages');
const mods = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort();
const written = []; const seen = new Map(); const problems = [];
const fileFor = (p) => (p === '/' ? 'index.html' : p.endsWith('/') ? p.slice(1) + 'index.html' : p.slice(1) + '.html');
for (const f of mods) {
  let list;
  try { const mod = await import(path.join(pagesDir, f)); list = await mod.default(); }
  catch (e) { problems.push(`${f}: ${e.stack || e.message}`); continue; }
  for (const p of list) {
    if (seen.has(p.path)) { problems.push(`${f}: duplicate path ${p.path} (also in ${seen.get(p.path)})`); continue; }
    seen.set(p.path, f);
    const rel = fileFor(p.path);
    fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true });
    fs.writeFileSync(path.join(OUT, rel), page(p));
    written.push({ path: p.path, file: rel, title: p.title, og: p.og || 'default', kind: p.kind || 'page', h1: (p.main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '' });
  }
}

// ---- HTML site map ----
{
  const groups = [
    ['Start here', (p) => ['/', '/free-practice-analysis/', '/compare/'].includes(p)],
    ['Services', (p) => p.startsWith('/services/')],
    ['Membership', (p) => p.startsWith('/membership/')],
    ['Locations', (p) => p.startsWith('/optometry-practice-management/')],
    ['Company', (p) => ['/our-story/', '/member-stories/', '/vt-cares/', '/events/', '/contact/', '/refer-a-colleague/'].includes(p)],
    ['Resources', (p) => p.startsWith('/resources/') || p.startsWith('/vendors/') && !p.includes('thank-you')],
    ['Legal', (p) => ['/privacy/', '/terms/'].includes(p)],
  ];
  const listed = written.filter((w) => w.path !== '/404' && !w.path.includes('thank-you') && !w.path.startsWith('/options/'));
  const main = `<section class="phero phero--navy phero--slim" data-hero><div class="phero__bg"><span class="phero__scrim"></span><span class="phero__beam"></span></div><div class="wrap phero__in"><nav class="crumbs" aria-label="Breadcrumb"><ol role="list"><li><a href="${url('/')}">Home</a></li><li aria-current="page">Site map</li></ol></nav><p class="kicker">Site map</p><h1 class="h1">Every page, <em>in one place.</em></h1><p class="lede">${listed.length + 1} pages.</p></div></section>
  <section class="band band--white"><div class="wrap"><div class="smapgrid">${groups.map(([h, fn]) => { const items = listed.filter((w) => fn(w.path)); return items.length ? `<div class="belief lenscard"><h2 class="h3">${esc(h)}</h2><ul role="list" class="smap">${items.map((w) => `<li><a href="${url(w.path)}">${esc(w.title.replace(/ \| Vision Trends$/, ''))}</a></li>`).join('')}</ul></div>` : ''; }).join('')}</div></div></section>`;
  const p = { path: '/sitemap/', kind: 'sitemap', og: 'default', title: 'Site Map | Vision Trends', description: 'Every page on the Vision Trends website: services, membership, locations, our story, resources and legal pages.', crumbs: [['Site map', '/sitemap/']], main };
  fs.mkdirSync(path.join(OUT, 'sitemap'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'sitemap/index.html'), page(p));
  written.push({ path: '/sitemap/', file: 'sitemap/index.html', title: p.title, og: 'default', kind: 'sitemap', h1: '' });
}

// ---- redirects: old vtrends.us addresses (incl. ?hsLang=en-us) ----
const REDIRECTS = [
  ['/about', '/our-story/'], ['/solutions', '/services/'], ['/vendor-partners', '/vendors/'], ['/membership', '/membership/'],
  ['/blog', '/resources/'], ['/blog/all', '/resources/'], ['/blog/topic/insider', '/resources/'], ['/blog/author/richard-kattouf-o-d-d-o-s', '/resources/'], ['/blog/sample-post', '/resources/'],
  ['/vt-sample-blog', '/resources/'], ['/vt-sample-blog/all', '/resources/'],
];
const nl = [];
for (const [from, to] of REDIRECTS) { nl.push(`${from} hsLang=:lang ${to} 301`); if (from !== '/membership') nl.push(`${from} ${to} 301`); nl.push(`${from}/ ${to} 301`); }
nl.unshift('/ hsLang=:lang / 301');
nl.push('/blog/* /resources/ 301', '/vt-sample-blog/* /resources/ 301', '/about/* /our-story/ 301');
fs.writeFileSync(path.join(OUT, '_redirects'), '# Old vtrends.us addresses -> new pages (Netlify / Cloudflare Pages syntax). Query variants (?hsLang=en-us) included.\n' + nl.join('\n') + '\n');
// static stubs so a host without redirect rules (and the GitHub Pages preview) still lands on the right page
for (const [from, to] of REDIRECTS) {
  if (from === '/membership') continue;
  const rel = ['/about', '/solutions', '/vendor-partners'].includes(from) ? from.slice(1) + '.html' : from.slice(1) + '/index.html';
  if (fs.existsSync(path.join(OUT, rel))) continue;
  fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true });
  fs.writeFileSync(path.join(OUT, rel), `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><title>Moved | Vision Trends</title><link rel="canonical" href="${ORIGIN}${to}"><meta http-equiv="refresh" content="0; url=${url(to)}"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><p>This page moved to <a href="${url(to)}">${ORIGIN}${to}</a>.</p></body></html>`);
}
fs.writeFileSync(path.join(ROOT, 'docs/redirects.csv'), 'old_url,new_url,status\n' + REDIRECTS.flatMap(([f, t]) => [[f, t], [f + '?hsLang=en-us', t]]).map(([f, t]) => `${ORIGIN}${f},${ORIGIN}${t},301`).join('\n') + `\n${ORIGIN}/?hsLang=en-us,${ORIGIN}/,301\n`);

// ---- XML sitemaps, split: core, services, states, counties, cities ----
const loc = (w) => w.path.replace(/^\/optometry-practice-management\//, '').split('/').filter(Boolean).length;
const buckets = { core: [], services: [], states: [], counties: [], cities: [] };
for (const w of written) {
  if (w.path === '/404' || w.path.includes('thank-you') || w.path.startsWith('/options/')) continue;
  if (w.path.startsWith('/services/')) buckets.services.push(w);
  else if (w.path.startsWith('/optometry-practice-management/') && loc(w) === 1) buckets.states.push(w);
  else if (w.path.startsWith('/optometry-practice-management/') && loc(w) === 2) buckets.counties.push(w);
  else if (w.path.startsWith('/optometry-practice-management/') && loc(w) === 3) buckets.cities.push(w);
  else buckets.core.push(w);
}
const today = new Date().toISOString().slice(0, 10);
for (const [k, list] of Object.entries(buckets)) fs.writeFileSync(path.join(OUT, `sitemap-${k}.xml`), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.map((w) => `<url><loc>${ORIGIN}${w.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(buckets).map((k) => `<sitemap><loc>${ORIGIN}/sitemap-${k}.xml</loc><lastmod>${today}</lastmod></sitemap>`).join('\n')}\n</sitemapindex>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# Vision Trends\n\n> The doctor alliance for independent optometrists, founded in 2007 by Dr. Michael Toups and Dr. Douglas Inns and run from The Woodlands, Texas. Membership: Silver $249, Gold $499, Platinum $749 a month.\n\n## Key pages\n${['/', '/membership/', '/services/', '/free-practice-analysis/', '/compare/', '/our-story/', '/optometry-practice-management/', '/resources/', '/contact/'].map((p) => `- [${(written.find((w) => w.path === p) || {}).title || p}](${ORIGIN}${p})`).join('\n')}\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'pages.json'), JSON.stringify(written.map(({ path: p, file, title, og, kind, h1 }) => ({ path: p, file, title, og, kind, h1: h1.replace(/<[^>]+>/g, '') })), null, 1));

if (problems.length) console.error('BUILD PROBLEMS:\n' + problems.join('\n'));
console.log(`built ${written.length} pages from ${mods.length} modules into ${path.relative(ROOT, OUT) || '.'} (base ${base()}) in ${Date.now() - t0} ms; css ${(css.length / 1024).toFixed(1)} KB`);
if (problems.length) process.exit(1);

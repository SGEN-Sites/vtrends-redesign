// check-site.mjs: deterministic checks over a built folder (no browser, no network).
//   node tools/check-site.mjs [dir=dist] [base=/]
// Fails on: an internal href/src that resolves to no file; href="#" or an empty href; any google.com link; a mailto
// link whose label does not say it is an email; a misspelled vtrends.us address; a page without exactly one <h1>;
// a title not ending "| Vision Trends"; a duplicate or short meta description; a noindex; a page without og:image
// or JSON-LD; an <img> without an alt attribute; a tier button that does not preselect its tier; a service card
// whose link is not that service's page.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve(process.argv[2] || 'dist');
const BASE = process.argv[3] || '/';
const files = []; (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : f.endsWith('.html') && files.push(p); } })(DIR);
const resolve = (u) => {
  let p = decodeURIComponent(u.split('#')[0].split('?')[0]);
  if (!p) return true;
  if (!p.startsWith(BASE)) return null;
  p = '/' + p.slice(BASE.length);
  for (const t of [p, p + '.html', path.join(p, 'index.html')]) { const f = path.join(DIR, t); if (fs.existsSync(f) && fs.statSync(f).isFile()) return f; }
  return false;
};
const EMAILS = new Set(['memberservices@vtrends.us']);
const issues = []; const broken = new Map(); const descs = new Map(); let links = 0, pages = 0;
const SERVICE_SLUGS = fs.existsSync(path.join(DIR, 'services')) ? fs.readdirSync(path.join(DIR, 'services')).filter((f) => fs.statSync(path.join(DIR, 'services', f)).isDirectory()) : [];
for (const f of files) {
  const h = fs.readFileSync(f, 'utf8'); const rel = path.relative(DIR, f);
  const isStub = /http-equiv="refresh"/.test(h);
  for (const m of h.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    links++;
    const href = (m[1].match(/\shref="([^"]*)"/) || [])[1];
    const label = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (href === undefined) { issues.push(`${rel}: <a> without href ("${label.slice(0, 40)}")`); continue; }
    if (href === '' || href === '#') issues.push(`${rel}: dead href="${href}" ("${label.slice(0, 40)}")`);
    if (/google\.com/i.test(href)) issues.push(`${rel}: google.com link ${href}`);
    if (href.startsWith('mailto:')) { const addr = href.slice(7).split('?')[0]; if (!EMAILS.has(addr)) issues.push(`${rel}: unexpected/misspelled email ${addr}`); if (!/@|email/i.test(label)) issues.push(`${rel}: mailto disguised as a page ("${label}")`); }
    if (/^(https?:|mailto:|tel:|data:)/.test(href) || href.startsWith('#')) continue;
    const r = resolve(href.replace(/&amp;/g, '&'));
    if (r === false) { if (!broken.has(href)) broken.set(href, []); broken.get(href).push(rel); }
    if (/data-tier="(silver|gold|platinum)"/.test(m[1]) && !/[?&]tier=(silver|gold|platinum)/.test(href)) issues.push(`${rel}: tier button without tier preselect ${href}`);
  }
  for (const m of h.matchAll(/\s(?:src|poster|data-src)="([^"]+)"/g)) { const u = m[1]; if (/^(https?:|data:)/.test(u)) continue; if (resolve(u) === false) { if (!broken.has(u)) broken.set(u, []); broken.get(u).push(rel); } }
  for (const m of h.matchAll(/\ssrcset="([^"]+)"/g)) for (const part of m[1].split(',')) { const u = part.trim().split(/\s+/)[0]; if (u && !/^https?:/.test(u) && resolve(u) === false) { if (!broken.has(u)) broken.set(u, []); broken.get(u).push(rel); } }
  if (/hscultz|vtrends\.com\b/i.test(h)) issues.push(`${rel}: misspelled address text`);
  for (const m of h.matchAll(/<img\b([^>]*)>/g)) if (!/\salt="/.test(m[1])) issues.push(`${rel}: <img> without alt`);
  // service cards link to their own page
  for (const m of h.matchAll(/<article class="svc[^"]*"[\s\S]*?<h3 class="svc__h"><a href="([^"]+)">([^<]+)<\/a>/g)) { const slug = m[1].replace(/\/$/, '').split('/').pop(); if (!SERVICE_SLUGS.includes(slug)) issues.push(`${rel}: service card "${m[2]}" -> ${m[1]}`); }
  if (isStub) continue;
  pages++;
  const h1 = (h.match(/<h1\b/g) || []).length; if (h1 !== 1) issues.push(`${rel}: ${h1} <h1>`);
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  if (!/ \| Vision Trends$/.test(title)) issues.push(`${rel}: title "${title}"`);
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (desc.length < 50) issues.push(`${rel}: short description (${desc.length})`);
  if (desc && rel !== '404.html') { if (descs.has(desc)) issues.push(`${rel}: duplicate description (also ${descs.get(desc)})`); else descs.set(desc, rel); }
  if (/noindex/i.test(h)) issues.push(`${rel}: noindex`);
  if (!/property="og:image" content="[^"]+\.jpg"/.test(h)) issues.push(`${rel}: no og:image`);
  if (!/application\/ld\+json/.test(h)) issues.push(`${rel}: no JSON-LD`);
  if (!/<link rel="canonical" href="https:\/\/www\.vtrends\.us\//.test(h)) issues.push(`${rel}: no canonical`);
}
console.log(`pages ${pages} (+ ${files.length - pages} redirect stubs), links ${links}`);
console.log(`broken internal references: ${broken.size}`); [...broken].slice(0, 40).forEach(([u, on]) => console.log(`  ${u}  <- ${on.slice(0, 3).join(', ')}${on.length > 3 ? ` (+${on.length - 3})` : ''}`));
console.log(`issues: ${issues.length}`); [...new Set(issues)].slice(0, 60).forEach((x) => console.log('  ' + x));
const fail = broken.size || issues.length;
console.log(fail ? 'CHECK-SITE: FAIL' : 'CHECK-SITE: PASS'); process.exit(fail ? 1 : 0);

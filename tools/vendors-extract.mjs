// vendors-extract.mjs: build src/content/vendors.json from the 2026-11-27 build's vendor directory (each name was
// read from the logo itself and cross-checked with the live alt text), mapped to the WebP files that
// tools/prep-assets.py wrote. Categories and order are the live page's (audit/raw/vendor-partners.html).
//   node tools/vendors-extract.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const h = fs.readFileSync(path.join(ROOT, 'audit/previous-build/dist/vendor-partners/index.html'), 'utf8');
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"');
const cats = []; let cur = null;
for (const m of h.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>|<img\b([^>]*)>/gi)) {
  if (m[1] !== undefined) { cur = { name: dec(m[1].replace(/<[^>]+>/g, '').trim()), vendors: [] }; cats.push(cur); continue; }
  if (!cur) continue;
  const g = (k) => (m[2].match(new RegExp(`\\s${k}="([^"]*)"`)) || [])[1] || '';
  if (!/vendors\//.test(g('src'))) continue;
  const file = g('src').split('/').pop();
  const stem = file.replace(/\.[a-z0-9]+$/i, '');
  const webp = fs.existsSync(path.join(ROOT, 'src/assets/img/vendors', stem + '.webp')) ? `img/vendors/${stem}.webp` : (fs.existsSync(path.join(ROOT, 'src/assets/img/vendors', file)) ? `img/vendors/${file}` : null);
  cur.vendors.push({ name: dec(g('alt')).replace(/ logo$/, ''), logo: webp });
}
const out = cats.filter((c) => c.vendors.length);
const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
out.forEach((c) => (c.slug = slug(c.name)));
const unique = new Set(out.flatMap((c) => c.vendors.map((v) => v.name)));
const missing = out.flatMap((c) => c.vendors.filter((v) => !v.logo).map((v) => v.name));
fs.writeFileSync(path.join(ROOT, 'src/content/vendors.json'), JSON.stringify({
  source: 'https://www.vtrends.us/vendor-partners (captured 2026-12-01); names read from each logo',
  placements: out.reduce((n, c) => n + c.vendors.length, 0), unique: unique.size, categories: out,
}, null, 1));
console.log(`categories ${out.length}, placements ${out.reduce((n, c) => n + c.vendors.length, 0)}, unique vendors ${unique.size}, missing logo files ${missing.length} ${missing.join(', ')}`);

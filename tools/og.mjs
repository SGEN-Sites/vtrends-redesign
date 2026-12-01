// og.mjs: render one 1200x630 sharing image per page group (headless Chromium, the site's own fonts and imagery).
//   node tools/og.mjs <served-origin>        e.g. http://localhost:8791   (reads dist/pages.json)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PW_CORE || 'playwright-core');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const O = process.argv[2] || 'http://localhost:8791';
const pages = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/pages.json'), 'utf8'));
const BG = { home: 'gen/hero-exam-lane-1600', services: 'gen/optical-lab-edger-1600', membership: 'gen/exam-room-window-1600', 'cold-start': 'gen/practice-exterior-1600', 'multi-location': 'gen/frames-wall-1600', fpa: 'gen/phoropter-closeup-1400', story: 'events/event-1-cine-1440', stories: 'events/event-3-cine-1440', cares: 'gen/exam-room-window-1600', events: 'events/event-2-cine-1440', compare: 'gen/lens-blanks-1400', vendors: 'gen/frames-wall-1600', partner: 'gen/optical-lab-edger-1600', resources: 'gen/trial-lens-kit-1400', podcast: 'gen/trial-lens-kit-1400', contact: 'gen/exam-room-window-1600', refer: 'gen/slit-lamp-exam-1600', locations: 'gen/hero-exam-lane-1600', default: 'gen/hero-exam-lane-1600' };
const SVC = { 'insurance-billing-credentialing': 'front-desk', 'vt-lab-solutions': 'optical-lab-edger', 'merchant-processing': 'checkout-terminal', 'practice-valuation': 'owner-office', 'doctor-buy-in-financing': 'slit-lamp-exam', 'practice-sales-acquisition': 'practice-exterior', 'business-insurance': 'practice-exterior', 'bookkeeping-fractional-accounting': 'owner-office', 'staff-training': 'training-session', 'vendor-savings-analytics': 'frames-wall' };
const pickBg = (og) => { if (og.startsWith('svc-')) { const n = SVC[og.slice(4)]; return 'gen/' + n + (['checkout-terminal'].includes(n) ? '-1400' : '-1600'); } if (og.startsWith('loc-')) return 'gen/hero-exam-lane-1600'; return BG[og] || BG.default; };
const groups = new Map(); for (const p of pages) if (!groups.has(p.og)) groups.set(p.og, p);
const outDir = path.join(ROOT, 'src/assets/og'); fs.mkdirSync(outDir, { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
await pg.goto(O + '/404.html'); // same origin as the fonts, so @font-face loads without CORS headers
for (const [og, p] of groups) {
  const title = (p.h1 || p.title.replace(/ \| Vision Trends$/, '')).replace(/\s+/g, ' ').trim();
  const kicker = og === 'home' ? 'The doctor alliance for independent optometrists' : p.title.replace(/ \| Vision Trends$/, '');
  const bg = pickBg(og);
  const html = `<!doctype html><html><head><style>
  @font-face{font-family:F;font-weight:800;src:url(${O}/assets/fonts/figtree/800.woff2)}@font-face{font-family:O;src:url(${O}/assets/fonts/outfit/regular.woff2)}@font-face{font-family:C;src:url(${O}/assets/fonts/cinzel/500.woff2)}
  *{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;background:#0b1838;color:#fff;font-family:O}
  .bg{position:absolute;inset:0;background:url(${O}/assets/img/${bg}.webp) 70% 50%/cover}
  .s{position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,18,44,.97) 0%,rgba(8,18,44,.9) 45%,rgba(8,18,44,.35) 80%,rgba(8,18,44,.2)),radial-gradient(500px 300px at 85% 0,rgba(39,170,225,.3),transparent 60%)}
  .lens{position:absolute;right:70px;top:115px;width:400px;height:400px;border-radius:50%;box-shadow:0 0 0 10px rgba(11,24,56,.6),0 0 0 12px #27aae1,0 30px 60px rgba(0,0,0,.5);background:url(${O}/assets/img/${bg}.webp) 65% 45%/auto 150%;}
  .lens:after{content:"";position:absolute;inset:8%;border-radius:50%;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.28),transparent 45%)}
  .c{position:absolute;left:70px;top:70px;bottom:70px;width:600px;display:flex;flex-direction:column}
  img.l{width:200px;margin-bottom:auto}
  .k{font:800 17px F;letter-spacing:.16em;text-transform:uppercase;color:#9fb9e6;margin-bottom:18px}
  h1{font:800 ${title.length > 48 ? 46 : title.length > 30 ? 56 : 68}px/1.04 F;letter-spacing:-.02em;margin-bottom:22px}
  p{font:500 18px C;letter-spacing:.14em;text-transform:uppercase;color:#cfe0ff}</style></head><body><div class="bg"></div><div class="s"></div><div class="lens"></div>
  <div class="c"><img class="l" src="${O}/assets/img/brand/vt-logo-white-720.webp"><div class="k">${kicker.replace(/</g, '&lt;')}</div><h1>${title.replace(/</g, '&lt;')}</h1><p>Strength. Clarity. Partnership.</p></div></body></html>`;
  await pg.setContent(html, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(outDir, og + '.jpg'), type: 'jpeg', quality: 82 });
  process.stdout.write(og + ' ');
}
await b.close(); console.log(`\n${groups.size} sharing images -> src/assets/og/`);

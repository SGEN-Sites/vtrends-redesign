// fetch-build-data.mjs: one-time downloads the build needs (open-licence inputs only). Node builtins only.
//   node tools/fetch-build-data.mjs
// 1. Cinzel 500, latin subset (SIL OFL), from Google Fonts -> src/assets/fonts/cinzel/500.woff2
// 2. us-atlas@3 states-albers-10m.json (ISC; geometry from the US Census Bureau) -> audit/data/geo/
// Re-running overwrites. Nothing secret is read or sent.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const save = (rel, buf) => { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, buf); return buf.length; };

try {
  const css = await (await fetch('https://fonts.googleapis.com/css2?family=Cinzel:wght@500&display=swap', { headers: { 'User-Agent': UA } })).text();
  for (const [, sub, body] of css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{([\s\S]*?)\}/g)) {
    if (sub !== 'latin') continue;
    const u = body.match(/url\((https:[^)]+\.woff2)\)/)[1];
    const n = save('src/assets/fonts/cinzel/500.woff2', Buffer.from(await (await fetch(u)).arrayBuffer()));
    console.log('cinzel latin woff2', n, 'bytes');
  }
} catch (e) { console.log('cinzel FAILED', e.message); }

try {
  const topo = await (await fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/states-albers-10m.json')).text();
  console.log('us-atlas states', save('audit/data/geo/states-albers-10m.json', Buffer.from(topo)), 'bytes');
  const pkg = await (await fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/package.json')).json();
  console.log('us-atlas', pkg.version, pkg.license);
} catch (e) { console.log('us-atlas FAILED', e.message); }

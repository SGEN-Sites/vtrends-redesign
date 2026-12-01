// html.mjs: tiny helpers shared by every template. Node builtins only.
// Every internal URL goes through url()/asset() so the same build serves from "/" or a GitHub Pages subpath.
let BASE = '/';
let PREVIEW = false;
export const setBase = (b) => { BASE = b.endsWith('/') ? b : b + '/'; };
export const base = () => BASE;
export const setPreview = (v) => { PREVIEW = !!v; };
export const isPreview = () => PREVIEW;

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const attr = (o) => Object.entries(o).filter(([, v]) => v !== false && v != null && v !== '').map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v)}"`)).join('');
export const cls = (...a) => a.filter(Boolean).join(' ');
export const slugify = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[’'"]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
export const fmt = (n) => Number(n).toLocaleString('en-US');

export const url = (p = '/') => {
  if (/^(https?:|mailto:|tel:|data:)/.test(p)) return p;
  return BASE + String(p).replace(/^\//, '');
};
export const asset = (p) => BASE + 'assets/' + String(p).replace(/^\//, '');

// A fact we do not have yet. Rendered literally so the client sees every open item on the page.
export const confirm = (what = '') => `<mark class="confirm" title="Open item: to confirm with Vision Trends before launch">[CONFIRM WITH CLIENT${what ? ': ' + esc(what) : ''}]</mark>`;

// A cited figure: value + dated source link (opens in a new tab).
// a date in a source never breaks across lines ("26 Feb 2023", "Feb 24, 2026"); words before it still can
// a hyphenated word in a short title never splits at its hyphen
export const keepWords = (t) => t.replace(/(\S*\w-\w\S*)/g, '<span class="nw">$1</span>');
export const keepDate = (t) => t.replace(/\b(\d{1,2}) ([A-Z][a-z]+) (\d{4})\b/g, '$1&nbsp;$2&nbsp;$3').replace(/\b([A-Z][a-z]+) (\d{1,2}), (\d{4})\b/g, '$1&nbsp;$2,&nbsp;$3');
export const cite = (src) => src ? `<a class="cite" href="${esc(src.url)}" target="_blank" rel="noopener">${keepDate(esc(src.label))}${src.date ? ', ' + keepDate(esc(src.date)) : ''}<span class="sr-only"> (opens in a new tab)</span></a>` : '';

// external link helper (north-east arrow, new tab)
export const ext = (href, label, c = '') => `<a class="${cls('ext', c)}" href="${esc(href)}" target="_blank" rel="noopener">${label}${icon('arrow-ne', 'ico--sm')}<span class="sr-only"> (opens in a new tab)</span></a>`;

// icons: one stroke family on a 24 grid, 1.6 stroke, currentColor
const P = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  'arrow-ne': '<path d="M7 17 17 7M8 7h9v9"/>',
  'arrow-l': '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h12"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  pin: '<path d="M12 21s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z"/><circle cx="12" cy="9" r="2.6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  dash: '<path d="M7 12h10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  lens: '<circle cx="12" cy="12" r="8.5"/><path d="M7.5 9.5a5 5 0 0 1 4-3"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  flask: '<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3"/><path d="M7.5 14h9"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  scale: '<path d="M12 4v16M5 20h14M6 8h12M6 8l-3 6a3 3 0 0 0 6 0zM18 8l-3 6a3 3 0 0 0 6 0z"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>',
  handshake: '<path d="m3 12 4-4 4 2 3-2 7 5"/><path d="m7 8-4 4 6 6 2-2M14 10l4 4-3 3-2-2M11 16l2 2"/>',
  umbrella: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6.5a2 2 0 0 1-4 0"/>',
  ledger: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  people: '<circle cx="9" cy="8.5" r="3.3"/><path d="M3 19.5a6 6 0 0 1 12 0"/><circle cx="17" cy="9.5" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.4"/>',
  heart: '<path d="M12 20s-7.5-4.6-9-9.5A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 9 3.5C19.5 15.4 12 20 12 20z"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  pause: '<path d="M8 5h3v14H8zM13 5h3v14h-3z"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  store: '<path d="M4 9h16l-1-4H5zM5 9v11h14V9M9 20v-6h6v6"/>',
  seed: '<path d="M12 21v-8M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  quote: '<path d="M9 7H5v6h4v-2a4 4 0 0 1-4 4M19 7h-4v6h4v-2a4 4 0 0 1-4 4"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  dial: '<circle cx="12" cy="12" r="8.5"/><path d="M12 12 16 7.5"/><circle cx="12" cy="12" r="1.6"/>',
  building: '<path d="M4 21V5l8-2v18M12 7h8v14M7 8h2M7 12h2M7 16h2M15 11h2M15 15h2"/>',
  arrowDown: '<path d="M12 4v15M6 13l6 6 6-6"/>',
};
export const icon = (n, c = '') => `<svg class="${cls('ico', c)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

// <img> for a generated still. Widths and pixel sizes come from the files actually on disk (loadGen), so the
// markup never names a width that was not produced; before the files exist it falls back to the requested widths.
const GEN = new Map();
const webpSize = (b) => { // RIFF....WEBPVP8X|VP8 |VP8L
  const t = b.toString('ascii', 12, 16);
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  return null;
};
export const loadGen = (dir, fs, path) => {
  GEN.clear();
  if (!fs.existsSync(dir)) return 0;
  for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+?)-(\d+)\.webp$/); if (!m || f.includes('-phone-')) continue;
    const sz = webpSize(fs.readFileSync(path.join(dir, f)).subarray(0, 40)); if (!sz) continue;
    if (!GEN.has(m[1])) GEN.set(m[1], []);
    GEN.get(m[1]).push({ w: sz[0], h: sz[1], file: f });
  }
  for (const v of GEN.values()) v.sort((a, b) => a.w - b.w);
  return GEN.size;
};
export const genInfo = (name) => GEN.get(name) || null;
export const genImg = (name, { alt, c = '', sizes = '100vw', eager = false, widths = [960, 1600, 2400], ratio = 16 / 9, pick, mediaPhone } = {}) => {
  const have = GEN.get(name);
  const list = have && have.length ? have : widths.map((w) => ({ w, h: Math.round(w / ratio), file: `${name}-${w}.webp` }));
  const want = pick || 1600;
  const chosen = list.reduce((a, b) => (Math.abs(b.w - want) < Math.abs(a.w - want) ? b : a), list[0]);
  const srcset = list.map((x) => `${asset(`img/gen/${x.file}`)} ${x.w}w`).join(', ');
  const img = `<img class="${esc(c)}" src="${asset(`img/gen/${chosen.file}`)}" srcset="${srcset}" sizes="${esc(sizes)}" width="${chosen.w}" height="${chosen.h}" alt="${esc(alt)}" data-ai="generated"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  if (!mediaPhone) return img;
  return `<picture><source media="(max-width: 700px)" srcset="${asset(`img/gen/${mediaPhone}`)}" width="800" height="1000">${img}</picture>`;
};

// <img> for a real client photo with explicit size
export const photo = (file, { alt, w, h, c = '', eager = false, srcset = '', sizes = '' } = {}) =>
  `<img class="${esc(c)}" src="${asset(file)}"${srcset ? ` srcset="${esc(srcset)}" sizes="${esc(sizes || '100vw')}"` : ''} width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;

#!/usr/bin/env python3
"""prep-assets.py: turn the client's real media into right-sized web files. No AI touches these pixels.
    python3 -I tools/prep-assets.py
Sources (read only): assets/source (sr-assets download of www.vtrends.us, 2026-12-01) and audit/previous-build
(our 2026-11-27 build: extracted event photos, named vendor logos, self-hosted Figtree/Outfit).
Writes: src/assets/img/{brand,team,events}/, src/assets/img/vendors/, src/assets/fonts/, src/content/media.json
"""
import json, os, shutil, glob
from PIL import Image, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
PB = os.path.join(ROOT, 'audit/previous-build')
OUT = os.path.join(ROOT, 'src/assets')
media = {}

def save_webp(im, path, q=80, lossless=False):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=q, method=6, lossless=lossless)
    return {'file': os.path.relpath(path, OUT), 'w': im.size[0], 'h': im.size[1], 'kb': os.path.getsize(path) // 1024}

def fit_w(im, w):
    if im.size[0] <= w: return im.copy()
    return im.resize((w, round(im.size[1] * w / im.size[0])), Image.LANCZOS)

# ---- logo: split the real RGB mark by colour (black letters / ink-blue V, T, O and the eye) ----
src = glob.glob(os.path.join(ROOT, 'assets/source/*-Vision_Trends_2017_logo_RGB-01.png'))[0]
logo = Image.open(src).convert('RGBA')
logo = logo.crop(logo.getbbox())                       # 904 x 394 of ink
W, H = logo.size
px = logo.load()
ink = Image.new('RGBA', logo.size, (0, 0, 0, 0)); blue = Image.new('RGBA', logo.size, (0, 0, 0, 0))
pi, pb = ink.load(), blue.load()
for y in range(H):
    for x in range(W):
        r, g, b, a = px[x, y]
        if a == 0: continue
        (pb if b > r + 30 else pi)[x, y] = (r, g, b, a)
# the eye + O live in a box around the O (no black letters are blue, so the blue layer there is only O + eye)
EYE = (int(W * .405), 0, int(W * .835), int(H * .49))
eye = Image.new('RGBA', logo.size, (0, 0, 0, 0)); eye.paste(blue.crop(EYE), EYE[:2])
rest = blue.copy(); rest.paste(Image.new('RGBA', (EYE[2] - EYE[0], EYE[3] - EYE[1]), (0, 0, 0, 0)), EYE[:2])
base = Image.alpha_composite(ink, rest)                # everything except the eye/O
media['logo'] = {
    'full': save_webp(fit_w(logo, 720), f'{OUT}/img/brand/vt-logo-720.webp', lossless=True),
    'full360': save_webp(fit_w(logo, 360), f'{OUT}/img/brand/vt-logo-360.webp', lossless=True),
    'base': save_webp(fit_w(base, 720), f'{OUT}/img/brand/vt-logo-base-720.webp', lossless=True),
    'eye': save_webp(fit_w(eye, 720), f'{OUT}/img/brand/vt-logo-eye-720.webp', lossless=True),
    'eyeBox': [EYE[0] / W, EYE[1] / H, EYE[2] / W, EYE[3] / H], 'ratio': W / H,
}
# white version (reversed, all white) from the client's white file
wsrc = glob.glob(os.path.join(ROOT, 'assets/source/*-Vision_Trends_2017_logo_White-01.png'))[0]
wl = Image.open(wsrc).convert('RGBA'); wl = wl.crop(wl.getbbox())
media['logoWhite'] = {
    'full': save_webp(fit_w(wl, 720), f'{OUT}/img/brand/vt-logo-white-720.webp', lossless=True),
    'full360': save_webp(fit_w(wl, 360), f'{OUT}/img/brand/vt-logo-white-360.webp', lossless=True),
}
# PNG copies for structured data / email / OG (crawlers prefer PNG)
os.makedirs(f'{OUT}/img/brand', exist_ok=True)
fit_w(logo, 600).save(f'{OUT}/img/brand/vt-logo-600.png', optimize=True)
# favicon: the eye/O cropped square on white
fav = blue.crop(EYE); s = max(fav.size); sq = Image.new('RGBA', (s, s), (255, 255, 255, 0)); sq.paste(fav, ((s - fav.size[0]) // 2, (s - fav.size[1]) // 2), fav)
sq.resize((180, 180), Image.LANCZOS).save(f'{OUT}/img/brand/apple-touch-icon.png')
sq.resize((48, 48), Image.LANCZOS).save(f'{OUT}/img/brand/favicon-48.png')

# ---- team: real headshots (white studio ground), square crops centred on the face ----
TEAM = {
    'michael-toups': 'Michael-20Toups-202.png', 'troy-hall': 'Troy-20Hall.png', 'kyle-toups': 'Kyle-20Toups.png',
    'elias-malespin': 'Elias-20Malespin.png', 'erin-cochran': 'Erin-20Cochran.png', 'veronica-gonzalez': 'Veronica-20Gonzalez.png',
    'crystal-patterson': 'Crystal_Patterson_00012-Edit.jpg', 'jackie-pelkey': 'Jackie_Pelkey_00011-Edit.jpg', 'holly-schultz': 'HollySchultz00004-Edit.jpg',
}
media['team'] = {}
for slug, name in TEAM.items():
    cand = glob.glob(os.path.join(ROOT, 'assets/source', '*-' + name)) + glob.glob(os.path.join(PB, 'assets/source', '*-' + name))
    im = ImageOps.exif_transpose(Image.open(cand[0])).convert('RGB')
    w, h = im.size
    side = min(h, int(w * .62)) if w > h else w            # landscape studio frames: the subject sits centre
    left = (w - side) // 2; top = 0 if w > h else (h - side) // 4
    sq = im.crop((left, top, left + side, top + side))
    media['team'][slug] = {
        '480': save_webp(fit_w(sq, 480), f'{OUT}/img/team/{slug}-480.webp', q=80),
        '240': save_webp(fit_w(sq, 240), f'{OUT}/img/team/{slug}-240.webp', q=80),
        'source': os.path.basename(cand[0]),
    }

# ---- events: the three real event photos at full extracted resolution ----
media['events'] = {}
for i in range(3):
    im = Image.open(os.path.join(PB, f'assets/extracted/hero-{i}.png')).convert('RGB')
    media['events'][f'event-{i + 1}'] = {str(w): save_webp(fit_w(im, w), f'{OUT}/img/events/event-{i + 1}-{w}.webp', q=78) for w in (1440, 800)}

# ---- vendor logos: the pitch build's named, deduplicated files (read from the logos themselves) ----
vdir = os.path.join(PB, 'dist/assets/img/vendors')
os.makedirs(f'{OUT}/img/vendors', exist_ok=True)
media['vendors'] = {}
for f in sorted(os.listdir(vdir)):
    p = os.path.join(vdir, f); stem = os.path.splitext(f)[0]
    if f.endswith('.svg'):
        shutil.copyfile(p, f'{OUT}/img/vendors/{f}'); media['vendors'][f] = {'file': f'img/vendors/{f}', 'w': 160, 'h': 80}; continue
    try:
        im = Image.open(p).convert('RGBA')
    except Exception as e:
        print('skip vendor', f, e); continue
    bb = im.getbbox()
    if bb: im = im.crop(bb)
    # flatten onto white where the logo is opaque JPEG; keep alpha for PNG/WebP
    im.thumbnail((320, 160), Image.LANCZOS)
    media['vendors'][f] = save_webp(im, f'{OUT}/img/vendors/{stem}.webp', q=86)

# ---- fonts: self-hosted Figtree and Outfit from the pitch build (OFL); Cinzel is fetched by tools/fonts.mjs ----
for fam in ('figtree', 'outfit'):
    d = os.path.join(PB, 'dist/assets/fonts', fam)
    os.makedirs(f'{OUT}/fonts/{fam}', exist_ok=True)
    for f in os.listdir(d): shutil.copyfile(os.path.join(d, f), f'{OUT}/fonts/{fam}/{f}')

json.dump(media, open(os.path.join(ROOT, 'src/content/media.json'), 'w'), indent=1)
print('logo', media['logo']['eyeBox'], 'team', len(media['team']), 'events', len(media['events']), 'vendors', len(media['vendors']))

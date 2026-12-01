#!/usr/bin/env python3
"""grade-events.py: a cinematic colour grade for the client's own event photos (tone only: no AI, no retouching).
    python3 -I tools/grade-events.py
v2 (client: "make images look more cinematic"): filmic contrast, a matte black point, teal-navy shadows and warm
amber highlights (split tone), softer saturation, a soft highlight bloom, a vignette and fine grain.
Reads audit/previous-build/assets/extracted/hero-{0,1,2}.png; writes src/assets/img/events/event-N-cine-{1440,800}.webp."""
import os
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, 'audit/previous-build/assets/extracted')
OUT = os.path.join(ROOT, 'src/assets/img/events')
rng = np.random.default_rng(7)

def grade(im):
    a = np.asarray(im.convert('RGB'), dtype=np.float32) / 255.0
    lum = a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    # softer saturation (pull toward luminance)
    a = lum[..., None] + (a - lum[..., None]) * 0.82
    # filmic contrast: S-curve around mid grey
    x = np.clip(a, 0, 1)
    s = x * x * (3 - 2 * x)
    a = 0.35 * x + 0.65 * s
    # split tone: teal-navy shadows, warm amber highlights
    lum = a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    ws = ((1 - lum) ** 2.2 * 0.30)[..., None]
    wh = (lum ** 2.4 * 0.16)[..., None]
    shadow = np.array([0.04, 0.17, 0.24], dtype=np.float32)
    high = np.array([1.00, 0.86, 0.68], dtype=np.float32)
    a = a * (1 - ws - wh) + shadow * ws + high * wh
    # matte black point with a cool cast, soft highlight roll-off
    a = 0.045 + a * (0.93 - 0.045)
    a[..., 2] += 0.012
    # bloom: blurred highlights screened back in
    hi = np.clip((a - 0.72) / 0.28, 0, 1)
    hi_img = Image.fromarray((hi * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=max(6, im.size[0] // 120)))
    bloom = np.asarray(hi_img, dtype=np.float32) / 255.0
    a = 1 - (1 - a) * (1 - bloom * 0.16)
    # vignette toward the edges (the diamond crop shows the centre)
    h, w = a.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2) / np.sqrt(2)
    a *= (1 - 0.34 * np.clip(d - 0.28, 0, 1) ** 1.4)[..., None]
    # fine grain
    a += rng.normal(0, 0.011, size=a.shape[:2]).astype(np.float32)[..., None]
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))

for i in range(3):
    im = grade(Image.open(os.path.join(SRC, f'hero-{i}.png')))
    for wd in (1440, 800):
        out = im if im.size[0] <= wd else im.resize((wd, round(im.size[1] * wd / im.size[0])), Image.LANCZOS)
        f = os.path.join(OUT, f'event-{i + 1}-cine-{wd}.webp')
        out.save(f, 'WEBP', quality=88, method=6)
        print(os.path.basename(f), out.size, os.path.getsize(f) // 1024, 'KB')

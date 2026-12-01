#!/usr/bin/env python3
"""grade-events.py: a cinematic colour grade for the client's own event photos (no AI, no retouching: tone only).
    python3 -I tools/grade-events.py
Filmic contrast curve, slightly lifted blacks, a little less saturation, navy-teal in the shadows and a warm touch
in the highlights, so the three real photos sit with the generated scenes as one set.
Reads audit/previous-build/assets/extracted/hero-{0,1,2}.png; writes src/assets/img/events/event-N-cine-{1440,800}.webp."""
import os
from PIL import Image, ImageEnhance

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, 'audit/previous-build/assets/extracted')
OUT = os.path.join(ROOT, 'src/assets/img/events')

def curve(v):  # gentle S-curve with lifted blacks and soft highlights, 0..255 -> 0..255
    x = v / 255.0
    s = x * x * (3 - 2 * x)          # smoothstep
    y = 0.55 * x + 0.45 * s          # blend: mild contrast
    y = 0.045 + y * (0.955 - 0.045)  # lift blacks, roll highlights
    return max(0, min(255, round(y * 255)))
LUT = [curve(i) for i in range(256)]
SHADOW = (21, 52, 92)     # navy-teal
HIGHLIGHT = (255, 238, 220)

def grade(im):
    im = im.convert('RGB')
    im = ImageEnhance.Color(im).enhance(0.84)
    im = im.point(LUT * 3)
    px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255.0
            ws = (1 - lum) ** 2 * 0.16
            wh = lum ** 2 * 0.07
            px[x, y] = (round(r * (1 - ws - wh) + SHADOW[0] * ws + HIGHLIGHT[0] * wh),
                        round(g * (1 - ws - wh) + SHADOW[1] * ws + HIGHLIGHT[1] * wh),
                        round(b * (1 - ws - wh) + SHADOW[2] * ws + HIGHLIGHT[2] * wh))
    return im

for i in range(3):
    im = grade(Image.open(os.path.join(SRC, f'hero-{i}.png')))
    for w in (1440, 800):
        out = im if im.size[0] <= w else im.resize((w, round(im.size[1] * w / im.size[0])), Image.LANCZOS)
        f = os.path.join(OUT, f'event-{i + 1}-cine-{w}.webp')
        out.save(f, 'WEBP', quality=88, method=6)
        print(os.path.basename(f), out.size, os.path.getsize(f) // 1024, 'KB')

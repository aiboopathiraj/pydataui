#!/usr/bin/env python3
"""Generate the 1200x630 Open Graph card for the PyDataUI docs site.

Run from docs-site/:  python3 scripts/og.py
Requires Pillow (PIL). macOS system fonts are used; fall back to DejaVu if absent.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
OUT = Path(__file__).resolve().parent.parent / "public" / "og.png"


def font(candidates, size):
    for path, index in candidates:
        try:
            return ImageFont.truetype(path, size, index=index)
        except OSError:
            continue
    return ImageFont.load_default(size)


BOLD = [("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 0), ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 0)]
REGULAR = [("/System/Library/Fonts/Supplemental/Arial.ttf", 0), ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 0)]
MONO = [("/System/Library/Fonts/Menlo.ttc", 0), ("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", 0)]
MONO_BOLD = [("/System/Library/Fonts/Menlo.ttc", 1), ("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", 0)]


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


# Background: deep navy -> violet gradient with two soft glows.
img = Image.new("RGB", (W, H), "#070812")
px = img.load()
top_left, bottom_right = (7, 8, 18), (18, 10, 40)
for y in range(H):
    for x in range(W):
        px[x, y] = lerp(top_left, bottom_right, (x / W) * 0.65 + (y / H) * 0.35)

glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse((720, -220, 1380, 420), fill=(139, 92, 246, 120))
gd.ellipse((-220, 360, 420, 900), fill=(34, 211, 238, 70))
glow = glow.filter(ImageFilter.GaussianBlur(105))
img = Image.alpha_composite(img.convert("RGBA"), glow)

# Subtle grid dots.
dots = Image.new("RGBA", (W, H), (0, 0, 0, 0))
dd = ImageDraw.Draw(dots)
for gy in range(28, H, 36):
    for gx in range(28, W, 36):
        dd.ellipse((gx, gy, gx + 2, gy + 2), fill=(255, 255, 255, 14))
img = Image.alpha_composite(img, dots)

d = ImageDraw.Draw(img)

# Logo mark.
logo_box = (80, 66, 152, 138)
grad = Image.new("RGBA", (72, 72), (0, 0, 0, 0))
gp = grad.load()
c1, c2, c3 = (99, 102, 241), (168, 85, 247), (34, 211, 238)
for yy in range(72):
    for xx in range(72):
        t = (xx + yy) / 142
        c = lerp(c1, c2, t * 2) if t < 0.5 else lerp(c2, c3, (t - 0.5) * 2)
        gp[xx, yy] = (*c, 255)
mask = Image.new("L", (72, 72), 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 71, 71), radius=18, fill=255)
img.paste(grad, (logo_box[0], logo_box[1]), mask)
d = ImageDraw.Draw(img)
d.text((116, 102), "P", font=font(BOLD, 46), fill="white", anchor="mm")

# Wordmark.
d.text((176, 102), "PyDataUI", font=font(BOLD, 66), fill="#ffffff", anchor="lm")
fw = d.textlength("PyDataUI", font=font(BOLD, 66))
pill_x = int(176 + fw + 22)
d.rounded_rectangle((pill_x, 78, pill_x + 108, 114), radius=18, fill=(255, 255, 255, 18), outline=(129, 140, 248, 150), width=2)
d.text((pill_x + 54, 96), "v2.26.1", font=font(MONO_BOLD, 22), fill="#c7d2fe", anchor="mm")

# Headline + subhead.
d.text((80, 178), "Streamlit-simple Python UI on real FastAPI.", font=font(BOLD, 46), fill="#f8fafc")
d.text((82, 248), "Reactive Python apps, automatic REST & Swagger, 52 themes — zero JavaScript.", font=font(REGULAR, 26), fill="#94a3b8")

# Code window.
cx0, cy0, cx1, cy1 = 80, 312, 1120, 566
d.rounded_rectangle((cx0, cy0, cx1, cy1), radius=18, fill="#0b0e1c", outline="#2b3154", width=2)
d.line((cx0, cy0 + 42, cx1, cy0 + 42), fill="#20263f", width=2)
for i, color in enumerate(((255, 95, 86), (255, 189, 46), (39, 201, 63))):
    d.ellipse((cx0 + 22 + i * 24, cy0 + 15, cx0 + 36 + i * 24, cy0 + 29), fill=color)
d.text((cx1 - 22, cy0 + 21), "app.py", font=font(MONO, 17), fill="#64748b", anchor="rm")

code = [
    [("import ", "#c084fc"), ("pydataui", "#e2e8f0"), (" as ", "#c084fc"), ("pdu", "#e2e8f0")],
    [("pdu", "#e2e8f0"), (".set_page_config(", "#93c5fd"), ('title=', "#fca5a5"), ('"Revenue"', "#86efac"), (", ", "#64748b"), ('theme=', "#fca5a5"), ('"linear"', "#86efac"), (")", "#93c5fd")],
    [("with ", "#c084fc"), ("pdu", "#e2e8f0"), (".sidebar():", "#93c5fd"), ("  pdu", "#e2e8f0"), (".selectbox(", "#93c5fd"), ('"Region"', "#86efac"), (", [", "#e2e8f0"), ('"All"', "#86efac"), (", ", "#64748b"), ('"EMEA"', "#86efac"), ("], ", "#e2e8f0"), ('key=', "#fca5a5"), ('"region"', "#86efac"), (")", "#93c5fd")],
    [("pdu", "#e2e8f0"), (".metric(", "#93c5fd"), ('"Revenue"', "#86efac"), (", ", "#64748b"), ('"$318k"', "#86efac"), (", ", "#64748b"), ('delta=', "#fca5a5"), ('"+12.4%"', "#86efac"), (")", "#93c5fd")],
    [("pdu", "#e2e8f0"), (".line_chart(", "#93c5fd"), ("[42, 55, 48, 61, 58, 74, 69]", "#fcd34d"), (")", "#93c5fd"), ("      # 52 themes", "#475569")],
]
mono = font(MONO, 22)
for i, segments in enumerate(code):
    x = cx0 + 28
    y = cy0 + 62 + i * 34
    for text, color in segments:
        d.text((x, y), text, font=mono, fill=color)
        x += d.textlength(text, font=mono)

# Bottom line: URL + stats pills.
d.text((82, 588), "github.com/aiboopathiraj/pydataui", font=font(MONO_BOLD, 20), fill="#a5b4fc")
stats = ["Pure Python", "FastAPI native", "MIT"]
sx = W - 80
for label in reversed(stats):
    tw = d.textlength(label, font=font(BOLD, 17))
    box_w = int(tw + 30)
    sx -= box_w
    d.rounded_rectangle((sx, 579, sx + box_w, 609), radius=15, fill=(255, 255, 255, 16), outline="#334155", width=1)
    d.text((sx + box_w / 2, 594), label, font=font(BOLD, 17), fill="#cbd5e1", anchor="mm")
    sx -= 10

OUT.parent.mkdir(parents=True, exist_ok=True)
img.convert("RGB").save(OUT, "PNG", optimize=True)
print(f"wrote {OUT} ({OUT.stat().st_size / 1024:.0f} KB)")

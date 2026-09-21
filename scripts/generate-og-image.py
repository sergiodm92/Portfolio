#!/usr/bin/env python3
"""
Generates the Open Graph preview card (public/og-image.png, 1200x630).

Run it again whenever the headline or palette changes:
    python3 scripts/generate-og-image.py

Palette mirrors the engineer landing (src/landings/engineer/index.js).
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (10, 14, 19)          # #0a0e13
MINT = (52, 211, 153)      # #34d399
TEXT = (230, 237, 243)     # #e6edf3
MUTED = (139, 152, 165)    # #8b98a5
DIM = (92, 104, 115)       # #5c6873
GRID = (52, 211, 153, 12)  # grid lines, barely there

SANS_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
MONO = "/System/Library/Fonts/Monaco.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


img = Image.new("RGB", (W, H), BG)

# Blueprint grid, same 56px cell as the site's backdrop.
grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(grid)
for x in range(0, W, 56):
    gd.line([(x, 0), (x, H)], fill=GRID, width=1)
for y in range(0, H, 56):
    gd.line([(0, y), (W, y)], fill=GRID, width=1)
img = Image.alpha_composite(img.convert("RGBA"), grid).convert("RGB")

d = ImageDraw.Draw(img)

# Mint rule down the left edge.
d.rectangle([0, 0, 8, H], fill=MINT)

x = 84
d.text((x, 96), "~/david.sergio_", font=font(MONO, 26), fill=MINT)

d.text((x, 170), "Sergio David Maioli", font=font(SANS_BOLD, 76), fill=TEXT)

d.text((x, 272), "Full-Stack Software Engineer", font=font(SANS_BOLD, 40), fill=MINT)

d.text(
    (x, 356),
    "Software built to last and scale.",
    font=font(SANS_BOLD, 30),
    fill=MUTED,
)
d.text(
    (x, 400),
    "Java / Spring Boot  ·  Node.js / NestJS  ·  React / Next.js  ·  PostgreSQL",
    font=font(MONO, 22),
    fill=DIM,
)

# Footer rule + url
d.line([(x, 500), (W - 84, 500)], fill=(29, 39, 51), width=1)
d.text((x, 526), "sergiodmfullstack.vercel.app", font=font(MONO, 24), fill=TEXT)
d.text((W - 84 - 150, 526), "$ exit 0", font=font(MONO, 24), fill=MINT)

img.save("public/og-image.png", "PNG", optimize=True)
print("public/og-image.png", img.size)

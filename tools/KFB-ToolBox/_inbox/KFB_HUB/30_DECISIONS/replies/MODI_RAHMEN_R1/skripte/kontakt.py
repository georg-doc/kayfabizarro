# Kontaktbogen: python3 kontakt.py <out.jpg> <spalten> <titel> <bild|beschriftung> ...
import sys
from PIL import Image, ImageDraw, ImageFont
out, cols, titel = sys.argv[1], int(sys.argv[2]), sys.argv[3]
items = [a.split('|', 1) for a in sys.argv[4:]]
W, H, CAP, PAD = 480, 270, 34, 8
try:
    F = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 17)
    FT = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 26)
except Exception:
    F = FT = ImageFont.load_default()
rows = (len(items) + cols - 1) // cols
im = Image.new('RGB', (cols * (W + PAD) + PAD, 50 + rows * (H + CAP + PAD) + PAD), (245, 240, 230))
d = ImageDraw.Draw(im)
d.text((PAD, 12), titel, fill=(40, 30, 20), font=FT)
for i, (p, cap) in enumerate(items):
    x, y = PAD + (i % cols) * (W + PAD), 50 + (i // cols) * (H + CAP + PAD)
    try:
        b = Image.open(p).convert('RGB'); b.thumbnail((W, H))
        im.paste(b, (x + (W - b.width) // 2, y + (H - b.height) // 2))
    except Exception as e:
        d.rectangle([x, y, x + W, y + H], fill=(220, 210, 200)); d.text((x + 10, y + 10), 'fehlt: ' + str(e)[:40], fill=(120, 0, 0), font=F)
    d.text((x + 2, y + H + 6), cap[:52], fill=(40, 30, 20), font=F)
im.save(out, quality=82)
print(out, im.size)

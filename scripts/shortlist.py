#!/usr/bin/env python3
"""Build one larger montage of specific candidate indices for accurate slot mapping."""
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "_assets_work"
recs = {r["index"]: r for r in json.loads((OUT / "manifest.json").read_text(encoding="utf-8"))}

idxs = [int(x) for x in sys.argv[1:]] if len(sys.argv) > 1 else \
    [0, 3, 4, 5, 6, 7, 9, 10, 11, 12, 17, 18, 29, 70, 80, 88]

TW, COLS, PAD, LBL = 320, 4, 14, 28
try:
    font = ImageFont.truetype("arial.ttf", 22)
except Exception:
    font = ImageFont.load_default()

rows = (len(idxs) + COLS - 1) // COLS
cw = TW + PAD
ch = int(TW * 0.75) + LBL + PAD
sheet = Image.new("RGB", (COLS * cw + PAD, rows * ch + PAD), (12, 22, 46))
d = ImageDraw.Draw(sheet)
for i, ix in enumerate(idxs):
    r = recs.get(ix)
    if not r:
        continue
    im = Image.open(ROOT / r["path"]).convert("RGB")
    th = int(im.height * (TW / im.width))
    im = im.resize((TW, max(1, th)))
    # crop tall images to the cell height for a fair preview
    cell_img_h = int(TW * 0.75)
    if im.height > cell_img_h:
        top = (im.height - cell_img_h) // 2
        im = im.crop((0, top, TW, top + cell_img_h))
    col, row = i % COLS, i // COLS
    x, y = PAD + col * cw, PAD + row * ch + LBL
    sheet.paste(im, (x, y))
    d.rectangle([x, y - LBL, x + TW, y], fill=(45, 107, 255))
    d.text((x + 5, y - LBL + 4), f"#{ix}  p{r['page']}  {r['w']}x{r['h']}", fill=(255, 255, 255), font=font)

sp = OUT / "shortlist.jpg"
sheet.save(sp, quality=88)
print("wrote", sp.relative_to(ROOT))

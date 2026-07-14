#!/usr/bin/env python3
"""
Step 1 of image prep: pull every embedded raster image out of the company
profile PDF, keep the ones large enough to be real photos, and lay them out on
numbered contact sheets so a human (or agent) can pick which photo goes in which
website slot. Step 2 (curate_images.py) crops/optimizes the chosen ones into
public/images/.

Run:  python scripts/extract_images.py
Outputs to _assets_work/ (gitignored):
  candidates/cNNN.<ext>   full-res extracted photos
  sheet_*.jpg             contact sheets (review these)
  manifest.json           index -> {page, xref, w, h, path}
"""
import json
import os
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "hardware-software" / "project" / "uploads" / "Ecotel Solution Profile 2026 V1.2.pdf"
OUT = ROOT / "_assets_work"
CAND = OUT / "candidates"

# A real photo is reasonably large in both dimensions.
MIN_SIDE = 300        # skip icons / line art
MIN_LONG = 600        # skip small decorative bits
THUMB_W = 260         # contact-sheet thumb width
COLS = 5
PAD = 12
LABEL_H = 26


def load_font(size: int):
    for name in ("arial.ttf", "Arial.ttf", "segoeui.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except Exception:
            continue
    return ImageFont.load_default()


def main():
    if not PDF.exists():
        raise SystemExit(f"PDF not found: {PDF}")
    OUT.mkdir(exist_ok=True)
    CAND.mkdir(exist_ok=True)

    doc = fitz.open(PDF)
    seen = set()
    records = []

    for pno in range(len(doc)):
        for info in doc.get_page_images(pno, full=True):
            xref = info[0]
            if xref in seen:
                continue
            seen.add(xref)
            try:
                ext = doc.extract_image(xref)
            except Exception:
                continue
            if not ext:
                continue
            w, h = ext.get("width", 0), ext.get("height", 0)
            if min(w, h) < MIN_SIDE or max(w, h) < MIN_LONG:
                continue
            idx = len(records)
            fp = CAND / f"c{idx:03d}.{ext['ext']}"
            fp.write_bytes(ext["image"])
            records.append({"index": idx, "page": pno + 1, "xref": xref,
                            "w": w, "h": h, "path": str(fp.relative_to(ROOT))})

    (OUT / "manifest.json").write_text(json.dumps(records, indent=2), encoding="utf-8")
    print(f"PDF pages: {len(doc)}  |  candidate photos kept: {len(records)}")

    # Build contact sheets (max ~30 thumbs per sheet to keep them legible).
    font = load_font(20)
    per_sheet = 30
    sheets = 0
    for start in range(0, len(records), per_sheet):
        chunk = records[start:start + per_sheet]
        rows = (len(chunk) + COLS - 1) // COLS
        cell_w = THUMB_W + PAD
        cell_h = int(THUMB_W * 0.72) + LABEL_H + PAD
        sheet = Image.new("RGB", (COLS * cell_w + PAD, rows * cell_h + PAD), (12, 22, 46))
        draw = ImageDraw.Draw(sheet)
        for i, rec in enumerate(chunk):
            try:
                im = Image.open(ROOT / rec["path"]).convert("RGB")
            except Exception:
                continue
            tw = THUMB_W
            th = int(im.height * (tw / im.width))
            im = im.resize((tw, max(1, th)))
            col, row = i % COLS, i // COLS
            x = PAD + col * cell_w
            y = PAD + row * cell_h + LABEL_H
            sheet.paste(im, (x, y))
            label = f"#{rec['index']}  p{rec['page']}  {rec['w']}x{rec['h']}"
            draw.rectangle([x, y - LABEL_H, x + tw, y], fill=(45, 107, 255))
            draw.text((x + 4, y - LABEL_H + 3), label, fill=(255, 255, 255), font=font)
        sp = OUT / f"sheet_{sheets:02d}.jpg"
        sheet.save(sp, quality=82)
        print(f"wrote {sp.relative_to(ROOT)}  ({len(chunk)} thumbs)")
        sheets += 1


if __name__ == "__main__":
    main()

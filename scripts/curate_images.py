#!/usr/bin/env python3
"""
Step 2 of image prep: crop the chosen candidates to each website slot's aspect
ratio, optimize to WebP, and write them to public/images/. Also builds a branded
Open Graph image. Run after extract_images.py.

Run:  python scripts/curate_images.py
"""
import json
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "_assets_work"
PUB = ROOT / "public" / "images"
PUB.mkdir(parents=True, exist_ok=True)

recs = {r["index"]: r for r in json.loads((OUT / "manifest.json").read_text(encoding="utf-8"))}

# slot -> (candidate index, target width, target height)
SLOTS = {
    "hero-1": (0, 600, 525),
    "hero-2": (10, 600, 535),
    "ab-1": (12, 1000, 750),
    "pj-solar": (5, 900, 600),
    "pj-server": (11, 900, 600),
    "pj-whizdom": (17, 900, 600),
    "pj-intercon": (7, 900, 600),
    "pj-egat": (4, 900, 600),
    "pj-expressway": (6, 900, 600),
    "pj-ev": (3, 900, 600),
    "pj-aspire": (18, 900, 600),
}


def fit(idx, w, h):
    im = Image.open(ROOT / recs[idx]["path"]).convert("RGB")
    return ImageOps.fit(im, (w, h), method=Image.LANCZOS, centering=(0.5, 0.5))


def font(size):
    for n in ("arialbd.ttf", "arial.ttf", "segoeuib.ttf", "DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(n, size)
        except Exception:
            continue
    return ImageFont.load_default()


def main():
    for slot, (idx, w, h) in SLOTS.items():
        if idx not in recs:
            print(f"!! missing candidate #{idx} for {slot}")
            continue
        im = fit(idx, w, h)
        dst = PUB / f"{slot}.webp"
        im.save(dst, "WEBP", quality=80, method=6)
        print(f"{slot:14s} <- #{idx}  -> {dst.relative_to(ROOT)}  ({w}x{h})")

    # --- Open Graph image (1200x630): hero photo, darkened, with brand text ---
    og = fit(0, 1200, 630)
    og = ImageEnhance.Brightness(og).enhance(0.45)
    overlay = Image.new("RGBA", og.size, (6, 18, 46, 150))
    og = Image.alpha_composite(og.convert("RGBA"), overlay).convert("RGB")
    d = ImageDraw.Draw(og)
    d.text((80, 235), "ECOTEL SOLUTION", fill=(255, 255, 255), font=font(76))
    d.text((84, 330), "Your Trusted Solution Partner", fill=(127, 211, 255), font=font(38))
    d.text((84, 400), "CCTV · Fiber · Solar + ESS · Network · EV · Software",
           fill=(210, 222, 240), font=font(28))
    # accent bar
    d.rectangle([80, 215, 230, 222], fill=(45, 107, 255))
    (ROOT / "public").mkdir(exist_ok=True)
    og.save(ROOT / "public" / "og.jpg", "JPEG", quality=86)
    print("og.jpg written")


if __name__ == "__main__":
    main()

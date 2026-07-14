/**
 * Slot id -> optimized photo (static import gives next/image dimensions + blur).
 * Photos were curated from the company profile PDF (see scripts/curate_images.py).
 * A slot missing here falls back to the styled placeholder in <ImageSlot>.
 */
import type { StaticImageData } from "next/image";

import hero1 from "../public/images/hero-1.webp";
import hero2 from "../public/images/hero-2.webp";
import ab1 from "../public/images/ab-1.webp";
import pjSolar from "../public/images/pj-solar.webp";
import pjServer from "../public/images/pj-server.webp";
import pjWhizdom from "../public/images/pj-whizdom.webp";
import pjIntercon from "../public/images/pj-intercon.webp";
import pjEgat from "../public/images/pj-egat.webp";
import pjExpressway from "../public/images/pj-expressway.webp";
import pjEv from "../public/images/pj-ev.webp";
import pjAspire from "../public/images/pj-aspire.webp";

export const images: Record<string, StaticImageData> = {
  "hero-1": hero1,
  "hero-2": hero2,
  "ab-1": ab1,
  "pj-solar": pjSolar,
  "pj-server": pjServer,
  "pj-whizdom": pjWhizdom,
  "pj-intercon": pjIntercon,
  "pj-egat": pjEgat,
  "pj-expressway": pjExpressway,
  "pj-ev": pjEv,
  "pj-aspire": pjAspire,
};

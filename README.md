# Ecotel Solution — Company Website

Bilingual (ไทย/English) company‑profile + lead‑generation site for **บริษัท เอโคเทล โซลูชัน จำกัด** (Ecotel Solution Co., Ltd.), built from the Claude Design prototype.

- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
- **Deploy target:** Vercel
- **Fonts:** Anuphan (headings), IBM Plex Sans Thai (body), IBM Plex Mono (labels) via `next/font`; Material Symbols (icons)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## How it works

- **One‑page + real routes.** `/` is the full scrolling site. `/services`, `/projects`, `/about`, `/contact` are real URLs (good for SEO/sharing) that reuse the same section components.
- **Language toggle (th/en).** Client toggle in the header, stored in `localStorage`. The server always renders **Thai** first (primary market, fully crawlable); English appears after the toggle. Copy lives in [`lib/content.ts`](lib/content.ts).
- **One‑page / Multi‑page toggle.** In *One page* mode the nav smooth‑scrolls to sections; in *Multi page* mode it navigates to the routes. Preference is stored in `localStorage`.
- **Lead form.** Posts to [`app/api/contact/route.ts`](app/api/contact/route.ts), which validates + logs the lead and returns JSON. Call / LINE / email fallbacks are always available.

## Project structure

```
app/            routes, layout, globals.css, api/contact, sitemap, robots, icon
components/
  sections/     Hero, Stats, Services, Projects, Clients, Why, About, Cta, Contact…
  layout/       Header, Footer, NavLink
  ui/           ImageSlot, Icon, CountUp, RevealManager
  providers/    LanguageProvider, ModeProvider
  hooks/        useScroll, useScrollSpy
lib/            content.ts (copy), company.ts (contact info), images.ts, derive.ts, nav.ts
public/images/  curated photos (one per slot)
scripts/        extract_images.py, curate_images.py (PDF → photos)
hardware-software/  original Claude Design handoff bundle (reference, not deployed)
```

## Editing common things

- **Text / translations:** [`lib/content.ts`](lib/content.ts) — the single `th` / `en` dictionary.
- **Contact details (phone, email, LINE, tax, address, map):** [`lib/company.ts`](lib/company.ts) — one place, used everywhere incl. JSON‑LD.
- **Photos:** drop a replacement into `public/images/` keeping the same filename (e.g. `pj-egat.webp`). Slots: `hero-1`, `hero-2`, `ab-1`, `pj-solar`, `pj-server`, `pj-whizdom`, `pj-intercon`, `pj-egat`, `pj-expressway`, `pj-ev`, `pj-aspire`. To re‑extract from the profile PDF: `python scripts/extract_images.py` then `python scripts/curate_images.py`.

## Before launch (TODO)

1. **Domain** — set `NEXT_PUBLIC_SITE_URL` (e.g. `https://ecotelsolution.co.th`) in the deployment env so `metadataBase`, canonical URLs, sitemap, robots and JSON‑LD use the real domain.
2. **Email** — replace the placeholder Hotmail address in [`lib/company.ts`](lib/company.ts) with a domain email.
3. **LINE** — set the real LINE Official Account id/link in [`lib/company.ts`](lib/company.ts).
4. **Lead delivery** — wire `app/api/contact/route.ts` to email / LINE / a database (see the `TODO(launch)` block; env vars stubbed in `.env.example`).
5. **Logos** — add official client logos and a brand logo if desired (currently a typographic mark + text marquee).

## Notes

- Photos in `public/images/` are approximate matches curated from the 2026 profile PDF — review and swap any that don't fit the named project.
- ESLint isn't configured for v1; `npm run build` still type‑checks.

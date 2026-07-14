/**
 * File-based portfolio albums — no database.
 *
 * The public site imports this data statically (baked at build → fast + free).
 * The local admin (/admin, dev only) reads/writes data/albums.json through the
 * API and copies photos into public/projects/<album-id>/, then you publish.
 */
import data from "@/data/albums.json";
import type { Lang } from "./content";

export type LocalizedText = { th: string; en: string };
export type AlbumImage = { src: string; caption?: LocalizedText };
export type Album = {
  id: string;
  category: string;
  title: LocalizedText;
  meta: LocalizedText;
  images: AlbumImage[];
};

/** Fixed category set — the admin picks from these; labels are bilingual. */
export const CATEGORIES: { key: string; label: LocalizedText }[] = [
  { key: "solar", label: { th: "โซลาร์ & ESS", en: "Solar & ESS" } },
  { key: "network", label: { th: "เซิร์ฟเวอร์ & เครือข่าย", en: "Server & Network" } },
  { key: "fiber", label: { th: "ไฟเบอร์ & เคเบิล", en: "Fiber & Cable" } },
  { key: "cctv", label: { th: "CCTV", en: "CCTV" } },
  { key: "interior", label: { th: "ตกแต่งภายใน", en: "Interior" } },
  { key: "ev", label: { th: "EV Charger", en: "EV Charger" } },
  { key: "comms", label: { th: "ระบบสื่อสาร", en: "Communications" } },
];

export const categoryLabel = (key: string, lang: Lang): string =>
  CATEGORIES.find((c) => c.key === key)?.label[lang] ?? key;

/** Cover = first image; falls back to a placeholder tone when an album is empty. */
export const albumCover = (a: Album): string | undefined => a.images[0]?.src;

export const albums: Album[] = ((data as { albums?: Album[] }).albums ?? []) as Album[];

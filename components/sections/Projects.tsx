"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useLang } from "@/components/providers/LanguageProvider";
import { Icon } from "@/components/ui/Icon";
import { albums, albumCover, categoryLabel, CATEGORIES, type Album } from "@/lib/albums";
import { AlbumViewer } from "./AlbumViewer";

function Cover({ album, sizes, minHeight }: { album: Album; sizes: string; minHeight: string }) {
  const { lang } = useLang();
  const cover = albumCover(album);
  return (
    <div className="relative w-full" style={{ minHeight, height: "100%" }}>
      {cover ? (
        <Image src={cover} alt={album.title[lang]} fill sizes={sizes} style={{ objectFit: "cover" }} />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-mono" style={{ background: "linear-gradient(135deg,#0a1e48,#06122e)", color: "rgba(255,255,255,.6)", fontSize: 12 }}>
          {categoryLabel(album.category, lang)}
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const { t, lang } = useLang();
  const [cat, setCat] = useState<string>("all");
  const [open, setOpen] = useState<Album | null>(null);

  const present = useMemo(() => CATEGORIES.filter((c) => albums.some((a) => a.category === c.key)), []);
  const list = useMemo(() => (cat === "all" ? albums : albums.filter((a) => a.category === cat)), [cat]);

  const allLabel = lang === "th" ? "ทั้งหมด" : "All";
  const photos = (n: number) => (lang === "th" ? `${n} รูป` : `${n} photo${n === 1 ? "" : "s"}`);
  const viewLabel = lang === "th" ? "ดูอัลบั้ม" : "View album";

  const chip = (active: boolean): React.CSSProperties =>
    active
      ? { fontSize: "11.5px", letterSpacing: ".04em", color: "#fff", background: "#2d6bff", border: "1px solid #2d6bff", padding: "7px 14px", borderRadius: 8 }
      : { fontSize: "11.5px", letterSpacing: ".04em", color: "#52607a", background: "#fff", border: "1px solid #dce4f0", padding: "7px 14px", borderRadius: 8 };

  const countBadge = (n: number) => (
    <span className="absolute inline-flex items-center gap-[5px] font-mono text-white" style={{ top: 12, right: 12, background: "rgba(8,18,42,.72)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", fontSize: "10.5px", letterSpacing: ".03em", padding: "5px 9px", borderRadius: 8 }}>
      <Icon name="photo_library" style={{ fontSize: 14 }} />
      {n}
    </span>
  );

  return (
    <section id="projects" data-navkey="projects" style={{ padding: "clamp(72px,9vw,128px) 0", background: "#f4f7fc", scrollMarginTop: "var(--header-h)" }}>
      <div className="container-x">
        <div className="flex flex-wrap items-end gap-x-[clamp(20px,4vw,64px)] gap-y-5 mb-[clamp(24px,3vw,36px)]">
          <div data-reveal className="min-w-0" style={{ flex: "1 1 440px" }}>
            <div className="eyebrow flex items-center gap-[11px]" style={{ color: "#56627b" }}>
              <span style={{ color: "#2d6bff" }}>02</span>
              <span style={{ width: 26, height: 1, background: "#2d6bff" }} />
              {t.projects.eyebrow}
            </div>
            <h2 className="h-display mt-[18px]" style={{ fontSize: "clamp(30px,4.4vw,52px)" }}>{t.projects.title}</h2>
          </div>
          <p data-reveal className="min-w-0 m-0" style={{ flex: "1 1 300px", fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.75, color: "#56627b" }}>
            {t.projects.sub}
          </p>
        </div>

        {/* category filter */}
        <div data-reveal className="flex flex-wrap gap-2 mb-[clamp(24px,3.2vw,38px)]">
          <button type="button" onClick={() => setCat("all")} className="font-mono cursor-pointer transition-colors" style={chip(cat === "all")}>
            {allLabel}
          </button>
          {present.map((c) => (
            <button key={c.key} type="button" onClick={() => setCat(c.key)} className="font-mono cursor-pointer transition-colors" style={chip(cat === c.key)}>
              {c.label[lang]}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="font-mono" style={{ color: "#7a879f", fontSize: 14 }}>{lang === "th" ? "ยังไม่มีอัลบั้มในหมวดนี้" : "No albums in this category yet."}</p>
        ) : (
          <div className="grid gap-[clamp(14px,1.6vw,20px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))" }}>
            {list.map((a, idx) => {
              const featured = cat === "all" && idx === 0;
              if (featured) {
                return (
                  <button key={a.id} type="button" onClick={() => setOpen(a)} data-reveal className="card-proj-lg flex flex-wrap overflow-hidden text-left cursor-pointer" style={{ gridColumn: "span 2", borderRadius: 16, background: "#fff" }}>
                    <div className="relative min-w-0" style={{ flex: "1 1 250px" }}>
                      <Cover album={a} sizes="(max-width:780px) 100vw, 600px" minHeight="clamp(220px,22vw,280px)" />
                      <span className="absolute inline-flex items-center gap-[6px] font-mono text-white" style={{ top: 14, left: 14, background: "rgba(8,18,42,.72)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", fontSize: 11, letterSpacing: ".04em", padding: "5px 11px", borderRadius: 8 }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2bc9ff" }} />
                        {categoryLabel(a.category, lang)}
                      </span>
                      {countBadge(a.images.length)}
                    </div>
                    <div className="min-w-0 flex flex-col justify-center" style={{ flex: "1 1 250px", padding: "clamp(24px,2.8vw,38px)" }}>
                      <div className="font-mono" style={{ fontSize: 11, letterSpacing: ".18em", textTransform: "uppercase", color: "#2d6bff" }}>FEATURED · 01</div>
                      <h3 className="font-heading font-bold mt-[14px]" style={{ fontSize: "clamp(22px,2.8vw,32px)", lineHeight: 1.12, letterSpacing: "-.02em", color: "#0a1633" }}>{a.title[lang]}</h3>
                      <p className="mt-3" style={{ fontSize: "14.5px", color: "#5a667e", lineHeight: 1.6 }}>{a.meta[lang]}</p>
                      <span className="inline-flex items-center gap-[7px] font-semibold mt-5" style={{ fontSize: 14, color: "#2d6bff" }}>
                        <Icon name="collections" style={{ fontSize: 18 }} />
                        {photos(a.images.length)} · {viewLabel}
                        <Icon name="arrow_forward" style={{ fontSize: 17 }} />
                      </span>
                    </div>
                  </button>
                );
              }
              return (
                <button key={a.id} type="button" onClick={() => setOpen(a)} data-reveal className="card-proj overflow-hidden text-left cursor-pointer group" style={{ borderRadius: 14, background: "#fff" }}>
                  <div className="relative" style={{ height: "clamp(166px,18vw,194px)" }}>
                    <Cover album={a} sizes="(max-width:780px) 100vw, 300px" minHeight="clamp(166px,18vw,194px)" />
                    <span className="absolute inline-flex items-center gap-[6px] font-mono text-white" style={{ top: 11, left: 11, background: "rgba(8,18,42,.72)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", fontSize: "10.5px", letterSpacing: ".04em", padding: "5px 10px", borderRadius: 8 }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#2bc9ff" }} />
                      {categoryLabel(a.category, lang)}
                    </span>
                    {countBadge(a.images.length)}
                  </div>
                  <div style={{ padding: "16px 18px 20px" }}>
                    <h4 className="font-heading font-semibold m-0" style={{ fontSize: 17, color: "#0a1633", lineHeight: 1.25 }}>{a.title[lang]}</h4>
                    <p style={{ fontSize: 13, color: "#6b7892", marginTop: 7 }}>{a.meta[lang]}</p>
                    <span className="inline-flex items-center gap-[6px] font-medium mt-3" style={{ fontSize: 12.5, color: "#2d6bff" }}>
                      <Icon name="collections" style={{ fontSize: 16 }} />
                      {photos(a.images.length)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {open && <AlbumViewer album={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

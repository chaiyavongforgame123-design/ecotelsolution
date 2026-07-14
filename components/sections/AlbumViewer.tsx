"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { useLang } from "@/components/providers/LanguageProvider";
import { categoryLabel, type Album } from "@/lib/albums";

/**
 * Full-screen album lightbox: shows one photo at a time with prev/next
 * (buttons, ← → keys, touch swipe) plus a thumbnail strip. Esc / backdrop close.
 */
export function AlbumViewer({ album, onClose }: { album: Album; onClose: () => void }) {
  const { lang } = useLang();
  const [i, setI] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = album.images.length;

  const go = useCallback(
    (d: number) => setI((prev) => (count ? (prev + d + count) % count : 0)),
    [count],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [go, onClose]);

  const cur = album.images[i];
  const caption = cur?.caption?.[lang];
  const closeLabel = lang === "th" ? "ปิด" : "Close";

  const navBtn =
    "absolute top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full transition-colors hover:bg-white/20";
  const navStyle: React.CSSProperties = {
    width: 48,
    height: 48,
    background: "rgba(8,18,42,.55)",
    border: "1px solid rgba(255,255,255,.2)",
    color: "#fff",
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[200] flex flex-col"
      style={{ background: "rgba(4,10,26,.94)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
    >
      {/* top bar */}
      <div className="flex items-center justify-between gap-4 px-[clamp(16px,4vw,40px)] py-4 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <div className="font-mono flex items-center gap-2" style={{ fontSize: 11, letterSpacing: ".08em", color: "#7fd3ff" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2bc9ff", flexShrink: 0 }} />
            {categoryLabel(album.category, lang)}
          </div>
          <h3 className="font-heading font-bold truncate" style={{ fontSize: "clamp(17px,2.2vw,22px)" }}>{album.title[lang]}</h3>
        </div>
        <div className="flex items-center gap-4 flex-shrink-0">
          <span className="font-mono" style={{ fontSize: 13, color: "rgba(255,255,255,.7)" }}>{count ? i + 1 : 0} / {count}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex items-center justify-center rounded-full transition-colors hover:bg-white/15 cursor-pointer"
            style={{ width: 40, height: 40, border: "1px solid rgba(255,255,255,.2)", color: "#fff", background: "transparent" }}
          >
            <Icon name="close" style={{ fontSize: 22 }} />
          </button>
        </div>
      </div>

      {/* image stage */}
      <div
        className="relative flex-1 min-h-0 flex items-center justify-center px-[clamp(12px,4vw,72px)]"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {cur ? (
          <div className="relative w-full h-full">
            <Image key={cur.src} src={cur.src} alt={caption || album.title[lang]} fill sizes="100vw" style={{ objectFit: "contain" }} priority />
          </div>
        ) : (
          <div className="text-white/60 font-mono text-sm">{lang === "th" ? "ยังไม่มีรูปในอัลบั้มนี้" : "No photos yet"}</div>
        )}

        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className={navBtn + " left-[clamp(6px,2vw,22px)] cursor-pointer"} style={navStyle}>
              <Icon name="chevron_left" style={{ fontSize: 28 }} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next" className={navBtn + " right-[clamp(6px,2vw,22px)] cursor-pointer"} style={navStyle}>
              <Icon name="chevron_right" style={{ fontSize: 28 }} />
            </button>
          </>
        )}
      </div>

      {/* caption */}
      {caption ? (
        <div className="text-center px-6 pt-3" style={{ fontSize: 14, color: "rgba(255,255,255,.8)" }} onClick={(e) => e.stopPropagation()}>
          {caption}
        </div>
      ) : null}

      {/* thumbnails */}
      {count > 1 && (
        <div className="flex gap-2 overflow-x-auto px-[clamp(12px,4vw,40px)] py-4" style={{ justifyContent: "safe center" }} onClick={(e) => e.stopPropagation()}>
          {album.images.map((im, idx) => (
            <button
              key={im.src + idx}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`Photo ${idx + 1}`}
              className="relative flex-shrink-0 overflow-hidden rounded-[8px] cursor-pointer transition-opacity"
              style={{ width: 68, height: 48, border: idx === i ? "2px solid #2bc9ff" : "2px solid transparent", opacity: idx === i ? 1 : 0.5 }}
            >
              <Image src={im.src} alt="" fill sizes="68px" style={{ objectFit: "cover" }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

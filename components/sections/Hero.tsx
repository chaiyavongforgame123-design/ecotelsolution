"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { NavLink } from "@/components/layout/NavLink";
import { Icon } from "@/components/ui/Icon";

/**
 * Hero — "Aurora Spotlight".
 * A fully centered, vertically-balanced enterprise hero that fills the viewport
 * with layered light instead of empty space: a slowly drifting aurora field, a
 * rotating masked conic halo, a gently breathing radial spotlight and three
 * floating glow orbs sit behind a shimmering gradient headline. Calm, premium,
 * cinematic — flair comes entirely from motion + typography, never a photo or a
 * bolted-on side panel.
 *
 * All motion animates transform / opacity / background-position / filter only,
 * and every animation auto-disables under prefers-reduced-motion (handled
 * globally in globals.css). Each layer was authored to rest in a complete,
 * legible state, so the composition still reads as finished when static.
 * Continuous animations live on decorative layers or on children of the
 * [data-reveal] blocks — never on the reveal element itself, because
 * RevealManager overwrites its transform/opacity.
 */
export function Hero() {
  const { t } = useLang();

  return (
    <section
      id="home"
      data-navkey="home"
      className="relative overflow-hidden text-white"
      style={{
        minHeight: "clamp(640px, 100svh, 940px)",
        display: "flex",
        alignItems: "center",
        padding: "clamp(112px,14vh,164px) 0 clamp(100px,12vh,148px)",
        backgroundColor: "#0a1d49",
        backgroundImage:
          "radial-gradient(120% 82% at 50% -12%, rgba(45,107,255,.30), transparent 60%)," +
          "radial-gradient(90% 60% at 50% 110%, rgba(43,201,255,.10), transparent 60%)," +
          "linear-gradient(180deg, #12295f 0%, #0c1f4d 46%, #081737 78%, #06122e 100%)",
      }}
    >
      {/* drifting aurora field */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          inset: "-25%",
          backgroundRepeat: "no-repeat",
          backgroundImage:
            "radial-gradient(40% 46% at 42% 40%, rgba(45,107,255,.40), transparent 60%)," +
            "radial-gradient(36% 42% at 62% 44%, rgba(43,201,255,.32), transparent 60%)," +
            "radial-gradient(50% 54% at 50% 62%, rgba(20,58,143,.34), transparent 64%)," +
            "radial-gradient(26% 30% at 55% 30%, rgba(127,211,255,.20), transparent 58%)",
          filter: "blur(44px) saturate(122%)",
          opacity: 0.85,
          animation: "heroAurora 26s ease-in-out infinite",
          willChange: "transform, opacity",
        }}
      />

      {/* soft radial spotlight directly behind the headline */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "46%",
          width: "clamp(320px, 92vw, 900px)",
          height: "clamp(300px, 62svh, 580px)",
          transform: "translate(-50%,-50%)",
          background: "radial-gradient(closest-side, rgba(45,107,255,.30), transparent 72%)",
          filter: "blur(26px)",
          opacity: 0.6,
          animation: "heroHaloPulse 10s ease-in-out infinite",
          willChange: "transform, opacity",
        }}
      />

      {/* rotating conic halo ring, masked to a ring so it frames (never washes out) the copy */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "47%",
          width: "min(760px, 92vw)",
          height: "min(760px, 92vw)",
          transform: "translate(-50%,-50%)",
          borderRadius: "50%",
          background:
            "conic-gradient(from 0deg, rgba(43,201,255,0), rgba(43,201,255,.28), rgba(45,107,255,.10), rgba(127,211,255,.32), rgba(43,201,255,0))",
          filter: "blur(30px)",
          opacity: 0.5,
          WebkitMaskImage: "radial-gradient(closest-side, transparent 42%, #000 56%, transparent 82%)",
          maskImage: "radial-gradient(closest-side, transparent 42%, #000 56%, transparent 82%)",
          animation: "heroSpin 36s linear infinite",
          willChange: "transform",
        }}
      />

      {/* floating glow orbs (single animated elements — reuse existing float loops + one diagonal) */}
      <span
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          left: "14%", top: "26%", width: 210, height: 210, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(43,201,255,.5), transparent 68%)",
          filter: "blur(14px)", opacity: 0.55,
          animation: "ecoFloat 9s ease-in-out infinite", willChange: "transform",
        }}
      />
      <span
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          left: "82%", top: "60%", width: 250, height: 250, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(45,107,255,.5), transparent 68%)",
          filter: "blur(16px)", opacity: 0.5,
          animation: "ecoFloat2 12s ease-in-out infinite", animationDelay: "-3s", willChange: "transform",
        }}
      />
      <span
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          left: "74%", top: "22%", width: 150, height: 150, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(127,211,255,.45), transparent 66%)",
          filter: "blur(12px)", opacity: 0.5,
          animation: "heroOrb 15s ease-in-out infinite", animationDelay: "-6s", willChange: "transform",
        }}
      />

      {/* faint grid texture (kept, static) */}
      <div className="grid-mask-hero absolute inset-0 pointer-events-none" style={{ opacity: 0.4 }} />

      {/* smooth blend into the Stats section below */}
      <div
        aria-hidden
        className="absolute left-0 right-0 bottom-0 pointer-events-none"
        style={{ height: 200, background: "linear-gradient(to bottom,transparent,#06122e)", zIndex: 1 }}
      />

      {/* ---------------- centered content ---------------- */}
      <div className="container-x relative w-full" style={{ zIndex: 2 }}>
        <div className="mx-auto flex flex-col items-center text-center" style={{ maxWidth: 940 }}>
          {/* eyebrow pill */}
          <div
            data-reveal
            className="inline-flex items-center gap-[10px] font-mono"
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: "1px solid rgba(127,211,255,.28)",
              background: "rgba(43,201,255,.08)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              fontSize: "11.5px",
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.82)",
            }}
          >
            <span
              aria-hidden
              style={{
                width: 7, height: 7, borderRadius: "50%", background: "#2bc9ff",
                boxShadow: "0 0 0 4px rgba(43,201,255,.16)",
                animation: "ecoPulse 2.4s ease-in-out infinite",
              }}
            />
            {t.hero.eyebrow}
          </div>

          {/* headline + shimmering accent */}
          <h1
            data-reveal
            className="font-heading font-bold"
            style={{
              marginTop: "clamp(22px,3vw,32px)",
              fontSize: "clamp(30px,6vw,76px)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              maxWidth: "min(20ch, 100%)",
              overflowWrap: "break-word",
              textWrap: "balance",
            }}
          >
            <span className="block" style={{ whiteSpace: "pre-line" }}>
              {t.hero.title}
            </span>
            <span className="hero-accent block">{t.hero.titleAccent}</span>
          </h1>

          {/* sub */}
          <p
            data-reveal
            style={{
              marginTop: "clamp(20px,2.4vw,28px)",
              fontSize: "clamp(15.5px,1.4vw,19px)",
              lineHeight: 1.75,
              color: "rgba(255,255,255,.82)",
              maxWidth: "62ch",
              textWrap: "pretty",
            }}
          >
            {t.hero.sub}
          </p>

          {/* CTAs */}
          <div
            data-reveal
            className="flex flex-wrap items-center justify-center gap-[14px]"
            style={{ marginTop: "clamp(30px,3.6vw,42px)" }}
          >
            <NavLink
              navKey="contact"
              className="hero-cta-primary inline-flex items-center justify-center gap-[9px] font-semibold"
              style={{ padding: "15px 28px", borderRadius: 14, fontSize: 16 }}
            >
              {t.hero.b1}
              <Icon name="arrow_forward" style={{ fontSize: 19 }} />
            </NavLink>
            <NavLink
              navKey="projects"
              className="hero-cta-secondary inline-flex items-center justify-center gap-[9px] font-semibold"
              style={{ padding: "15px 26px", borderRadius: 14, fontSize: 16 }}
            >
              <Icon name="grid_view" style={{ fontSize: 19 }} />
              {t.hero.b2}
            </NavLink>
          </div>

          {/* trust chips */}
          <div
            data-reveal
            className="flex flex-wrap items-center justify-center gap-[10px] sm:gap-[12px]"
            style={{ marginTop: "clamp(26px,3vw,36px)" }}
          >
            {t.hero.chips.map((chip) => (
              <span
                key={chip}
                className="hero-chip inline-flex items-center gap-[8px]"
                style={{ padding: "8px 14px", borderRadius: 999, fontSize: 13 }}
              >
                <Icon name="check_circle" style={{ fontSize: 17, color: "#7fd3ff" }} />
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* centered scroll cue — decorative, static frame stays complete under reduced motion */}
      <div
        aria-hidden
        className="absolute flex flex-col items-center"
        style={{
          left: "50%",
          bottom: "clamp(24px,3.4vh,40px)",
          transform: "translateX(-50%)",
          gap: 9,
          zIndex: 3,
          opacity: 0.7,
        }}
      >
        <span className="font-mono" style={{ fontSize: 9.5, letterSpacing: ".3em", color: "rgba(255,255,255,.5)" }}>
          SCROLL
        </span>
        <span
          style={{
            width: 22,
            height: 34,
            borderRadius: 12,
            border: "1.5px solid rgba(255,255,255,.3)",
            display: "flex",
            justifyContent: "center",
            paddingTop: 6,
          }}
        >
          <span
            style={{
              width: 3.5,
              height: 7,
              borderRadius: 2,
              background: "#7fd3ff",
              animation: "heroScrollDot 1.9s ease-in-out infinite",
            }}
          />
        </span>
      </div>
    </section>
  );
}

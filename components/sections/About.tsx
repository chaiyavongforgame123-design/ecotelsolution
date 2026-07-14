"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { Icon } from "@/components/ui/Icon";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" data-navkey="about" className="bg-white" style={{ padding: "clamp(72px,9vw,128px) 0", scrollMarginTop: "var(--header-h)" }}>
      <div className="container-x grid items-center gap-[clamp(40px,5vw,76px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(380px,100%),1fr))" }}>
        <div data-reveal>
          <div className="eyebrow flex items-center gap-[11px]" style={{ color: "#56627b" }}>
            <span style={{ color: "#2d6bff" }}>05</span>
            <span style={{ width: 26, height: 1, background: "#2d6bff" }} />
            {t.about.eyebrow}
          </div>
          <h2 className="h-display mt-[18px]" style={{ fontSize: "clamp(30px,4.2vw,50px)", lineHeight: 1.04 }}>{t.about.title}</h2>
          <div className="inline-flex items-center gap-2 mt-4 font-mono" style={{ fontSize: 12, letterSpacing: ".06em", color: "#2d6bff", border: "1px solid #cfe0ff", background: "#f3f7ff", padding: "6px 12px", borderRadius: 8 }}>
            {t.about.kicker}
          </div>
          <p className="mt-[22px]" style={{ fontSize: "15.5px", lineHeight: 1.78, color: "#46536e" }}>{t.about.p1}</p>
          <p className="mt-4" style={{ fontSize: "15.5px", lineHeight: 1.78, color: "#46536e" }}>{t.about.p2}</p>
          <div className="flex flex-wrap gap-[clamp(22px,3.4vw,46px)] mt-[30px] pt-[26px]" style={{ borderTop: "1px solid #e5ebf4" }}>
            {t.about.facts.map((f) => (
              <div key={f.k}>
                <div className="font-heading font-bold" style={{ fontSize: "clamp(16px,1.9vw,21px)", color: "#0a1633" }}>{f.v}</div>
                <div className="font-mono mt-[5px]" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "#7a879f" }}>{f.k}</div>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="relative">
          {/* corner brackets */}
          <div className="absolute z-[3]" style={{ top: -7, left: -7, width: 20, height: 20, borderTop: "1.5px solid #bcd4ff", borderLeft: "1.5px solid #bcd4ff" }} />
          <div className="absolute z-[3]" style={{ bottom: -7, right: -7, width: 20, height: 20, borderBottom: "1.5px solid #bcd4ff", borderRight: "1.5px solid #bcd4ff" }} />

          {/* brand + capability panel (replaces photo) */}
          <div className="relative overflow-hidden text-white" style={{ borderRadius: 18, minHeight: "clamp(340px,40vw,460px)", background: "linear-gradient(158deg,#0a2258,#06122e)", border: "1px solid #12336e", boxShadow: "0 44px 86px -40px rgba(20,50,120,.55)", padding: "clamp(26px,3.2vw,40px)" }}>
            <div className="grid-mask-soft absolute inset-0 pointer-events-none" />
            <div className="absolute pointer-events-none" style={{ width: 320, height: 320, borderRadius: "50%", top: -150, right: -120, background: "radial-gradient(circle,rgba(43,201,255,.26),transparent 70%)" }} />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center" style={{ width: 46, height: 46, borderRadius: 13, background: "linear-gradient(140deg,#3b82f6,#0a1f44)" }}>
                  <span style={{ width: 15, height: 15, background: "#fff", borderRadius: 3, transform: "rotate(45deg)" }} />
                </span>
                <div style={{ lineHeight: 1.12 }}>
                  <div className="font-heading font-bold" style={{ fontSize: 21 }}>ECOTEL</div>
                  <div className="font-mono" style={{ fontSize: "10px", letterSpacing: ".32em", color: "#7fd3ff" }}>SOLUTION</div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 font-mono mt-[22px]" style={{ fontSize: 11, letterSpacing: ".08em", color: "#bcd8ff", background: "rgba(127,211,255,.1)", border: "1px solid rgba(127,211,255,.28)", padding: "6px 12px", borderRadius: 999 }}>
                <Icon name="arrow_forward" style={{ fontSize: 15, color: "#7fd3ff" }} />
                {t.about.panelTag}
              </div>

              <div className="grid gap-[10px] mt-[clamp(22px,2.6vw,30px)]" style={{ gridTemplateColumns: "1fr 1fr" }}>
                {t.about.capabilities.map((c) => (
                  <div key={c.label} className="flex items-center gap-[11px]" style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, padding: "12px 13px" }}>
                    <Icon name={c.icon} style={{ fontSize: 21, color: "#2bc9ff", flexShrink: 0 }} />
                    <span style={{ fontSize: "13.5px", color: "rgba(255,255,255,.9)", lineHeight: 1.25 }}>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* floating safety badge */}
          <div className="absolute flex items-center gap-[13px]" style={{ left: "clamp(-8px,-1vw,-18px)", bottom: 24, padding: "15px 19px", borderRadius: 14, background: "#fff", boxShadow: "0 26px 50px -26px rgba(20,50,120,.5)", border: "1px solid #eef2f8" }}>
            <span className="inline-flex items-center justify-center" style={{ width: 46, height: 46, borderRadius: 12, background: "linear-gradient(140deg,#3b82f6,#0a1f44)", color: "#fff" }}>
              <Icon name="verified" style={{ fontSize: 24 }} />
            </span>
            <div style={{ lineHeight: 1.2 }}>
              <div className="font-heading font-bold" style={{ fontSize: 16, color: "#0a1633" }}>100%</div>
              <div className="font-mono" style={{ fontSize: 10, letterSpacing: ".05em", color: "#6b7892" }}>{t.about.badgeLabel}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

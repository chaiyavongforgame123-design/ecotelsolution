"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { Icon } from "@/components/ui/Icon";
import { pad } from "@/lib/derive";

export function Services() {
  const { t } = useLang();

  return (
    <>
      {/* Hardware (light) */}
      <section id="services" data-navkey="services" className="bg-white" style={{ padding: "clamp(72px,9vw,128px) 0 clamp(44px,5vw,68px)", scrollMarginTop: "var(--header-h)" }}>
        <div className="container-x">
          <div className="flex flex-wrap items-end gap-x-[clamp(20px,4vw,64px)] gap-y-5 mb-[clamp(40px,5vw,68px)]">
            <div data-reveal className="min-w-0" style={{ flex: "1 1 440px" }}>
              <div className="eyebrow flex items-center gap-[11px]" style={{ color: "#56627b" }}>
                <span style={{ color: "#2d6bff" }}>01</span>
                <span style={{ width: 26, height: 1, background: "#2d6bff" }} />
                {t.servicesEyebrow}
              </div>
              <h2 className="h-display mt-[18px]" style={{ fontSize: "clamp(30px,4.4vw,52px)" }}>{t.servicesTitle}</h2>
            </div>
            <p data-reveal className="min-w-0 m-0" style={{ flex: "1 1 300px", fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.75, color: "#56627b" }}>
              {t.servicesSub}
            </p>
          </div>

          <div data-reveal className="flex items-baseline gap-[14px] mb-[clamp(22px,3vw,32px)]">
            <span className="font-mono" style={{ fontSize: 12, letterSpacing: ".16em", color: "#2d6bff" }}>{t.hardware.tag}</span>
            <span className="flex-1 h-px" style={{ background: "linear-gradient(90deg,#dce4f0,transparent)" }} />
            <span className="font-mono" style={{ fontSize: 12, color: "#aebbd0" }}>01–08</span>
          </div>

          <div className="grid gap-[clamp(12px,1.4vw,18px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(250px,100%),1fr))" }}>
            {t.hardware.items.map((item, i) => (
              <div key={item.title} data-reveal className="card relative overflow-hidden" style={{ padding: "clamp(22px,2.2vw,28px)" }}>
                <span className="absolute font-heading font-bold pointer-events-none" style={{ top: 4, right: 14, fontSize: 58, lineHeight: 1, color: "#f0f4fa" }}>{pad(i)}</span>
                <Icon name={item.icon} style={{ position: "relative", fontSize: 30, color: "#2d6bff" }} />
                <h4 className="font-heading font-semibold relative mt-[18px]" style={{ fontSize: 18, color: "#0a1633" }}>{item.title}</h4>
                <p className="relative mt-2" style={{ fontSize: "13.5px", lineHeight: 1.62, color: "#5a667e" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Software (dark) */}
      <section data-navkey="services" className="relative overflow-hidden text-white" style={{ padding: "clamp(64px,8vw,114px) 0", background: "linear-gradient(150deg,#06122e 0%,#0a1e48 58%,#143a8f 125%)" }}>
        <div className="grid-mask-soft absolute inset-0 pointer-events-none" />
        <div className="absolute pointer-events-none" style={{ width: 520, height: 520, borderRadius: "50%", top: -220, right: -120, background: "radial-gradient(circle,rgba(43,201,255,.24),transparent 66%)", filter: "blur(14px)", animation: "ecoFloat 12s ease-in-out infinite" }} />
        <div className="container-x relative">
          <div className="flex flex-wrap items-end gap-x-[clamp(20px,4vw,64px)] gap-y-5 mb-[clamp(34px,4.5vw,58px)]">
            <div data-reveal className="min-w-0" style={{ flex: "1 1 440px" }}>
              <div className="flex items-center gap-3 font-mono" style={{ fontSize: "12.5px", letterSpacing: ".18em", color: "#2bc9ff" }}>
                <span>{t.software.tag}</span>
                <span style={{ flex: "0 1 48px", height: 1, background: "rgba(127,211,255,.5)" }} />
              </div>
              <div className="flex items-center flex-wrap gap-[14px] mt-4">
                <h2 className="font-heading font-bold text-white m-0" style={{ fontSize: "clamp(28px,4vw,46px)", lineHeight: 1.04, letterSpacing: "-.025em" }}>{t.software.title}</h2>
                <span className="inline-flex items-center font-mono" style={{ fontSize: 11, fontWeight: 500, letterSpacing: ".1em", color: "#06122e", background: "linear-gradient(135deg,#7fe7ff,#2bc9ff)", padding: "5px 11px", borderRadius: 999, boxShadow: "0 8px 20px -6px rgba(43,201,255,.6)" }}>{t.software.badge}</span>
              </div>
            </div>
            <p data-reveal className="min-w-0 m-0" style={{ flex: "1 1 300px", fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.75, color: "rgba(255,255,255,.72)" }}>
              {t.software.sub}
            </p>
          </div>

          <div className="grid gap-[clamp(12px,1.4vw,18px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(250px,100%),1fr))" }}>
            {t.software.items.map((item, i) => (
              <div key={item.title} data-reveal className="card-dark relative overflow-hidden" style={{ padding: "clamp(22px,2.2vw,28px)" }}>
                <span className="absolute font-heading font-bold pointer-events-none" style={{ top: 4, right: 14, fontSize: 58, lineHeight: 1, color: "rgba(255,255,255,.06)" }}>{pad(i)}</span>
                <Icon name={item.icon} style={{ position: "relative", fontSize: 30, color: "#7fd3ff" }} />
                <h4 className="font-heading font-semibold relative mt-[18px]" style={{ fontSize: 18, color: "#fff" }}>{item.title}</h4>
                <p className="relative mt-2" style={{ fontSize: "13.5px", lineHeight: 1.62, color: "rgba(255,255,255,.64)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

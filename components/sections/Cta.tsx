"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { NavLink } from "@/components/layout/NavLink";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/company";

export function Cta() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden text-white" style={{ padding: "clamp(58px,7.5vw,104px) 0", background: "linear-gradient(130deg,#06122e 0%,#12316e 52%,#1a48b5 100%)" }}>
      <div className="grid-mask-cta absolute inset-0 pointer-events-none" />
      <div className="absolute pointer-events-none" style={{ width: 500, height: 500, borderRadius: "50%", top: -200, right: -100, background: "radial-gradient(circle,rgba(43,201,255,.34),transparent 68%)", filter: "blur(12px)", animation: "ecoFloat 11s ease-in-out infinite" }} />
      <div data-reveal className="container-x relative text-center">
        <div className="font-mono" style={{ fontSize: 12, letterSpacing: ".2em", textTransform: "uppercase", color: "#7fd3ff" }}>{t.ctaBand.eyebrow}</div>
        <h2 className="font-heading font-bold mx-auto mt-[14px]" style={{ fontSize: "clamp(26px,4vw,50px)", lineHeight: 1.08, letterSpacing: "-.02em", textWrap: "balance" }}>{t.ctaBand.title}</h2>
        <p className="mx-auto mt-[18px]" style={{ fontSize: "clamp(15px,1.4vw,18px)", lineHeight: 1.7, color: "rgba(255,255,255,.82)", maxWidth: "54ch" }}>{t.ctaBand.sub}</p>
        <div className="flex flex-wrap gap-[14px] justify-center mt-[34px]">
          <NavLink navKey="contact" className="inline-flex items-center gap-[9px] font-semibold text-base px-[26px] py-[15px] rounded-[13px] transition-transform hover:-translate-y-[3px]" style={{ background: "#fff", color: "#0a1633", boxShadow: "0 18px 40px -16px rgba(0,0,0,.5)" }}>
            {t.cta.quote}
            <Icon name="arrow_forward" style={{ fontSize: 19 }} />
          </NavLink>
          <a href={company.telHref} className="inline-flex items-center gap-[9px] font-semibold text-base px-[24px] py-[15px] rounded-[13px] border border-white/30 transition-colors hover:bg-white/10 hover:border-white/60" style={{ color: "#fff" }}>
            <Icon name="call" style={{ fontSize: 19 }} />
            {company.phoneDisplay}
          </a>
          <a href={company.mailHref} className="inline-flex items-center gap-[9px] font-semibold text-base px-[24px] py-[15px] rounded-[13px] border border-white/30 transition-colors hover:bg-white/10 hover:border-white/60" style={{ color: "#fff" }}>
            <Icon name="mail" style={{ fontSize: 19 }} />
            {t.cta.email}
          </a>
        </div>
      </div>
    </section>
  );
}

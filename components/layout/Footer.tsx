"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { NavLink } from "./NavLink";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/company";
import { NAV_KEYS } from "@/lib/nav";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="relative overflow-hidden text-white pt-[clamp(56px,7vw,88px)] pb-[30px]" style={{ background: "linear-gradient(160deg,#081a3d,#06122e)" }}>
      <div className="absolute pointer-events-none" style={{ width: 520, height: 520, borderRadius: "50%", bottom: -260, right: -120, background: "radial-gradient(circle,rgba(45,107,255,.26),transparent 70%)", filter: "blur(16px)" }} />
      <div className="absolute left-0 right-0 text-center font-heading font-bold pointer-events-none whitespace-nowrap overflow-hidden" style={{ bottom: "-2.5vw", fontSize: "clamp(78px,19vw,290px)", lineHeight: 0.78, letterSpacing: "-.04em", color: "rgba(255,255,255,.035)" }}>
        ECOTEL
      </div>

      <div className="container-x relative">
        <div className="grid gap-[clamp(32px,4vw,56px)] pb-[42px] border-b border-white/10" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))" }}>
          {/* brand */}
          <div className="max-w-[340px]">
            <div className="flex items-center gap-3">
              <span className="w-[38px] h-[38px] rounded-[11px] flex items-center justify-center" style={{ background: "linear-gradient(140deg,#3b82f6,#0a1f44)" }}>
                <span className="w-3 h-3 bg-white rounded-[2px]" style={{ transform: "rotate(45deg)" }} />
              </span>
              <div className="leading-[1.1]">
                <div className="font-heading font-bold text-[19px]">ECOTEL</div>
                <div className="font-mono text-[9.5px] tracking-[.34em]" style={{ color: "#7fd3ff" }}>SOLUTION</div>
              </div>
            </div>
            <p className="text-sm leading-[1.7] mt-[18px]" style={{ color: "rgba(255,255,255,.66)" }}>{t.footer.tagline}</p>
            <div className="flex gap-[10px] mt-5">
              <a href={company.telHref} className="inline-flex items-center gap-[7px] rounded-[11px] px-[15px] py-[10px] text-[13.5px] font-medium border border-white/15 transition-colors hover:bg-white/[.16]" style={{ background: "rgba(255,255,255,.08)" }}>
                <Icon name="call" style={{ fontSize: 17, color: "#7fd3ff" }} />
                {t.cta.call}
              </a>
              <a href={company.mailHref} className="inline-flex items-center gap-[7px] rounded-[11px] px-[15px] py-[10px] text-[13.5px] font-medium border border-white/15 transition-colors hover:bg-white/[.16]" style={{ background: "rgba(255,255,255,.08)" }}>
                <Icon name="mail" style={{ fontSize: 17, color: "#7fd3ff" }} />
                {t.cta.email}
              </a>
            </div>
          </div>

          {/* menu */}
          <div>
            <div className="font-mono text-[11px] tracking-[.18em] uppercase mb-4" style={{ color: "rgba(255,255,255,.5)" }}>{t.footer.menu}</div>
            {NAV_KEYS.map((key) => (
              <NavLink key={key} navKey={key} className="block text-[14.5px] py-[7px] transition-colors hover:text-white" style={{ color: "rgba(255,255,255,.78)" }}>
                {t.nav[key]}
              </NavLink>
            ))}
          </div>

          {/* contact */}
          <div>
            <div className="font-mono text-[11px] tracking-[.18em] uppercase mb-4" style={{ color: "rgba(255,255,255,.5)" }}>{t.footer.contactH}</div>
            <div className="flex gap-[11px] text-sm leading-[1.6] mb-[14px]" style={{ color: "rgba(255,255,255,.78)" }}>
              <Icon name="location_on" style={{ fontSize: 19, color: "#7fd3ff", flexShrink: 0 }} />
              <span>{t.contact.addr}</span>
            </div>
            <a href={company.telHref} className="flex gap-[11px] text-sm leading-[1.6] mb-[14px] transition-colors hover:text-white" style={{ color: "rgba(255,255,255,.78)" }}>
              <Icon name="call" style={{ fontSize: 19, color: "#7fd3ff", flexShrink: 0 }} />
              <span>{company.phoneDisplay}</span>
            </a>
            <a href={company.mailHref} className="flex gap-[11px] text-sm leading-[1.6] break-all transition-colors hover:text-white" style={{ color: "rgba(255,255,255,.78)" }}>
              <Icon name="mail" style={{ fontSize: 19, color: "#7fd3ff", flexShrink: 0 }} />
              <span>{company.email}</span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 justify-between items-center pt-6 text-[12.5px]" style={{ color: "rgba(255,255,255,.5)" }}>
          <span>© 2026 {t.footer.company}</span>
          <span className="font-mono">{t.footer.tax}</span>
        </div>
      </div>
    </footer>
  );
}

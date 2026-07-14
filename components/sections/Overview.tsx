"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { NavLink } from "@/components/layout/NavLink";
import { Icon } from "@/components/ui/Icon";
import type { NavKey } from "@/lib/content";

/**
 * "How we can help" quick-nav cards. Kept for a potential multi-page home;
 * not rendered on the one-page `/` (matches the prototype).
 */
export function Overview() {
  const { t } = useLang();

  return (
    <section style={{ padding: "clamp(60px,8vw,104px) 0", background: "#f5f8fd" }}>
      <div className="container-x">
        <div data-reveal className="eyebrow" style={{ color: "#2d6bff" }}>{t.servicesEyebrow}</div>
        <h2 data-reveal className="h-display mt-[13px]" style={{ fontSize: "clamp(28px,4vw,44px)", lineHeight: 1.08 }}>{t.overview.title}</h2>
        <p data-reveal className="mt-4" style={{ fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.7, color: "#56627b", maxWidth: "56ch" }}>{t.overview.sub}</p>
        <div className="grid gap-[clamp(16px,1.8vw,24px)] mt-[clamp(34px,4vw,52px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(260px,100%),1fr))" }}>
          {t.overview.items.map((item) => (
            <div key={item.title} data-reveal>
              <NavLink navKey={item.to as NavKey} className="card block h-full" style={{ borderRadius: 20, padding: "clamp(24px,2.6vw,32px)" }}>
                <span className="inline-flex items-center justify-center text-white" style={{ width: 58, height: 58, borderRadius: 16, background: "linear-gradient(140deg,#06122e,#1a48b5)" }}>
                  <Icon name={item.icon} style={{ fontSize: 30 }} />
                </span>
                <h3 className="font-heading font-semibold mt-5" style={{ fontSize: 21, color: "#0a1633" }}>{item.title}</h3>
                <p className="mt-[9px] mb-4" style={{ fontSize: 14, lineHeight: 1.6, color: "#5a667e" }}>{item.desc}</p>
                <span className="inline-flex items-center gap-[6px] font-semibold" style={{ fontSize: 14, color: "#2d6bff" }}>
                  {t.cta.viewWork}
                  <Icon name="arrow_forward" style={{ fontSize: 18 }} />
                </span>
              </NavLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { Icon } from "@/components/ui/Icon";
import { pad } from "@/lib/derive";

export function Why() {
  const { t } = useLang();

  return (
    <section data-navkey="about" style={{ padding: "clamp(72px,9vw,120px) 0", background: "#f4f7fc" }}>
      <div className="container-x">
        <div className="flex flex-wrap items-end gap-x-[clamp(20px,4vw,64px)] gap-y-5 mb-[clamp(28px,3.4vw,44px)]">
          <div data-reveal className="min-w-0" style={{ flex: "1 1 440px" }}>
            <div className="eyebrow flex items-center gap-[11px]" style={{ color: "#56627b" }}>
              <span style={{ color: "#2d6bff" }}>04</span>
              <span style={{ width: 26, height: 1, background: "#2d6bff" }} />
              {t.why.eyebrow}
            </div>
            <h2 className="h-display mt-[18px]" style={{ fontSize: "clamp(28px,4vw,48px)", lineHeight: 1.05 }}>{t.why.title}</h2>
          </div>
          <p data-reveal className="min-w-0 m-0" style={{ flex: "1 1 300px", fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.75, color: "#56627b" }}>
            {t.why.sub}
          </p>
        </div>

        <div className="grid gap-x-[clamp(28px,4vw,64px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))" }}>
          {t.why.items.map((item, i) => (
            <div key={item.title} data-reveal className="flex gap-[18px]" style={{ padding: "clamp(22px,2.4vw,30px) 0", borderTop: "1px solid #e1e8f2" }}>
              <span className="font-mono flex-shrink-0" style={{ fontSize: 14, color: "#b6c2d6", paddingTop: 3 }}>{pad(i)}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-[10px]">
                  <Icon name={item.icon} style={{ fontSize: 23, color: "#2d6bff" }} />
                  <h4 className="font-heading font-semibold m-0" style={{ fontSize: 18, color: "#0a1633" }}>{item.title}</h4>
                </div>
                <p className="mt-[9px]" style={{ fontSize: 14, lineHeight: 1.64, color: "#5a667e" }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

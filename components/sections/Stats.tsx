"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { CountUp } from "@/components/ui/CountUp";

export function Stats() {
  const { t } = useLang();

  return (
    <section className="relative" style={{ background: "#06122e", padding: "0 0 clamp(56px,7vw,92px)" }}>
      <div className="container-x">
        <div className="grid gap-[clamp(18px,2vw,30px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(190px,100%),1fr))" }}>
          {t.stats.map((s, i) => (
            <div key={i} data-reveal className="text-white" style={{ padding: "clamp(22px,2.4vw,30px) 0 0", borderTop: "1px solid rgba(255,255,255,.16)" }}>
              <div className="font-heading font-bold" style={{ fontSize: "clamp(40px,5vw,60px)", lineHeight: 0.95, letterSpacing: "-.03em" }}>
                <CountUp value={s.n} />
                <span style={{ color: "#2bc9ff" }}>{s.suffix}</span>
              </div>
              <div className="font-mono mt-[14px]" style={{ fontSize: 12, letterSpacing: ".03em", color: "rgba(255,255,255,.6)", lineHeight: 1.5 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { Icon } from "@/components/ui/Icon";
import { splitClients } from "@/lib/derive";

function Chip({ name }: { name: string }) {
  return (
    <span className="client-chip">
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#2bc9ff", flexShrink: 0 }} />
      {name}
    </span>
  );
}

export function Clients() {
  const { t } = useLang();
  const { rowA, rowB, sectors } = splitClients(t.clients.groups);

  return (
    <section data-navkey="projects" className="bg-white" style={{ padding: "clamp(72px,9vw,120px) 0" }}>
      <div className="container-x">
        <div className="flex flex-wrap items-end gap-x-[clamp(20px,4vw,64px)] gap-y-5 mb-[clamp(30px,3.6vw,44px)]">
          <div data-reveal className="min-w-0" style={{ flex: "1 1 440px" }}>
            <div className="eyebrow flex items-center gap-[11px]" style={{ color: "#56627b" }}>
              <span style={{ color: "#2d6bff" }}>03</span>
              <span style={{ width: 26, height: 1, background: "#2d6bff" }} />
              {t.clients.eyebrow}
            </div>
            <h2 className="h-display mt-[18px]" style={{ fontSize: "clamp(28px,4vw,48px)", lineHeight: 1.05 }}>{t.clients.title}</h2>
          </div>
          <p data-reveal className="min-w-0 m-0" style={{ flex: "1 1 300px", fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.75, color: "#56627b" }}>
            {t.clients.sub}
          </p>
        </div>

        <div data-reveal className="flex flex-wrap gap-x-[22px] gap-y-[10px] mb-[clamp(26px,3vw,40px)]">
          {sectors.map((s) => (
            <span key={s} className="inline-flex items-center gap-2 font-mono" style={{ fontSize: "11.5px", letterSpacing: ".08em", color: "#52607a" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#2d6bff" }} />
              {s}
            </span>
          ))}
        </div>

        <div data-reveal className="relative overflow-hidden marquee-mask">
          <div className="marquee-track marquee-a">
            {[...rowA, ...rowA].map((name, i) => (
              <Chip key={`a-${i}`} name={name} />
            ))}
          </div>
        </div>
        <div data-reveal className="relative overflow-hidden marquee-mask mt-[14px]">
          <div className="marquee-track marquee-b">
            {[...rowB, ...rowB].map((name, i) => (
              <Chip key={`b-${i}`} name={name} />
            ))}
          </div>
        </div>

        <div data-reveal className="relative overflow-hidden flex gap-[15px] items-start text-white mt-[clamp(28px,3.4vw,40px)]" style={{ background: "linear-gradient(135deg,#06122e,#16357a)", borderRadius: 16, padding: "clamp(22px,2.8vw,32px)" }}>
          <div className="absolute pointer-events-none" style={{ width: 320, height: 320, borderRadius: "50%", top: -160, right: -60, background: "radial-gradient(circle,rgba(43,201,255,.26),transparent 70%)" }} />
          <Icon name="workspace_premium" style={{ color: "#2bc9ff", fontSize: 26, flexShrink: 0, position: "relative" }} />
          <p className="m-0 relative" style={{ fontSize: "14.5px", lineHeight: 1.7, color: "rgba(255,255,255,.9)" }}>{t.clients.note}</p>
        </div>
      </div>
    </section>
  );
}

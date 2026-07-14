"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import type { NavKey } from "@/lib/content";

/** Hero band for the routed (multi-page) views. */
export function PageHead({ titleKey }: { titleKey: NavKey }) {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden text-white" style={{ background: "linear-gradient(140deg,#06122e,#122c63)", padding: "clamp(118px,14vh,150px) 0 clamp(40px,6vw,64px)" }}>
      <div className="absolute pointer-events-none" style={{ width: 420, height: 420, borderRadius: "50%", top: -160, right: -80, background: "radial-gradient(circle,rgba(43,201,255,.32),transparent 70%)", filter: "blur(12px)" }} />
      <div className="container-x relative">
        <div className="font-mono" style={{ fontSize: 12, letterSpacing: ".2em", textTransform: "uppercase", color: "#7fd3ff" }}>{t.brand}</div>
        <h1 className="font-heading font-bold mt-3" style={{ fontSize: "clamp(30px,4.4vw,50px)", letterSpacing: "-.02em" }}>{t.nav[titleKey]}</h1>
      </div>
    </section>
  );
}

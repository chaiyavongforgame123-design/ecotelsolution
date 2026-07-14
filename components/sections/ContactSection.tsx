"use client";

import { useLang } from "@/components/providers/LanguageProvider";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "./ContactForm";
import { company } from "@/lib/company";

function InfoRow({ icon, label, value, href, mono }: { icon: string; label: string; value: string; href?: string; mono?: boolean }) {
  const inner = (
    <>
      <Icon name={icon} style={{ color: "#2bc9ff", fontSize: 22, flexShrink: 0 }} />
      <div style={{ minWidth: 0 }}>
        <div className="font-mono" style={{ fontSize: "10.5px", letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(255,255,255,.55)" }}>{label}</div>
        <div className={mono ? "font-mono" : ""} style={{ fontSize: "14.5px", color: "#fff", marginTop: 4, lineHeight: 1.55, wordBreak: "break-word" }}>{value}</div>
      </div>
    </>
  );
  const cls = "flex gap-[13px] items-start py-[15px]";
  const style: React.CSSProperties = { borderBottom: "1px solid rgba(255,255,255,.12)" };
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls + " transition-opacity hover:opacity-85"} style={style}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export function ContactSection() {
  const { t } = useLang();

  return (
    <section id="contact" data-navkey="contact" style={{ padding: "clamp(64px,9vw,124px) 0", background: "#f5f8fd", scrollMarginTop: "var(--header-h)" }}>
      <div className="container-x">
        <div className="flex flex-wrap items-end gap-x-[clamp(20px,4vw,64px)] gap-y-5 mb-[clamp(34px,4vw,52px)]">
          <div data-reveal className="min-w-0" style={{ flex: "1 1 420px" }}>
            <div className="eyebrow flex items-center gap-[11px]" style={{ color: "#56627b" }}>
              <span style={{ color: "#2d6bff" }}>06</span>
              <span style={{ width: 26, height: 1, background: "#2d6bff" }} />
              {t.contact.eyebrow}
            </div>
            <h2 className="h-display mt-[18px]" style={{ fontSize: "clamp(30px,4.4vw,52px)" }}>{t.contact.title}</h2>
          </div>
          <p data-reveal className="min-w-0 m-0" style={{ flex: "1 1 300px", fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.75, color: "#56627b" }}>
            {t.contact.sub}
          </p>
        </div>

        <div className="grid items-stretch gap-[clamp(18px,2.4vw,30px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(330px,100%),1fr))" }}>
          {/* info card */}
          <div data-reveal className="relative overflow-hidden text-white" style={{ background: "linear-gradient(155deg,#06122e,#16357a)", borderRadius: 18, padding: "clamp(26px,3.2vw,40px)" }}>
            <div className="absolute pointer-events-none" style={{ width: 340, height: 340, borderRadius: "50%", bottom: -180, right: -100, background: "radial-gradient(circle,rgba(45,107,255,.34),transparent 70%)" }} />
            <div className="relative">
              <div className="font-heading font-bold mb-2" style={{ fontSize: "clamp(18px,2.2vw,22px)", lineHeight: 1.35 }}>{t.contact.company}</div>
              <InfoRow icon="location_on" label={t.contact.addrLabel} value={t.contact.addr} href={company.mapHref} />
              <InfoRow icon="call" label={t.contact.phoneLabel} value={company.phoneDisplay} href={company.telHref} />
              <InfoRow icon="mail" label={t.contact.emailLabel} value={company.email} href={company.mailHref} />
              <div className="flex gap-[13px] items-start py-[15px]">
                <Icon name="receipt_long" style={{ color: "#2bc9ff", fontSize: 22, flexShrink: 0 }} />
                <div>
                  <div className="font-mono" style={{ fontSize: "10.5px", letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(255,255,255,.55)" }}>{t.contact.taxLabel}</div>
                  <div className="font-mono" style={{ fontSize: "14.5px", color: "#fff", marginTop: 4 }}>{company.taxId}</div>
                </div>
              </div>
              <div className="flex gap-[11px] mt-[18px]">
                <a href={company.telHref} className="flex-1 inline-flex items-center justify-center gap-2 font-semibold text-[15px] rounded-[12px] transition-opacity hover:opacity-90" style={{ background: "#fff", color: "#0a1633", padding: 13 }}>
                  <Icon name="call" style={{ fontSize: 18 }} />
                  {t.cta.call}
                </a>
                <a href={company.mailHref} className="flex-1 inline-flex items-center justify-center gap-2 font-semibold text-[15px] rounded-[12px] text-white transition-colors hover:bg-white/[.18]" style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", padding: 13 }}>
                  <Icon name="mail" style={{ fontSize: 18 }} />
                  {t.cta.email}
                </a>
              </div>
            </div>
          </div>

          {/* form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

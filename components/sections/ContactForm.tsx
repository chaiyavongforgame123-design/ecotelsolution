"use client";

import { useState } from "react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/company";

type Status = "idle" | "submitting" | "success" | "error";

const fieldCls = "focus-field w-full text-[15px] rounded-[12px] px-[15px] py-[13px]";
const fieldStyle: React.CSSProperties = { fontFamily: "inherit", color: "#0a1633", background: "#f7f9fd", border: "1px solid #e2e8f2", outline: "none" };

export function ContactForm() {
  const { t, lang } = useLang();
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", phone: "", message: "", company_website: "" });

  const tx = {
    sending: lang === "th" ? "กำลังส่ง…" : "Sending…",
    successTitle: lang === "th" ? "ได้รับข้อมูลแล้ว ✓" : "Message received ✓",
    successBody: lang === "th" ? "ขอบคุณครับ ทีมงานจะติดต่อกลับโดยเร็วที่สุด" : "Thank you — our team will get back to you shortly.",
    again: lang === "th" ? "ส่งใหม่อีกครั้ง" : "Send another",
    errorBody: lang === "th" ? "ส่งไม่สำเร็จ กรุณาลองอีกครั้ง หรือ" : "Couldn’t send. Please try again, or",
    mail: lang === "th" ? "ส่งทางอีเมล" : "email us directly",
    required: lang === "th" ? "กรุณากรอกชื่อและช่องทางติดต่อ" : "Please enter your name and a way to reach you.",
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent("ขอใบเสนอราคา / Quote request" + (form.name ? ` - ${form.name}` : ""));
    const body = encodeURIComponent(`ชื่อ / Name: ${form.name}\nเบอร์ / Phone: ${form.phone}\n\n${form.message}`);
    return `${company.mailHref}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || (!form.phone.trim() && !form.message.trim())) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      setStatus(res.ok && data.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div data-reveal className="bg-white flex flex-col items-center justify-center text-center" style={{ border: "1px solid #e7ecf4", borderRadius: 18, padding: "clamp(30px,4vw,48px)", boxShadow: "0 30px 60px -42px rgba(20,50,120,.45)" }}>
        <span className="inline-flex items-center justify-center" style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(140deg,#3b82f6,#0a1f44)", color: "#fff" }}>
          <Icon name="check" style={{ fontSize: 34 }} />
        </span>
        <h3 className="font-heading font-bold mt-5" style={{ fontSize: "clamp(19px,2.2vw,24px)", color: "#0a1633" }}>{tx.successTitle}</h3>
        <p className="mt-2" style={{ fontSize: 15, color: "#56627b", lineHeight: 1.7 }}>{tx.successBody}</p>
        <button onClick={() => { setForm({ name: "", phone: "", message: "", company_website: "" }); setStatus("idle"); }} className="mt-6 font-semibold cursor-pointer" style={{ color: "#2d6bff" }}>
          {tx.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} data-reveal className="bg-white flex flex-col" style={{ border: "1px solid #e7ecf4", borderRadius: 18, padding: "clamp(26px,3.2vw,40px)", boxShadow: "0 30px 60px -42px rgba(20,50,120,.45)" }}>
      <h3 className="font-heading font-bold m-0 mb-[6px]" style={{ fontSize: "clamp(19px,2.2vw,24px)", color: "#0a1633" }}>{t.cta.quote}</h3>

      <label htmlFor="cf-name" className="font-medium" style={{ fontSize: 13, color: "#46536e", margin: "16px 0 7px" }}>{t.contact.formName}</label>
      <input id="cf-name" name="name" type="text" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={fieldCls} style={fieldStyle} />

      <label htmlFor="cf-phone" className="font-medium" style={{ fontSize: 13, color: "#46536e", margin: "16px 0 7px" }}>{t.contact.formPhone}</label>
      <input id="cf-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={fieldCls} style={fieldStyle} />

      <label htmlFor="cf-msg" className="font-medium" style={{ fontSize: 13, color: "#46536e", margin: "16px 0 7px" }}>{t.contact.formMsg}</label>
      <textarea id="cf-msg" name="message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={fieldCls} style={{ ...fieldStyle, resize: "vertical" }} />

      {/* honeypot — hidden from humans */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={form.company_website} onChange={(e) => setForm({ ...form, company_website: e.target.value })} aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />

      {status === "error" && (
        <p style={{ marginTop: 14, fontSize: 13.5, color: "#c0344d" }}>
          {!form.name.trim() || (!form.phone.trim() && !form.message.trim()) ? tx.required : tx.errorBody}{" "}
          <a href={mailtoHref()} className="font-semibold underline" style={{ color: "#2d6bff" }}>{tx.mail}</a>
        </p>
      )}

      <button type="submit" disabled={status === "submitting"} className="mt-[22px] inline-flex items-center justify-center gap-[9px] text-white font-semibold text-base rounded-[13px] cursor-pointer border-0 transition-transform hover:-translate-y-[2px] disabled:opacity-70 disabled:cursor-default" style={{ background: "#2d6bff", padding: 15, boxShadow: "0 16px 32px -14px rgba(45,107,255,.75)", fontFamily: "inherit" }}>
        {status === "submitting" ? tx.sending : t.contact.formSend}
        <Icon name="send" style={{ fontSize: 19 }} />
      </button>
    </form>
  );
}

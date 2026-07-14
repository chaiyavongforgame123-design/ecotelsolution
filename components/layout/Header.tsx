"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/providers/LanguageProvider";
import { useMode } from "@/components/providers/ModeProvider";
import { useScroll } from "@/components/hooks/useScroll";
import { useScrollSpy } from "@/components/hooks/useScrollSpy";
import { NavLink } from "./NavLink";
import { Icon } from "@/components/ui/Icon";
import { NAV_KEYS } from "@/lib/nav";
import type { NavKey } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const { t, lang, toggle } = useLang();
  const { mode } = useMode();
  const { scrolled, narrow } = useScroll();
  const [navOpen, setNavOpen] = useState(false);

  // Close the mobile dropdown if the viewport grows past the burger breakpoint.
  useEffect(() => {
    if (!narrow) setNavOpen(false);
  }, [narrow]);

  const onHome = pathname === "/";
  const spyActive = useScrollSpy(onHome && mode === "onepage");
  const activeKey: NavKey = onHome
    ? mode === "onepage"
      ? spyActive
      : "home"
    : (NAV_KEYS.includes(pathname.split("/")[1] as NavKey) ? (pathname.split("/")[1] as NavKey) : "home");

  const transparent = onHome && !scrolled && !navOpen;
  const navMuted = transparent ? "rgba(255,255,255,.8)" : "#56627b";
  const navInk = transparent ? "#ffffff" : "#0a1633";
  const segBorder = transparent ? "rgba(255,255,255,.24)" : "#e2e8f2";
  const segBg = transparent ? "rgba(255,255,255,.08)" : "#f2f5fa";

  const headerStyle: React.CSSProperties = {
    background: transparent ? "rgba(8,18,42,0)" : "rgba(255,255,255,.86)",
    borderBottom: transparent ? "1px solid rgba(255,255,255,0)" : "1px solid #e7ecf4",
    boxShadow: transparent ? "none" : "0 8px 30px -20px rgba(10,22,51,.4)",
    backdropFilter: transparent ? "blur(0px)" : "saturate(180%) blur(14px)",
    WebkitBackdropFilter: transparent ? "blur(0px)" : "saturate(180%) blur(14px)",
    transition: "background .35s ease, box-shadow .35s ease, border-color .35s ease",
  };

  const closeNav = () => setNavOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-[60]" style={headerStyle}>
      <div className="container-x flex items-center justify-between gap-[18px]" style={{ height: "var(--header-h)" }}>
        {/* logo */}
        <NavLink navKey="home" className="flex items-center gap-3 shrink-0" onClick={closeNav}>
          <span
            className="relative w-9 h-9 rounded-[10px] flex items-center justify-center"
            style={{ background: "linear-gradient(140deg,#3b82f6,#0a1f44)", boxShadow: "0 6px 16px -6px rgba(45,107,255,.6)" }}
          >
            <span className="w-[11px] h-[11px] bg-white rounded-[2px]" style={{ transform: "rotate(45deg)" }} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading font-bold text-[18px] tracking-[.02em] transition-colors" style={{ color: transparent ? "#fff" : "#0a1633" }}>
              ECOTEL
            </span>
            <span className="font-mono font-medium text-[9.5px] tracking-[.34em] transition-colors" style={{ color: transparent ? "rgba(255,255,255,.72)" : "#2d6bff" }}>
              SOLUTION
            </span>
          </span>
        </NavLink>

        {/* desktop nav */}
        <nav className="hidden min-[940px]:flex items-center gap-[clamp(20px,2.4vw,34px)]">
          {NAV_KEYS.map((key) => {
            const active = activeKey === key;
            return (
              <NavLink
                key={key}
                navKey={key}
                active={active}
                onClick={closeNav}
                className="navlink relative text-[15px] py-[6px] tracking-[.01em] transition-colors"
                style={{ color: active ? "#2d6bff" : navMuted, fontWeight: active ? 600 : 500 }}
              >
                {t.nav[key]}
                <span className="nav-underline" />
              </NavLink>
            );
          })}
        </nav>

        {/* desktop right controls */}
        <div className="hidden min-[940px]:flex items-center gap-[14px] shrink-0">
          <button
            onClick={toggle}
            className="flex items-center gap-[6px] rounded-full cursor-pointer font-mono text-xs font-medium px-[13px] py-[7px] transition-all"
            style={{ border: `1px solid ${segBorder}`, background: "transparent", color: navInk, letterSpacing: ".06em" }}
            aria-label="Switch language"
          >
            <Icon name="language" style={{ fontSize: 17 }} />
            {lang === "th" ? "EN" : "ไทย"}
          </button>
          <NavLink
            navKey="contact"
            onClick={closeNav}
            className="btn-primary inline-flex items-center gap-[7px] font-semibold text-sm text-white px-[18px] py-[10px] rounded-[11px]"
          >
            {t.cta.contact}
            <Icon name="arrow_outward" style={{ fontSize: 17 }} />
          </NavLink>
        </div>

        {/* burger */}
        <button
          onClick={() => setNavOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={navOpen}
          className="min-[940px]:hidden flex items-center justify-center w-11 h-11 rounded-[12px] cursor-pointer"
          style={{ border: `1px solid ${segBorder}`, background: segBg, color: navInk }}
        >
          <Icon name={navOpen ? "close" : "menu"} style={{ fontSize: 26 }} />
        </button>
      </div>

      {/* mobile dropdown */}
      {navOpen && (
        <div className="min-[940px]:hidden bg-white border-t border-[#e7ecf4] px-[clamp(18px,4vw,56px)] pt-[14px] pb-[26px]" style={{ boxShadow: "0 20px 30px -18px rgba(10,22,51,.25)" }}>
          {NAV_KEYS.map((key) => {
            const active = activeKey === key;
            return (
              <NavLink
                key={key}
                navKey={key}
                onClick={closeNav}
                className="flex items-center justify-between py-[14px] px-1 border-b border-[#eef2f8] text-[18px]"
                style={{ color: active ? "#2d6bff" : "#0a1633", fontWeight: active ? 600 : 500 }}
              >
                {t.nav[key]}
                <Icon name="chevron_right" style={{ fontSize: 20, color: "#9aa7bf" }} />
              </NavLink>
            );
          })}
          <button
            onClick={toggle}
            className="w-full flex items-center justify-center gap-2 mt-[18px] rounded-[12px] cursor-pointer font-mono text-sm font-medium py-[12px]"
            style={{ border: "1px solid #e2e8f2", background: "#f5f8fd", color: "#0a1633" }}
          >
            <Icon name="language" style={{ fontSize: 18 }} />
            {lang === "th" ? "English" : "ภาษาไทย"}
          </button>
          <NavLink
            navKey="contact"
            onClick={closeNav}
            className="flex items-center justify-center gap-2 mt-[12px] text-white font-semibold text-base py-[14px] rounded-[12px]"
            style={{ background: "#2d6bff" }}
          >
            {t.cta.contact}
            <Icon name="arrow_outward" style={{ fontSize: 19 }} />
          </NavLink>
        </div>
      )}
    </header>
  );
}

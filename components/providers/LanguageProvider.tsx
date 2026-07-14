"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { content, type Dict, type Lang } from "@/lib/content";

type LangCtx = { lang: Lang; t: Dict; toggle: () => void; setLang: (l: Lang) => void };
const Ctx = createContext<LangCtx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Server + first client render are Thai (primary market) → no hydration mismatch.
  const [lang, setLangState] = useState<Lang>("th");

  useEffect(() => {
    try {
      const s = localStorage.getItem("ecotel_lang");
      if (s === "en" || s === "th") {
        setLangState(s);
        document.documentElement.lang = s;
      }
    } catch {
      /* localStorage unavailable */
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("ecotel_lang", l);
    } catch {
      /* ignore */
    }
    try {
      document.documentElement.lang = l;
    } catch {
      /* ignore */
    }
  };

  const toggle = () => setLang(lang === "th" ? "en" : "th");

  return <Ctx.Provider value={{ lang, t: content[lang] as Dict, toggle, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLang must be used within LanguageProvider");
  return c;
}

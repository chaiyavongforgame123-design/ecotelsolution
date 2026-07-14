"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Mode } from "@/lib/nav";

type ModeCtx = { mode: Mode; setMode: (m: Mode) => void };
const Ctx = createContext<ModeCtx | null>(null);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode>("onepage");

  useEffect(() => {
    try {
      const s = localStorage.getItem("ecotel_mode");
      if (s === "onepage" || s === "multipage") setModeState(s);
    } catch {
      /* ignore */
    }
  }, []);

  const setMode = (m: Mode) => {
    setModeState(m);
    try {
      localStorage.setItem("ecotel_mode", m);
    } catch {
      /* ignore */
    }
  };

  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}

export function useMode() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMode must be used within ModeProvider");
  return c;
}

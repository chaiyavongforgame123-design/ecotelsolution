"use client";

import { LanguageProvider } from "./LanguageProvider";
import { ModeProvider } from "./ModeProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ModeProvider>{children}</ModeProvider>
    </LanguageProvider>
  );
}

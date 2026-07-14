"use client";

import { useEffect, useState } from "react";
import type { NavKey } from "@/lib/content";

/**
 * Active-section highlight for the one-page home. Mirrors the prototype: the
 * section whose box straddles a horizontal trigger line (just below the header)
 * becomes active. Disabled (returns "home") when not applicable.
 */
export function useScrollSpy(enabled: boolean): NavKey {
  const [active, setActive] = useState<NavKey>("home");

  useEffect(() => {
    if (!enabled) return;
    let tick = false;
    const onScroll = () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-navkey]"));
        const line = 130;
        // Preserve the current active key when no section straddles the trigger
        // line (e.g. over the Stats / CTA gap bands) so it doesn't flicker home.
        setActive((prev) => {
          let cur: NavKey = prev;
          for (const s of secs) {
            const r = s.getBoundingClientRect();
            if (r.top <= line && r.bottom > line) cur = (s.dataset.navkey as NavKey) ?? cur;
          }
          return cur;
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);

  return active;
}

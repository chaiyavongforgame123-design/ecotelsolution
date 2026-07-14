"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Reveal-on-scroll for any element marked `data-reveal`. Ported from the
 * prototype: JS applies the hidden state (so content stays visible without JS /
 * for crawlers), staggers the transition, and a 2.4s safety net force-reveals
 * everything in case the observer never fires. Re-scans on route change.
 */
export function RevealManager() {
  const pathname = usePathname();
  const io = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = (el: HTMLElement) => {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.dataset.revealed = "1";
    };

    if (reduce) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(reveal);
      return;
    }

    if (!io.current) {
      io.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              reveal(e.target as HTMLElement);
              io.current?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
      );
    }

    const scan = () => {
      let n = 0;
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.dataset.revealed || el.dataset.revPrep) return;
        el.dataset.revPrep = "1";
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition =
          "opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1)";
        el.style.transitionDelay = Math.min(n * 55, 330) + "ms";
        n++;
        io.current?.observe(el);
      });
    };

    const raf = requestAnimationFrame(scan);
    const safety = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(reveal);
    }, 2400);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, [pathname]);

  useEffect(() => () => io.current?.disconnect(), []);

  return null;
}

"use client";

import { useEffect, useState } from "react";

/** Tracks page scroll (>24px) and narrow viewport (<940px) for the header. */
export function useScroll() {
  const [scrolled, setScrolled] = useState(false);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onResize = () => setNarrow(window.innerWidth < 940);
    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return { scrolled, narrow };
}

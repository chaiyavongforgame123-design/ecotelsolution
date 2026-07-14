import type { NavKey } from "./content";

export type Mode = "onepage" | "multipage";
export const NAV_KEYS: NavKey[] = ["home", "services", "projects", "about", "contact"];

/**
 * Resolve a nav target into an href given the current layout mode and route.
 * - multipage: real routes (`/`, `/services`, …)
 * - onepage on `/`: same-page hash (CSS smooth-scroll handles it)
 * - onepage elsewhere: `/#hash` so we land on home then scroll
 */
export function navHref(key: NavKey, mode: Mode, pathname: string): string {
  if (mode === "multipage") return key === "home" ? "/" : `/${key}`;
  const hash = key === "home" ? "" : `#${key}`;
  return pathname === "/" ? hash || "#home" : `/${hash}`;
}

/** True when an href is a same-page hash (so we scroll instead of routing). */
export const isHashLink = (href: string) => href.startsWith("#");

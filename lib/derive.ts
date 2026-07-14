/** Pure helpers that mirror the prototype's `renderVals()` derivations. */
import type { Dict } from "./content";

/** Two-digit zero-padded ordinal, e.g. 1 -> "01". */
export const pad = (i: number) => String(i + 1).padStart(2, "0");

/** Flatten client groups into two marquee rows + the list of sector names. */
export function splitClients(groups: Dict["clients"]["groups"]) {
  const all = groups.reduce<string[]>((acc, g) => acc.concat(g.items), []);
  const half = Math.ceil(all.length / 2);
  return {
    rowA: all.slice(0, half),
    rowB: all.slice(half),
    sectors: groups.map((g) => g.name),
  };
}

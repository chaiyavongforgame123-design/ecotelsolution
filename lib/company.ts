/**
 * Single source of truth for company contact details (NAP), tax id, LINE and map.
 * Swap the email / LINE placeholders here once the real ones are available.
 */
import type { Lang } from "./content";

export const company = {
  brand: "ECOTEL SOLUTION",
  legalName: { th: "บริษัท เอโคเทล โซลูชัน จำกัด", en: "Ecotel Solution Co., Ltd." },
  phoneDisplay: "084-945-3627",
  telHref: "tel:0849453627",
  phoneE164: "+66849453627",
  email: "surakiet.s@ecotelsolution.com",
  mailHref: "mailto:surakiet.s@ecotelsolution.com",
  lineId: "@ecotel", // kept for reference; LINE buttons replaced by email on request
  lineHref: "https://line.me/R/ti/p/@ecotel",
  taxId: "0105565053128",
  address: {
    th: "909/88 ถนนรังสิต–นครนายก ต.ประชาธิปัตย์ อ.ธัญบุรี จ.ปทุมธานี",
    en: "909/88 Rangsit–Nakhon Nayok Rd., Prachathipat, Thanyaburi, Pathum Thani",
  },
  postal: {
    streetAddress: "909/88 Rangsit–Nakhon Nayok Rd.",
    addressLocality: "Thanyaburi",
    addressRegion: "Pathum Thani",
    postalCode: "12130",
    addressCountry: "TH",
  },
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Ecotel Solution 909/88 Rangsit Nakhon Nayok Road Thanyaburi Pathum Thani"),
} as const;

export const localized = (lang: Lang) => ({
  legalName: company.legalName[lang],
  address: company.address[lang],
});

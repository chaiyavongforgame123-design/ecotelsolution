import { company } from "@/lib/company";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Organization / LocalBusiness structured data for richer search results. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.legalName.en,
    alternateName: company.legalName.th,
    url: SITE_URL,
    image: `${SITE_URL}/og.jpg`,
    telephone: company.phoneE164,
    email: company.email,
    taxID: company.taxId,
    slogan: "Your Trusted Solution Partner",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.postal.streetAddress,
      addressLocality: company.postal.addressLocality,
      addressRegion: company.postal.addressRegion,
      postalCode: company.postal.postalCode,
      addressCountry: company.postal.addressCountry,
    },
    areaServed: "TH",
    sameAs: [company.lineHref],
    hasMap: company.mapHref,
    knowsAbout: ["CCTV", "Fiber optic", "Solar PV & ESS", "Networking", "EV charging", "Interior fit-out", "Software"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

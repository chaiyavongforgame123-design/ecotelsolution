/**
 * Canonical public site URL, normalized so downstream `new URL()` never throws.
 *
 * Accepts NEXT_PUBLIC_SITE_URL with OR without a protocol — e.g. both
 * "ecotelsolution.com" and "https://ecotelsolution.com" work — and strips any
 * trailing slash. This makes the build resilient to a host env var that was set
 * to a bare domain (a common mistake that otherwise crashes metadataBase).
 */
const raw = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").trim();

export const SITE_URL = (/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).replace(/\/+$/, "");

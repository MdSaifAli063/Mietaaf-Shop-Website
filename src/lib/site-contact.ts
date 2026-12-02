/** Customer-facing phone (UI copy). */
export const SITE_PHONE_DISPLAY = "+91 74110 25321";

/** E.164 digits only (no +) — WhatsApp `wa.me` and `NEXT_PUBLIC_WHATSAPP_NUMBER` default. */
export const SITE_WHATSAPP_E164_DIGITS = "917411025321";

/** `tel:` and schema.org `telephone`. */
export const SITE_PHONE_E164_PLUS = "+917411025321";

export const SITE_ADDRESS_DISPLAY =
  "Shop No. 34, Plazzo Mall, No. 63, Ibrahim Sahib St, off Commercial Street, Tasker Town, Shivaji Nagar, Bengaluru, Karnataka 560001";

/** Replace legacy Dharmaraja Koil Street addresses stored in Firestore with the current studio address. */
export function resolveSiteAddress(value?: unknown): string {
  if (typeof value !== "string") return SITE_ADDRESS_DISPLAY;
  const trimmed = value.trim();
  if (!trimmed || /dharmaraja\s*koil/i.test(trimmed)) {
    return SITE_ADDRESS_DISPLAY;
  }
  return trimmed;
}

/** Public inbox for UI + mailto: links */
export const SITE_EMAIL_DISPLAY = "mietaaf@gmail.com";

/** Existing Google Business Profile supplied by the business owner. */
export const SITE_GOOGLE_BUSINESS_PROFILE_URL = "https://share.google/IAhviumKntqp7Cz68";

/** Open in Maps app / browser (canonical search link pinned to Mietaaf Couture LLP). */
export function getSiteMapsUrl(address = SITE_ADDRESS_DISPLAY): string {
  const q = encodeURIComponent(`Mietaaf Couture LLP, ${address}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

export const SITE_GOOGLE_MAPS_URL = getSiteMapsUrl(SITE_ADDRESS_DISPLAY);

/** Google Maps iframe (pinned to Mietaaf Couture LLP — no API key required). */
export function getSiteMapsEmbedSrc(address = SITE_ADDRESS_DISPLAY): string {
  const q = encodeURIComponent(`Mietaaf Couture LLP, ${address}`);
  return `https://maps.google.com/maps?q=${q}&hl=en&z=16&output=embed`;
}

/** Organization / LocalBusiness PostalAddress fragment for JSON-LD. */
export const SITE_ADDRESS_SCHEMA_POSTAL = {
  "@type": "PostalAddress" as const,
  streetAddress:
    "Shop No. 34, Plazzo Mall, No. 63, Ibrahim Sahib St, off Commercial Street, Tasker Town, Shivaji Nagar",
  addressLocality: "Bengaluru",
  addressRegion: "Karnataka",
  postalCode: "560001",
  addressCountry: "IN",
};

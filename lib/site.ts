// Company facts used across the site, metadata and structured data.
// Only facts the company has published belong here — no invented figures.

export const SITE_URL = "https://www.sashagc.com";

export const COMPANY = {
  name: "SASHA General Contracting",
  shortName: "SASHA GC",
  legalName: "SASHA General Contracting L.L.C – S.P.C",
  nameAr: "ساشا للمقاولات العامة",
  email: "info@sashagc.com",
  city: "Abu Dhabi",
  countryCode: "AE",
  country: "United Arab Emirates",
  licensedActivity: "All Kind Building Projects Contracting",
  /** Trade licence number. Shown under "Company details" once filled in. */
  licenceNumber: "",
  leaders: [
    { name: "Mohammad Naushad", jobTitle: "Managing Director" },
    { name: "Amzad Ali", jobTitle: "Director – Indian Operations & Manpower Mobilization" },
  ],
} as const;

type OpeningHours = { days: string[]; opens: string; closes: string };

/**
 * Details that make the company easier to check. Empty values are left out of the site and of the data
 * given to search engines, so fill in only what is true and matches the Google Business Profile.
 */
export const PROFILE: {
  /** Office address without the city, e.g. "Office 12, Building 3, Street 10, Mussafah". */
  streetAddress: string;
  /** e.g. [{ days: ["Monday", "Tuesday"], opens: "08:00", closes: "18:00" }] */
  openingHours: OpeningHours[];
  /** From Google Maps: { latitude: 24.4, longitude: 54.5 } */
  geo: { latitude: number; longitude: number } | null;
  /** Full links to the company's own pages: Google Maps, LinkedIn, Facebook, directories. */
  sameAs: string[];
} = {
  streetAddress: "",
  openingHours: [],
  geo: null,
  sameAs: [],
};

const DEFAULT_PHONE = "+971 56 237 1853";

/** Server-only: reads the public phone number from the environment. */
export function companyPhone(): string {
  return (process.env.COMPANY_PHONE || DEFAULT_PHONE).trim();
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(phone: string, text?: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

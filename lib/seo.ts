import type { Metadata } from "next";
import type { Job } from "@/lib/db";
import type { Service } from "./copy-services";
import { SERVICES_UI } from "./copy-services";
import { COMPANY, PROFILE, SITE_URL } from "./site";
import { COPY, HTML_LANG, langHref, pathLangs, type Lang } from "./copy";

/** Full address of a page in one language. */
export function pageUrl(path: string, lang: Lang): string {
  return `${SITE_URL}${langHref(path, lang)}`;
}

/** hreflang values for every language a page is written in. */
export function languageUrls(path: string): Record<string, string> {
  return Object.fromEntries(pathLangs(path).map((l) => [HTML_LANG[l], pageUrl(path, l)]));
}

/** Canonical and language links for a page's metadata. */
export function alternates(path: string, lang: Lang) {
  return { canonical: pageUrl(path, lang), languages: { ...languageUrls(path), "x-default": pageUrl(path, "en") } };
}

const OG_LOCALE: Record<Lang, string> = { en: "en_AE", ar: "ar_AE", hi: "hi_IN", hinglish: "hi_IN" };

/** Title, description, language links and share card, the same way for every page. */
export function pageMetadata(path: string, lang: Lang, title: string, description: string, absolute = false): Metadata {
  const image = { url: `/share-${lang === "hinglish" ? "en" : lang}.jpg`, width: 1200, height: 630, alt: COMPANY.name };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: alternates(path, lang),
    openGraph: { type: "website", url: pageUrl(path, lang), siteName: COMPANY.name, title, description, locale: OG_LOCALE[lang], images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** Safe to drop into <script type="application/ld+json">. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationNode(phone: string, lang: Lang) {
  const t = COPY[lang];
  return {
    "@type": ["GeneralContractor", "Organization"],
    "@id": ORG_ID,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    alternateName: [COMPANY.shortName, COMPANY.nameAr],
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/sasha-logo.png`, width: 896, height: 461 },
    image: `${SITE_URL}/sasha-logo.png`,
    description: COPY.en.footer.about,
    email: COMPANY.email,
    telephone: phone,
    address: {
      "@type": "PostalAddress",
      ...(PROFILE.streetAddress ? { streetAddress: PROFILE.streetAddress } : {}),
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.city,
      addressCountry: COMPANY.countryCode,
    },
    ...(PROFILE.geo ? { geo: { "@type": "GeoCoordinates", ...PROFILE.geo } } : {}),
    ...(PROFILE.openingHours.length
      ? {
          openingHoursSpecification: PROFILE.openingHours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    ...(PROFILE.sameAs.length ? { sameAs: PROFILE.sameAs } : {}),
    ...(COMPANY.licenceNumber
      ? { identifier: { "@type": "PropertyValue", name: "Abu Dhabi trade licence", value: COMPANY.licenceNumber } }
      : {}),
    areaServed: [
      { "@type": "City", name: "Abu Dhabi" },
      { "@type": "Country", name: COMPANY.country },
    ],
    knowsLanguage: ["en", "ar", "hi"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: phone,
        email: COMPANY.email,
        areaServed: "AE",
        availableLanguage: ["English", "Arabic", "Hindi"],
      },
    ],
    employee: COMPANY.leaders.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.jobTitle, worksFor: { "@id": ORG_ID } })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.services.title,
      itemListElement: t.services.items.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.desc, areaServed: "Abu Dhabi" },
      })),
    },
  };
}

/** FAQ markup for one audience group: 0 = clients (home page), 1 = workers (/jobs). */
function faqNode(lang: Lang, group: number, url: string) {
  const { groups, items } = COPY[lang].faq;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: HTML_LANG[lang],
    mainEntity: groups[group].items.map((i) => ({
      "@type": "Question",
      name: items[i].q,
      acceptedAnswer: { "@type": "Answer", text: items[i].a },
    })),
  };
}

export function jobsJsonLd(lang: Lang, phone: string, title: string, description: string) {
  const url = pageUrl("/jobs", lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(phone, lang),
      { "@type": "CollectionPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: HTML_LANG[lang], about: { "@id": ORG_ID } },
      faqNode(lang, 1, url),
    ],
  };
}

export function homeJsonLd(lang: Lang, phone: string) {
  const t = COPY[lang];
  const url = pageUrl("/", lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(phone, lang),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: COMPANY.name,
        inLanguage: ["en", "ar", "hi", "hi-Latn"],
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: HTML_LANG[lang],
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
      faqNode(lang, 0, url),
    ],
  };
}

type Crumb = { name: string; path: string };

function breadcrumbNode(lang: Lang, url: string, crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: pageUrl(c.path, lang) })),
  };
}

const questions = (faq: { q: string; a: string }[]) =>
  faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }));

export function servicesJsonLd(lang: Lang, phone: string, services: Service[], faq: { q: string; a: string }[]) {
  const ui = SERVICES_UI[lang];
  const url = pageUrl("/services", lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(phone, lang),
      { "@type": "CollectionPage", "@id": `${url}#webpage`, url, name: ui.metaTitle, description: ui.metaDescription, inLanguage: HTML_LANG[lang], about: { "@id": ORG_ID } },
      {
        "@type": "ItemList",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.copy[lang].name,
          url: pageUrl(`/services/${s.slug}`, lang),
        })),
      },
      breadcrumbNode(lang, url, [
        { name: ui.home, path: "/" },
        { name: ui.services, path: "/services" },
      ]),
      { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: HTML_LANG[lang], mainEntity: questions(faq) },
    ],
  };
}

export function serviceJsonLd(lang: Lang, phone: string, service: Service) {
  const ui = SERVICES_UI[lang];
  const c = service.copy[lang];
  const path = `/services/${service.slug}`;
  const url = pageUrl(path, lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(phone, lang),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        url,
        name: c.title,
        serviceType: service.copy.en.name,
        description: c.answer,
        provider: { "@id": ORG_ID },
        areaServed: [
          { "@type": "City", name: "Abu Dhabi" },
          { "@type": "Country", name: COMPANY.country },
        ],
        audience: { "@type": "BusinessAudience", audienceType: "Contractors and developers" },
      },
      breadcrumbNode(lang, url, [
        { name: ui.home, path: "/" },
        { name: ui.services, path: "/services" },
        { name: c.name, path },
      ]),
      { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: HTML_LANG[lang], mainEntity: questions(c.faq) },
    ],
  };
}

/** Reads "2,200 AED/month" style text. Returns null unless both amount and period are clear. */
export function parseMonthlySalary(text: string | null | undefined): number | null {
  if (!text || !/(month|monthly|\/\s*m\b|mahina|شهر)/i.test(text)) return null;
  const m = text.match(/(?:AED|درهم)\s*([\d,]+)|([\d,]+)\s*(?:AED|درهم)/i);
  const raw = m?.[1] || m?.[2];
  const n = raw ? Number(raw.replace(/,/g, "")) : NaN;
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function jobPostingJsonLd(job: Job) {
  const salary = parseMonthlySalary(job.salaryText);
  const inAbuDhabi = /abu dhabi|al ain|dhafra|mussafah|reem|saadiyat|yas/i.test(job.location || "Abu Dhabi");
  const description = [
    `<p>${escapeHtml(job.description)}</p>`,
    job.requirements ? `<p><strong>Requirements:</strong> ${escapeHtml(job.requirements)}</p>` : "",
    job.experience ? `<p><strong>Experience:</strong> ${escapeHtml(job.experience)}</p>` : "",
    `<p>Terms are confirmed in a written contract under UAE MOHRE regulations. SASHA General Contracting does not charge recruitment fees.</p>`,
  ].join("");

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description,
    identifier: { "@type": "PropertyValue", name: COMPANY.name, value: job.id },
    datePosted: new Date(job.createdAt).toISOString(),
    hiringOrganization: {
      "@type": "Organization",
      name: COMPANY.name,
      sameAs: SITE_URL,
      logo: `${SITE_URL}/sasha-logo.png`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location || COMPANY.city,
        ...(inAbuDhabi ? { addressRegion: "Abu Dhabi" } : {}),
        addressCountry: "AE",
      },
    },
    ...(job.employmentType ? { employmentType: job.employmentType } : {}),
    ...(job.closesAt ? { validThrough: new Date(job.closesAt).toISOString() } : {}),
    ...(job.experience ? { experienceRequirements: job.experience } : {}),
    ...(salary
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "AED",
            value: { "@type": "QuantitativeValue", value: salary, unitText: "MONTH" },
          },
        }
      : {}),
    directApply: true,
  };
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

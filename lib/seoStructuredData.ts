import { localeTag, type Locale } from "@/lib/i18n/config";
import type { Localized } from "@/lib/types";
import { absoluteUrl, localizedPath, type JsonLdObject, type SeoConfig } from "@/lib/seo";
import type { ContactLocation, SocialLink } from "@/data/contact";

interface SiteEntityInput {
  config: SeoConfig;
  locale: Locale;
  brandName: Localized;
  credentials: Localized;
  phoneHref: string;
  /** The second booking number's tel: link — empty when there is none. */
  phone2Href?: string;
  email: string;
  locations: ContactLocation[];
  socialLinks: SocialLink[];
  imageUrl: string;
}

const PROFILE_KEYS = new Set<SocialLink["key"]>(["facebook", "instagram", "youtube"]);

/** Contact details still awaiting real values show as "[...]" on the page, and must never reach search engines as facts. */
function isProvided(value: string): boolean {
  return value !== "" && !value.startsWith("[");
}

/**
 * A town on its own (e.g. "Madinaty, Egypt") is published as the locality.
 * Anything more specific — a number, or a place with its area and city such
 * as "All Seasons Park, Madinaty, New Cairo, Cairo" — is published as given,
 * as the street address. Digits count in either script.
 */
function clinicAddress(location: ContactLocation, locale: Locale): JsonLdObject {
  const address = location.address[locale];
  const parts = address.split(/[,،]/).filter((part) => part.trim());
  const hasStreet = /[0-9٠-٩]/.test(address) || parts.length >= 3;
  return { "@type": "PostalAddress", ...(hasStreet ? { streetAddress: address } : { addressLocality: address }), addressCountry: "EG" };
}

/** Verified facts about the doctor (see CONTENT-NEEDED.md → Verified). */
const ALUMNI_OF: Localized = {
  en: "Kasr Al Ainy Faculty of Medicine, Cairo University",
  ar: "كلية طب قصر العيني، جامعة القاهرة",
};
const KNOWS_ABOUT: Localized<string[]> = {
  en: [
    "Orthopedic surgery",
    "Joint surgery",
    "Spine surgery",
    "Spinal fixation",
    "Long bone fracture fixation",
    "Sports injuries",
    "Musculoskeletal conditions",
  ],
  ar: [
    "جراحة العظام",
    "جراحة المفاصل",
    "جراحة العمود الفقري",
    "تثبيت العمود الفقري",
    "تثبيت كسور العظام الطويلة",
    "إصابات الملاعب",
    "أمراض الجهاز العضلي الهيكلي",
  ],
};

/**
 * Site-wide entities, emitted once per locale from the root layout: the
 * physician (name, specialty, real contact details, real clinic addresses)
 * and the website. Only facts present in the CMS/site content go in — no
 * ratings, credentials or hours beyond what's actually published. Booking
 * times are deliberately NOT emitted as openingHours.
 */
export function siteEntityJsonLd(input: SiteEntityInput): JsonLdObject[] {
  const { config } = input;
  const physicianId = `${config.siteUrl}/#physician`;
  const websiteId = `${config.siteUrl}/#website`;
  const telephone = input.phoneHref.replace(/^tel:/, "");
  const telephones = [telephone, (input.phone2Href ?? "").replace(/^tel:/, "")].filter(isProvided);
  const locations = input.locations.filter((location) => isProvided(location.address[input.locale]));
  const sameAs = input.socialLinks.filter((link) => PROFILE_KEYS.has(link.key) && link.href.startsWith("https://")).map((link) => link.href);

  const physician: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": physicianId,
    name: input.brandName[input.locale],
    jobTitle: input.credentials[input.locale],
    medicalSpecialty: "Orthopedic",
    alumniOf: { "@type": "CollegeOrUniversity", name: ALUMNI_OF[input.locale] },
    knowsAbout: KNOWS_ABOUT[input.locale],
    url: absoluteUrl(config, localizedPath(input.locale, "")),
    image: input.imageUrl,
    telephone: isProvided(telephone) ? telephone : undefined,
    contactPoint: telephones.length
      ? telephones.map((number) => ({ "@type": "ContactPoint", telephone: number, contactType: "appointments", areaServed: "EG" }))
      : undefined,
    email: isProvided(input.email) ? input.email : undefined,
    sameAs,
    // The first clinic is also the physician's own address, which Google
    // requires to read the entity as a local business.
    address: locations[0] ? clinicAddress(locations[0], input.locale) : undefined,
    areaServed: locations.map((location) => location.address[input.locale]),
    location: locations.map((location) => ({
      "@type": "MedicalClinic",
      name: location.name[input.locale],
      address: clinicAddress(location, input.locale),
      ...(location.mapUrl ? { hasMap: location.mapUrl } : {}),
    })),
  };

  const website: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: `${config.siteUrl}/`,
    // Google shows one site name per domain, so both languages declare the
    // same primary name, with the Arabic name as an alternate.
    name: input.brandName.en,
    alternateName: input.brandName.ar,
    inLanguage: localeTag[input.locale],
    publisher: { "@id": physicianId },
  };

  return [physician, website];
}

import type { Metadata } from "next";
import { locales, localeTag, type Locale } from "@/lib/i18n/config";
import type { Localized } from "@/lib/types";

// Temporary: the Vercel address, until the real domain is chosen. Then update
// this, public/.htaccess and the website_url in supabase/migrations — see
// CONTENT-NEEDED.md.
export const SITE_URL = "https://dr-ayman-eltanany.vercel.app";

export const PUBLIC_PATHS = ["", "about", "services", "videos", "articles", "contact"] as const;
export type PublicPath = (typeof PUBLIC_PATHS)[number];

export const OG_IMAGE_PATH = "/og-image-v2.jpg";

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export function localizedPath(locale: Locale, path: string): string {
  return `/${locale}${path ? `/${path}` : ""}`;
}

/**
 * Canonical + hreflang for one page. Every URL is absolute on the canonical
 * domain, and each locale's canonical points at itself — Arabic and English
 * are alternates of each other, never canonicals of one another.
 */
export function buildAlternates(locale: Locale, path: string) {
  const languages = Object.fromEntries(
    locales.map((loc) => [loc, absoluteUrl(localizedPath(loc, path))])
  );
  return {
    canonical: absoluteUrl(localizedPath(locale, path)),
    languages: { ...languages, "x-default": absoluteUrl(localizedPath("en", path)) },
  };
}

/** Fallback copy used only when Supabase has no page_seo row for a route. */
export const PAGE_SEO_FALLBACK: Record<PublicPath, { title: Localized; description: Localized }> = {
  "": {
    title: {
      en: "Dr. Ayman El-Tanany | Orthopedic Surgeon",
      ar: "د. أيمن الطناني | جراحة العظام",
    },
    description: {
      en: "Dr. Ayman El-Tanany is an orthopedic surgeon providing care for bone and joint conditions, from diagnosis through recovery.",
      ar: "د. أيمن الطناني، جراحة العظام. رعاية لحالات العظام والمفاصل من التشخيص وحتى التعافي.",
    },
  },
  about: {
    title: { en: "About Dr. Ayman El-Tanany | Orthopedic Surgeon", ar: "عن د. أيمن الطناني | جراحة العظام" },
    description: {
      en: "Learn about Dr. Ayman El-Tanany, orthopedic surgeon: professional background, certificates and approach to patient care.",
      ar: "تعرف على د. أيمن الطناني، جراحة العظام: الخلفية المهنية والشهادات وأسلوب رعاية المرضى.",
    },
  },
  services: {
    title: { en: "Services & Conditions | Dr. Ayman El-Tanany", ar: "الخدمات والحالات | د. أيمن الطناني" },
    description: {
      en: "From surgical services to the everyday conditions that bring patients in, explore orthopedic care with Dr. Ayman El-Tanany.",
      ar: "من الخدمات الجراحية إلى الحالات اليومية، تعرف على رعاية العظام مع د. أيمن الطناني.",
    },
  },
  videos: {
    title: { en: "Video Library | Dr. Ayman El-Tanany", ar: "مكتبة الفيديو | د. أيمن الطناني" },
    description: {
      en: "Short, practical explanations of common orthopedic conditions, treatments and recovery from Dr. Ayman El-Tanany.",
      ar: "شروحات قصيرة وعملية لأشهر حالات العظام وعلاجاتها من د. أيمن الطناني.",
    },
  },
  articles: {
    title: { en: "Articles | Dr. Ayman El-Tanany", ar: "مقالات | د. أيمن الطناني" },
    description: {
      en: "Easy-to-understand articles on orthopedic health from Dr. Ayman El-Tanany's clinic.",
      ar: "مقالات سهلة الفهم حول صحة العظام والمفاصل من عيادة د. أيمن الطناني.",
    },
  },
  contact: {
    title: { en: "Contact Us | Dr. Ayman El-Tanany", ar: "تواصل معنا | د. أيمن الطناني" },
    description: {
      en: "Call, message on WhatsApp, or send a quick note — Dr. Ayman El-Tanany's clinic is ready to help you take the next step.",
      ar: "اتصل بنا، أو راسلنا عبر واتساب، أو أرسل رسالة سريعة، فعيادة د. أيمن الطناني جاهزة لمساعدتك.",
    },
  },
};

/** Breadcrumb labels for every non-home route. */
export const PAGE_BREADCRUMB_LABEL: Record<Exclude<PublicPath, "">, Localized> = {
  about: { en: "About", ar: "عن الدكتور" },
  services: { en: "Services", ar: "الخدمات" },
  videos: { en: "Videos", ar: "الفيديوهات" },
  articles: { en: "Articles", ar: "المقالات" },
  contact: { en: "Contact Us", ar: "تواصل معنا" },
};

export const HOME_BREADCRUMB_LABEL: Localized = { en: "Home", ar: "الرئيسية" };

export interface PageSeoValues {
  title: Localized;
  description: Localized;
  isIndexed: boolean;
  isFollowed: boolean;
  ogImageUrl: string | null;
}

/**
 * Single place that turns a route's SEO values into Next metadata — used by
 * every public page so titles, canonicals, hreflang, robots and social cards
 * stay consistent. `title.absolute` is deliberate: the layout's title template
 * would otherwise append the brand a second time.
 */
export function buildPageMetadata(locale: Locale, path: PublicPath, seo: PageSeoValues): Metadata {
  const canonical = absoluteUrl(localizedPath(locale, path));
  const title = seo.title[locale];
  const description = seo.description[locale];
  const image = seo.ogImageUrl ?? absoluteUrl(OG_IMAGE_PATH);

  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, path),
    robots: { index: seo.isIndexed, follow: seo.isFollowed },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "Dr. Ayman El-Tanany",
      title,
      description,
      locale: localeTag[locale],
      alternateLocale: locales.filter((loc) => loc !== locale).map((loc) => localeTag[loc]),
      // The type is only known for the bundled default; a CMS upload may be any format.
      images: [{ url: image, width: 1200, height: 630, type: seo.ogImageUrl ? undefined : "image/jpeg", alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export type JsonLdObject = Record<string, unknown>;

export function breadcrumbJsonLd(locale: Locale, path: PublicPath): JsonLdObject {
  const items = [{ name: HOME_BREADCRUMB_LABEL[locale], url: absoluteUrl(localizedPath(locale, "")) }];
  if (path !== "") {
    items.push({
      name: PAGE_BREADCRUMB_LABEL[path][locale],
      url: absoluteUrl(localizedPath(locale, path)),
    });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function webPageJsonLd(locale: Locale, path: PublicPath, title: string, description: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(localizedPath(locale, path))}#webpage`,
    url: absoluteUrl(localizedPath(locale, path)),
    name: title,
    description,
    inLanguage: localeTag[locale],
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

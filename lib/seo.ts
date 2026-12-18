import type { Metadata } from "next";
import { locales, localeTag, type Locale } from "@/lib/i18n/config";
import type { Localized } from "@/lib/types";
import { siteContent } from "@/data/site";

/**
 * Pure SEO helpers. Every URL and every piece of metadata is built from a
 * `SeoConfig` — the CMS's Global SEO settings (site_settings), loaded once
 * per build by getSeoConfig() in lib/cms/publicSeo.ts — so changing the
 * website URL, default description or share image in the CMS changes every
 * canonical, hreflang, sitemap entry and social card.
 */

/** Used only when the CMS has no website URL (or none is connected). */
export const DEFAULT_SITE_URL = "https://dr-ayman-eltanany.vercel.app";
export const DEFAULT_SITE_NAME = "Dr. Ayman El-Tanany";
export const OG_IMAGE_PATH = "/og-image-v3.jpg";

export const PUBLIC_PATHS = ["", "about", "services", "videos", "articles", "contact"] as const;
export type PublicPath = (typeof PUBLIC_PATHS)[number];

export interface SeoConfig {
  /** Absolute origin, no trailing slash. */
  siteUrl: string;
  siteName: string;
  defaultDescription: Localized;
  /** Absolute URL of the default social share image. */
  defaultOgImageUrl: string;
  /** Whether the CMS's default image is the bundled 1200x630 JPEG (its size and type are then known). */
  defaultOgImageIsBundled: boolean;
  defaultLanguage: Locale;
  /** Global switch: when false, every page is noindex (e.g. before launch). */
  siteIndexable: boolean;
  siteFollowable: boolean;
  faviconUrl: string | null;
}

export const FALLBACK_SEO_CONFIG: SeoConfig = {
  siteUrl: DEFAULT_SITE_URL,
  siteName: DEFAULT_SITE_NAME,
  defaultDescription: siteContent.seo.defaultDescription,
  defaultOgImageUrl: `${DEFAULT_SITE_URL}${OG_IMAGE_PATH}`,
  defaultOgImageIsBundled: true,
  defaultLanguage: "en",
  siteIndexable: true,
  siteFollowable: true,
  faviconUrl: null,
};

export function absoluteUrl(config: SeoConfig, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${config.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** `path` is relative to the locale root: "" (home), "about", "articles/my-slug". */
export function localizedPath(locale: Locale, path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return `/${locale}${clean ? `/${clean}` : ""}`;
}

/**
 * Canonical + hreflang for one page. Each locale's canonical points at
 * itself — Arabic and English are alternates of each other, never
 * canonicals of one another. A CMS canonical override wins: a site path
 * ("/about") is localized, a full URL is used as-is.
 */
export function buildAlternates(config: SeoConfig, locale: Locale, path: string, canonicalOverride?: string | null) {
  const languages = Object.fromEntries(locales.map((loc) => [loc, absoluteUrl(config, localizedPath(loc, path))]));
  const override = canonicalOverride?.trim();
  const canonical = override
    ? /^https?:\/\//i.test(override)
      ? override
      : absoluteUrl(config, localizedPath(locale, override))
    : absoluteUrl(config, localizedPath(locale, path));
  return {
    canonical,
    languages: { ...languages, "x-default": absoluteUrl(config, localizedPath(config.defaultLanguage, path)) },
  };
}

/** Fallback copy used only when Supabase has no page_seo row for a route. */
export const PAGE_SEO_FALLBACK: Record<PublicPath, { title: Localized; description: Localized }> = {
  "": {
    title: {
      en: "Dr. Ayman El-Tanany | Consultant Orthopedic Surgeon",
      ar: "د. أيمن الطناني | استشاري جراحة العظام في مدينتي",
    },
    description: siteContent.seo.defaultDescription,
  },
  about: {
    title: { en: "About Dr. Ayman El-Tanany | Consultant Orthopedic Surgeon", ar: "عن د. أيمن الطناني | استشاري جراحة العظام" },
    description: {
      en: "Consultant orthopedic surgeon, Kasr Al Ainy graduate: 25 years, 15,000+ successful operations, and work at Nasser Institute, Red Crescent, Agouza and Al Haram hospitals.",
      ar: "استشاري جراحة العظام خريج قصر العيني، بخبرة ٢٥ عامًا وأكثر من ١٥ ألف عملية ناجحة، وعمل في مستشفيات معهد ناصر والهلال الأحمر والعجوزة والهرم.",
    },
  },
  services: {
    title: { en: "Orthopedic Specialties & Conditions | Dr. Ayman El-Tanany", ar: "تخصصات جراحة العظام والحالات | د. أيمن الطناني" },
    description: {
      en: "Spinal fixation, long bone fracture fixation, joint and spine surgery, sports injuries, knee pain, back pain and slipped disc — care with Dr. Ayman El-Tanany.",
      ar: "تثبيت العمود الفقري وكسور العظام الطويلة، وجراحة المفاصل والعمود الفقري، وإصابات الملاعب، وعلاج خشونة الركبة وآلام الظهر والانزلاق الغضروفي مع د. أيمن الطناني.",
    },
  },
  videos: {
    title: { en: "Orthopedic Health Videos | Dr. Ayman El-Tanany", ar: "فيديوهات عن صحة العظام | د. أيمن الطناني" },
    description: {
      en: "Short, clear videos on knee pain, back and disc problems, sports injuries, joint health and recovery from Dr. Ayman El-Tanany's clinic.",
      ar: "فيديوهات قصيرة وواضحة عن ألم الركبة ومشكلات الظهر والغضروف وإصابات الملاعب وصحة المفاصل والتعافي من عيادة د. أيمن الطناني.",
    },
  },
  articles: {
    title: { en: "Orthopedic Articles & Patient Guides | Dr. Ayman El-Tanany", ar: "مقالات العظام ودليل المريض | د. أيمن الطناني" },
    description: {
      en: "Practical guides on knee pain, back pain, slipped disc, sports injuries and joint health — and when it is time to see an orthopedic specialist.",
      ar: "مقالات عملية وواضحة عن ألم الركبة وآلام الظهر والانزلاق الغضروفي وإصابات الملاعب وصحة المفاصل، وإمتى تكشف عند متخصص.",
    },
  },
  contact: {
    title: { en: "Book an Appointment | Dr. Ayman El-Tanany", ar: "احجز موعد | د. أيمن الطناني، دكتور عظام في مدينتي" },
    description: {
      en: "Book with consultant orthopedic surgeon Dr. Ayman El-Tanany at All Seasons Park or Medical Center 1, Madinaty. Call 0100 300 6307 or 0122 340 6728.",
      ar: "احجز مع استشاري جراحة العظام د. أيمن الطناني في أول سيزونز بارك أو المركز الطبي 1 بمدينتي. اتصل على 01003006307 أو 01223406728.",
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

/**
 * Everything the CMS lets an admin set for one page or item. Empty optional
 * values fall back: OG/Twitter text to the SEO title/description, images to
 * the page's OG image and then the global default.
 */
export interface SeoValues {
  title: Localized;
  description: Localized;
  ogTitle?: Partial<Localized>;
  ogDescription?: Partial<Localized>;
  ogImageUrl: string | null;
  twitterTitle?: Partial<Localized>;
  twitterDescription?: Partial<Localized>;
  twitterImageUrl?: string | null;
  canonicalUrl?: string | null;
  isIndexed: boolean;
  isFollowed: boolean;
}

/** @deprecated kept as an alias for older imports */
export type PageSeoValues = SeoValues;

interface MetadataOptions {
  /** "website" for pages, "article" for articles. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Single place that turns SEO values into Next metadata — used by every
 * public page and item page so titles, canonicals, hreflang, robots and
 * social cards stay consistent. `title.absolute` is deliberate: the layout's
 * title template would otherwise append the brand a second time.
 */
export function buildMetadata(config: SeoConfig, locale: Locale, path: string, seo: SeoValues, options: MetadataOptions = {}): Metadata {
  const alternates = buildAlternates(config, locale, path, seo.canonicalUrl);
  const title = seo.title[locale];
  const description = seo.description[locale];
  const ogTitle = seo.ogTitle?.[locale] || title;
  const ogDescription = seo.ogDescription?.[locale] || description;
  const twitterTitle = seo.twitterTitle?.[locale] || ogTitle;
  const twitterDescription = seo.twitterDescription?.[locale] || ogDescription;
  const ogImage = seo.ogImageUrl ? absoluteUrl(config, seo.ogImageUrl) : config.defaultOgImageUrl;
  const twitterImage = seo.twitterImageUrl ? absoluteUrl(config, seo.twitterImageUrl) : ogImage;
  const knownSize = !seo.ogImageUrl && config.defaultOgImageIsBundled;

  return {
    title: { absolute: title },
    description,
    alternates,
    robots: { index: config.siteIndexable && seo.isIndexed, follow: config.siteFollowable && seo.isFollowed },
    openGraph: {
      type: options.type ?? "website",
      url: alternates.canonical,
      siteName: config.siteName,
      title: ogTitle,
      description: ogDescription,
      locale: localeTag[locale],
      alternateLocale: locales.filter((loc) => loc !== locale).map((loc) => localeTag[loc]),
      images: [knownSize ? { url: ogImage, width: 1200, height: 630, type: "image/jpeg", alt: ogTitle } : { url: ogImage, alt: ogTitle }],
      ...(options.type === "article" ? { publishedTime: options.publishedTime, modifiedTime: options.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle,
      description: twitterDescription,
      images: [twitterImage],
    },
  };
}

export function buildPageMetadata(config: SeoConfig, locale: Locale, path: PublicPath, seo: SeoValues): Metadata {
  return buildMetadata(config, locale, path, seo);
}

export type JsonLdObject = Record<string, unknown>;

export interface Crumb {
  name: string;
  path: string;
}

/** Home is added automatically; pass the rest of the trail. */
export function breadcrumbJsonLd(config: SeoConfig, locale: Locale, trail: PublicPath | Crumb[]): JsonLdObject {
  const crumbs: Crumb[] =
    typeof trail === "string" ? (trail === "" ? [] : [{ name: PAGE_BREADCRUMB_LABEL[trail][locale], path: trail }]) : trail;
  const items = [{ name: HOME_BREADCRUMB_LABEL[locale], path: "" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(config, localizedPath(locale, item.path)),
    })),
  };
}

export function webPageJsonLd(config: SeoConfig, locale: Locale, path: string, title: string, description: string): JsonLdObject {
  const url = absoluteUrl(config, localizedPath(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: localeTag[locale],
    isPartOf: { "@id": `${config.siteUrl}/#website` },
  };
}

export function articleJsonLd(
  config: SeoConfig,
  locale: Locale,
  path: string,
  input: { headline: string; description: string; imageUrl: string; datePublished: string; dateModified?: string; author: string; section?: string }
): JsonLdObject {
  const url = absoluteUrl(config, localizedPath(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: input.headline,
    description: input.description,
    image: [input.imageUrl],
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: localeTag[locale],
    articleSection: input.section || undefined,
    author: { "@type": "Person", name: input.author, url: absoluteUrl(config, localizedPath(locale, "about")) },
    publisher: { "@id": `${config.siteUrl}/#physician` },
    isPartOf: { "@id": `${config.siteUrl}/#website` },
  };
}

export function videoObjectJsonLd(
  config: SeoConfig,
  locale: Locale,
  path: string,
  input: {
    name: string;
    description: string;
    thumbnailUrl: string;
    uploadDate: string;
    /** ISO 8601 ("PT3M45S") — omit rather than pass a fabricated value. */
    duration?: string;
    /** The video file itself, when one has been uploaded. */
    contentUrl?: string;
    /** A YouTube/Vimeo embed URL, when the video plays from there instead. */
    embedUrl?: string;
  }
): JsonLdObject {
  const url = absoluteUrl(config, localizedPath(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    url,
    name: input.name,
    description: input.description,
    thumbnailUrl: [input.thumbnailUrl],
    uploadDate: input.uploadDate,
    inLanguage: localeTag[locale],
    ...(input.duration ? { duration: input.duration } : {}),
    ...(input.contentUrl ? { contentUrl: input.contentUrl } : {}),
    ...(input.embedUrl ? { embedUrl: input.embedUrl } : {}),
    isPartOf: { "@id": `${config.siteUrl}/#website` },
  };
}

export function medicalItemJsonLd(
  config: SeoConfig,
  locale: Locale,
  path: string,
  input: { kind: "service" | "condition"; name: string; description: string; imageUrl: string }
): JsonLdObject {
  const url = absoluteUrl(config, localizedPath(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: localeTag[locale],
    image: input.imageUrl,
    about:
      input.kind === "service"
        ? { "@type": "MedicalProcedure", name: input.name, description: input.description }
        : { "@type": "MedicalCondition", name: input.name, description: input.description },
    isPartOf: { "@id": `${config.siteUrl}/#website` },
  };
}

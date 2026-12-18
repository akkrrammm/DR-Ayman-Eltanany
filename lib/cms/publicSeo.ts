import "server-only";
import { cache } from "react";
import { publicRead } from "./publicClient";
import { resolveMediaUrl, type MediaRow } from "./media";
import { FALLBACK_SEO_CONFIG, OG_IMAGE_PATH, PAGE_SEO_FALLBACK, type PublicPath, type SeoConfig, type SeoValues } from "@/lib/seo";
import type { Localized } from "@/lib/types";

/**
 * SEO from the CMS: Global SEO (site_settings), Page SEO (page_seo) and the
 * Service / Condition / Article SEO tables. Every value falls back sensibly,
 * so a page always has a real title, description and share image.
 */

async function mediaUrls(ids: (string | null | undefined)[]): Promise<Map<string, string>> {
  const unique = [...new Set(ids.filter((id): id is string => Boolean(id)))];
  if (!unique.length) return new Map();
  const rows = (await publicRead("SEO media", (s) => s.from("media").select("*").in("id", unique))) ?? [];
  return new Map(rows.map((m: MediaRow) => [m.id, resolveMediaUrl(m) ?? ""] as const).filter(([, url]) => url));
}

function normalizeSiteUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

/** Global SEO, read once per build. */
export const getSeoConfig = cache(async (): Promise<SeoConfig> => {
  const site = await publicRead("getSeoConfig", (s) => s.from("site_settings").select("*").eq("id", true).maybeSingle());
  if (!site) return FALLBACK_SEO_CONFIG;
  const siteUrl = normalizeSiteUrl(site.website_url) ?? FALLBACK_SEO_CONFIG.siteUrl;
  const urls = await mediaUrls([site.default_og_image_id, site.favicon_media_id]);
  const ogImage = site.default_og_image_id ? urls.get(site.default_og_image_id) : undefined;
  const robots = (site.default_robots ?? "").toLowerCase().replace(/\s/g, "").split(",");
  const absolute = (url: string) => (/^https?:\/\//i.test(url) ? url : `${siteUrl}${url}`);
  return {
    siteUrl,
    siteName: site.website_title || site.org_name_en || FALLBACK_SEO_CONFIG.siteName,
    defaultDescription: {
      en: site.default_meta_description_en || FALLBACK_SEO_CONFIG.defaultDescription.en,
      ar: site.default_meta_description_ar || FALLBACK_SEO_CONFIG.defaultDescription.ar,
    },
    defaultOgImageUrl: ogImage ? absolute(ogImage) : `${siteUrl}${OG_IMAGE_PATH}`,
    defaultOgImageIsBundled: !ogImage,
    defaultLanguage: site.default_language === "ar" ? "ar" : "en",
    siteIndexable: !robots.includes("noindex"),
    siteFollowable: !robots.includes("nofollow"),
    faviconUrl: site.favicon_media_id ? (urls.get(site.favicon_media_id) ?? null) : null,
  };
});

const pair = (en: string | null | undefined, ar: string | null | undefined): Partial<Localized> => ({
  ...(en ? { en } : {}),
  ...(ar ? { ar } : {}),
});

/** Page SEO for one of the six pages (SEO → Page SEO). */
export const getPageSeo = cache(async (path: PublicPath): Promise<SeoValues> => {
  const config = await getSeoConfig();
  const bundled = PAGE_SEO_FALLBACK[path];
  const fallback: SeoValues = {
    title: bundled.title,
    description: path === "" ? config.defaultDescription : bundled.description,
    ogImageUrl: null,
    isIndexed: true,
    isFollowed: true,
  };

  const row = await publicRead(`getPageSeo(${path || "home"})`, async (s) => {
    const page = await s.from("pages").select("id").eq("slug", path).maybeSingle();
    if (page.error || !page.data) return { data: null, error: page.error };
    return s.from("page_seo").select("*").eq("page_id", page.data.id).maybeSingle();
  });
  if (!row) return fallback;

  const urls = await mediaUrls([row.og_image_id, row.twitter_image_id]);
  return {
    title: { en: row.seo_title_en || bundled.title.en, ar: row.seo_title_ar || bundled.title.ar },
    description: {
      en: row.meta_description_en || config.defaultDescription.en,
      ar: row.meta_description_ar || config.defaultDescription.ar,
    },
    ogTitle: pair(row.og_title_en, row.og_title_ar),
    ogDescription: pair(row.og_description_en, row.og_description_ar),
    ogImageUrl: row.og_image_id ? (urls.get(row.og_image_id) ?? null) : null,
    twitterTitle: pair(row.twitter_title_en, row.twitter_title_ar),
    twitterDescription: pair(row.twitter_description_en, row.twitter_description_ar),
    twitterImageUrl: row.twitter_image_id ? (urls.get(row.twitter_image_id) ?? null) : null,
    canonicalUrl: row.canonical_url,
    isIndexed: row.is_indexed,
    isFollowed: row.is_followed,
  };
});

export interface ItemSeoDefaults {
  title: Localized;
  /**
   * A complete search title with the brand already in it (the bundled /data
   * `seo.title`), used as given. Without one, the brand is added to `title`.
   */
  fullTitle?: Localized;
  description: Localized;
  imageUrl: string;
}

/** "{title} | {siteName}" — the same pattern every item type's SEO title uses. */
export const itemTitle = (title: Localized, siteName: string): Localized => ({ en: `${title.en} | ${siteName}`, ar: `${title.ar} | ${siteName}` });

async function itemSeo(
  label: string,
  load: () => Promise<{
    seo_title_en: string | null;
    seo_title_ar: string | null;
    meta_description_en: string | null;
    meta_description_ar: string | null;
    canonical_url: string | null;
    og_image_id: string | null;
    og_title_en?: string | null;
    og_title_ar?: string | null;
    og_description_en?: string | null;
    og_description_ar?: string | null;
    is_indexed: boolean;
    is_followed: boolean;
  } | null>,
  defaults: ItemSeoDefaults
): Promise<SeoValues> {
  const config = await getSeoConfig();
  const base: SeoValues = {
    title: defaults.fullTitle ?? itemTitle(defaults.title, config.siteName),
    description: defaults.description,
    ogImageUrl: defaults.imageUrl,
    isIndexed: true,
    isFollowed: true,
  };
  let row: Awaited<ReturnType<typeof load>> = null;
  try {
    row = await load();
  } catch (error) {
    console.error(`[cms] ${label} failed:`, error);
  }
  if (!row) return base;
  const urls = await mediaUrls([row.og_image_id]);
  return {
    title: { en: row.seo_title_en || base.title.en, ar: row.seo_title_ar || base.title.ar },
    description: { en: row.meta_description_en || base.description.en, ar: row.meta_description_ar || base.description.ar },
    ogTitle: pair(row.og_title_en, row.og_title_ar),
    ogDescription: pair(row.og_description_en, row.og_description_ar),
    ogImageUrl: (row.og_image_id ? urls.get(row.og_image_id) : undefined) ?? base.ogImageUrl,
    canonicalUrl: row.canonical_url,
    isIndexed: row.is_indexed,
    isFollowed: row.is_followed,
  };
}

/** SEO → Service SEO. `id` is the service's database id (bundled items have no SEO row). */
export function getServiceSeo(id: string, defaults: ItemSeoDefaults): Promise<SeoValues> {
  return itemSeo(`getServiceSeo(${id})`, async () => publicRead("getServiceSeo", (s) => s.from("service_seo").select("*").eq("service_id", id).maybeSingle()), defaults);
}

/** SEO → Condition SEO. */
export function getConditionSeo(id: string, defaults: ItemSeoDefaults): Promise<SeoValues> {
  return itemSeo(`getConditionSeo(${id})`, async () => publicRead("getConditionSeo", (s) => s.from("condition_seo").select("*").eq("condition_id", id).maybeSingle()), defaults);
}

/** SEO → Article SEO. */
export function getArticleSeo(id: string, defaults: ItemSeoDefaults): Promise<SeoValues> {
  return itemSeo(`getArticleSeo(${id})`, async () => publicRead("getArticleSeo", (s) => s.from("article_seo").select("*").eq("article_id", id).maybeSingle()), defaults);
}

/** Every indexable item's SEO flags at once, for the sitemap. */
export const getItemIndexing = cache(async () => {
  const [services, conditions, articles] = await Promise.all([
    publicRead("sitemap service_seo", (s) => s.from("service_seo").select("service_id, is_indexed, canonical_url")),
    publicRead("sitemap condition_seo", (s) => s.from("condition_seo").select("condition_id, is_indexed, canonical_url")),
    publicRead("sitemap article_seo", (s) => s.from("article_seo").select("article_id, is_indexed, canonical_url")),
  ]);
  const toMap = <T extends { is_indexed: boolean; canonical_url: string | null }>(rows: T[] | null, key: (r: T) => string) =>
    new Map((rows ?? []).map((r) => [key(r), { indexed: r.is_indexed, canonical: r.canonical_url }] as const));
  return {
    services: toMap(services, (r) => r.service_id),
    conditions: toMap(conditions, (r) => r.condition_id),
    articles: toMap(articles, (r) => r.article_id),
  };
});

/** Page-level indexing flags for the sitemap. */
export const getPageIndexing = cache(async (): Promise<Map<string, boolean>> => {
  const rows = await publicRead("sitemap page_seo", async (s) => {
    const [pages, seo] = await Promise.all([s.from("pages").select("id, slug"), s.from("page_seo").select("page_id, is_indexed")]);
    if (pages.error || seo.error || !pages.data || !seo.data) return { data: null, error: pages.error ?? seo.error };
    return { data: pages.data.map((p) => ({ slug: p.slug, indexed: seo.data.find((x) => x.page_id === p.id)?.is_indexed ?? true })), error: null };
  });
  return new Map((rows ?? []).map((r) => [r.slug, r.indexed] as const));
});

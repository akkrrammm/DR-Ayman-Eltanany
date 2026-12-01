import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { PUBLIC_PATHS, absoluteUrl, buildAlternates, localizedPath, type SeoConfig } from "@/lib/seo";
import { getArticles, getConditions, getServices } from "@/lib/cms/publicContent";
import { getItemIndexing, getPageIndexing, getSeoConfig } from "@/lib/cms/publicSeo";

export const dynamic = "force-static";

/**
 * Built from the CMS on every rebuild: the six pages plus every visible
 * service, every visible condition and every published article, each in both
 * languages. Anything set to noindex in the CMS, hidden, unpublished, or
 * canonicalised to another URL is left out — and when Global SEO says
 * "noindex" for the whole site, the sitemap is empty.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [config, pageIndexing, itemIndexing, services, conditions, articles] = await Promise.all([
    getSeoConfig(),
    getPageIndexing(),
    getItemIndexing(),
    getServices(),
    getConditions(),
    getArticles(),
  ]);
  if (!config.siteIndexable) return [];

  const entries = (path: string, priority: number, lastModified?: string) =>
    locales.map((locale) => ({
      url: absoluteUrl(config, localizedPath(locale, path)),
      alternates: { languages: buildAlternates(config, locale, path).languages },
      lastModified,
      changeFrequency: "weekly" as const,
      priority,
    }));

  const listed = (flags: { indexed: boolean; canonical: string | null } | undefined, path: string) =>
    !flags || (flags.indexed && !pointsElsewhere(config, flags.canonical, path));

  return [
    ...PUBLIC_PATHS.filter((path) => pageIndexing.get(path) ?? true).flatMap((path) => entries(path, path === "" ? 1 : 0.7)),
    ...services.filter((s) => listed(itemIndexing.services.get(s.id), `services/${s.slug}`)).flatMap((s) => entries(`services/${s.slug}`, 0.6)),
    ...conditions.filter((c) => listed(itemIndexing.conditions.get(c.id), `conditions/${c.slug}`)).flatMap((c) => entries(`conditions/${c.slug}`, 0.6)),
    ...articles.filter((a) => listed(itemIndexing.articles.get(a.id), `articles/${a.slug}`)).flatMap((a) => entries(`articles/${a.slug}`, 0.5, a.date)),
  ];
}

/** True when a CMS canonical override names a different page than this one. */
function pointsElsewhere(config: SeoConfig, canonical: string | null, path: string): boolean {
  const value = canonical?.trim();
  if (!value) return false;
  if (/^https?:\/\//i.test(value)) return !locales.some((locale) => value === absoluteUrl(config, localizedPath(locale, path)));
  return value.replace(/^\/+|\/+$/g, "") !== path;
}

import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { getSeoConfig } from "@/lib/cms/publicSeo";

export const dynamic = "force-static";

/**
 * The CMS is never crawled. Pages stay crawlable even when Global SEO turns
 * indexing off, because search engines can only obey a page's "noindex" tag
 * if they're allowed to read it.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const config = await getSeoConfig();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: absoluteUrl(config, "/sitemap.xml"),
  };
}

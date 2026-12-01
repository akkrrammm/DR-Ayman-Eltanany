import { createClient } from "@/lib/supabase/client";
import { loadMediaMap, attachMedia, must } from "@/lib/cms/adminQueries";
import { DEFAULT_SITE_URL } from "@/lib/seo";

/** The site's address as set in Global SEO, for previews. */
export async function getSiteUrl(): Promise<string> {
  const supabase = createClient();
  const { data } = await supabase.from("site_settings").select("website_url").eq("id", true).maybeSingle();
  try {
    return new URL(data?.website_url ?? DEFAULT_SITE_URL).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export async function getAllPagesWithSeo() {
  const supabase = createClient();
  const [pages, seo, mediaMap, siteUrl] = await Promise.all([
    supabase.from("pages").select("*").order("display_order").then((r) => must(r, "pages")),
    supabase.from("page_seo").select("*").then((r) => must(r, "page SEO")),
    loadMediaMap(supabase),
    getSiteUrl(),
  ]);
  return {
    siteUrl,
    entries: pages.map((page) => {
      const row = seo.find((s) => s.page_id === page.id) ?? null;
      return { page, seo: row ? attachMedia(row, mediaMap, "og_image_id", "twitter_image_id") : null };
    }),
  };
}

export type SeoKind = "service" | "condition" | "article";

/** Every service / condition / article with its SEO row (null until first saved). */
export async function getItemsWithSeo(kind: SeoKind) {
  const supabase = createClient();
  const [items, seo, mediaMap, siteUrl] = await Promise.all([
    (kind === "service"
      ? supabase.from("services").select("id, slug, title_en, title_ar, short_description_en, short_description_ar, is_active, display_order").order("display_order")
      : kind === "condition"
        ? supabase.from("conditions").select("id, slug, title_en, title_ar, short_description_en, short_description_ar, is_active, display_order").order("display_order")
        : supabase.from("articles").select("id, slug, title_en, title_ar, excerpt_en, excerpt_ar, status, published_at, display_order").order("published_at", { ascending: false })
    ).then((r) => must(r as { data: Record<string, unknown>[] | null; error: { message: string } | null }, `${kind}s`)),
    (kind === "service" ? supabase.from("service_seo").select("*") : kind === "condition" ? supabase.from("condition_seo").select("*") : supabase.from("article_seo").select("*")).then((r) =>
      must(r as { data: Record<string, unknown>[] | null; error: { message: string } | null }, "SEO")
    ),
    loadMediaMap(supabase),
    getSiteUrl(),
  ]);
  const ownerKey = `${kind}_id`;
  return {
    siteUrl,
    items: items.map((item) => {
      const row = seo.find((s) => s[ownerKey] === item.id) ?? null;
      return { item, seo: row ? attachMedia(row, mediaMap, "og_image_id") : null };
    }),
  };
}

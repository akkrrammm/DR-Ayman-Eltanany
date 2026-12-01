import { createClient } from "@/lib/supabase/client";
import { must } from "@/lib/cms/adminQueries";
import { SECTION_LABELS, SECTION_MEDIA_PATHS } from "@/lib/cms/sectionSchemas";
import { getPath } from "@/lib/cms/jsonPath";

export interface MediaUse {
  where: string;
  href: string;
}

/**
 * Where each media file is used, so the Media Library can say "used in
 * Services → Knee Surgery" and warn before a file that's still in use is
 * deleted. Reads every table that holds a media reference.
 */
export async function getMediaUsage(): Promise<Map<string, MediaUse[]>> {
  const s = createClient();
  const usage = new Map<string, MediaUse[]>();
  const add = (id: unknown, where: string, href: string) => {
    if (typeof id !== "string" || !id) return;
    usage.set(id, [...(usage.get(id) ?? []), { where, href }]);
  };

  const [services, conditions, certificates, career, videos, articles, gallery, research, reviews, locations, site, cta, pageSeo, serviceSeo, conditionSeo, articleSeo, sections, pages] =
    await Promise.all([
      s.from("services").select("image_id, title_en").then((r) => must(r, "services")),
      s.from("conditions").select("image_id, title_en").then((r) => must(r, "conditions")),
      s.from("certificates").select("image_id, title_en").then((r) => must(r, "certificates")),
      s.from("career_items").select("image_id, position_en").then((r) => must(r, "career")),
      s.from("videos").select("cover_media_id, video_media_id, title_en").then((r) => must(r, "videos")),
      s.from("articles").select("image_id, title_en").then((r) => must(r, "articles")),
      s.from("doctor_gallery").select("image_id").then((r) => must(r, "gallery")),
      s.from("research_papers").select("image_id, pdf_media_id, title_en").then((r) => must(r, "research")),
      s.from("reviews").select("icon_media_id, name_en").then((r) => must(r, "reviews")),
      s.from("contact_locations").select("image_id, name_en").then((r) => must(r, "locations")),
      s.from("site_settings").select("logo_media_id, favicon_media_id, default_og_image_id").then((r) => must(r, "site settings")),
      s.from("cta_settings").select("background_image_id").then((r) => must(r, "CTA")),
      s.from("page_seo").select("og_image_id, twitter_image_id, page_id").then((r) => must(r, "page SEO")),
      s.from("service_seo").select("og_image_id").then((r) => must(r, "service SEO")),
      s.from("condition_seo").select("og_image_id").then((r) => must(r, "condition SEO")),
      s.from("article_seo").select("og_image_id").then((r) => must(r, "article SEO")),
      s.from("page_sections").select("page_id, section_type, content").then((r) => must(r, "page sections")),
      s.from("pages").select("id, slug, name_en").then((r) => must(r, "pages")),
    ]);

  for (const r of services) add(r.image_id, `Services → ${r.title_en}`, "/admin/content/services");
  for (const r of conditions) add(r.image_id, `Conditions → ${r.title_en}`, "/admin/content/conditions");
  for (const r of certificates) add(r.image_id, `Certificates → ${r.title_en}`, "/admin/content/certificates");
  for (const r of career) add(r.image_id, `Career Journey → ${r.position_en}`, "/admin/content/career");
  for (const r of videos) {
    add(r.cover_media_id, `Videos → ${r.title_en} (cover)`, "/admin/content/videos");
    add(r.video_media_id, `Videos → ${r.title_en} (video file)`, "/admin/content/videos");
  }
  for (const r of articles) add(r.image_id, `Articles → ${r.title_en}`, "/admin/content/articles");
  for (const r of gallery) add(r.image_id, "Doctor Photo Gallery", "/admin/content/doctor-gallery");
  for (const r of research) {
    add(r.image_id, `Research → ${r.title_en} (image)`, "/admin/content/research");
    add(r.pdf_media_id, `Research → ${r.title_en} (PDF)`, "/admin/content/research");
  }
  for (const r of reviews) add(r.icon_media_id, `Reviews → ${r.name_en}`, "/admin/content/reviews");
  for (const r of locations) add(r.image_id, `Clinic Locations → ${r.name_en}`, "/admin/content/locations");
  for (const r of site) {
    add(r.logo_media_id, "Website Settings → Logo", "/admin/settings/website");
    add(r.favicon_media_id, "Global SEO → Favicon", "/admin/seo/global");
    add(r.default_og_image_id, "Global SEO → Default share image", "/admin/seo/global");
  }
  for (const r of cta) add(r.background_image_id, "Final CTA → Background", "/admin/settings/cta");
  const pageName = new Map(pages.map((p) => [p.id, p] as const));
  for (const r of pageSeo) {
    add(r.og_image_id, `Page SEO → ${pageName.get(r.page_id)?.name_en ?? "page"}`, "/admin/seo/pages");
    add(r.twitter_image_id, `Page SEO → ${pageName.get(r.page_id)?.name_en ?? "page"} (X)`, "/admin/seo/pages");
  }
  for (const r of serviceSeo) add(r.og_image_id, "Service SEO", "/admin/seo/services");
  for (const r of conditionSeo) add(r.og_image_id, "Condition SEO", "/admin/seo/conditions");
  for (const r of articleSeo) add(r.og_image_id, "Article SEO", "/admin/seo/articles");
  for (const section of sections) {
    const page = pageName.get(section.page_id);
    const href = `/admin/pages/${page?.slug || "home"}`;
    for (const path of SECTION_MEDIA_PATHS) {
      add(getPath(section.content as Record<string, unknown>, path), `Pages → ${page?.name_en ?? ""} → ${SECTION_LABELS[section.section_type] ?? section.section_type}`, href);
    }
  }
  return usage;
}

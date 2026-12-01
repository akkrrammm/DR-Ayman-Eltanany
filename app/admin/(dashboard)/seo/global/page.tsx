"use client";

import { getSiteSettings } from "@/lib/cms/adminSettingsQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  { key: "website_title", label: "Website Title", type: "text", required: true, help: "The site's name in share previews and after page titles, e.g. Dr. Ayman El-Tanany." },
  { key: "website_url", label: "Website Address", type: "url", required: true, help: "The live address, e.g. https://www.example.com — every canonical link, the sitemap and share links are built from it. Change it when the real domain goes live." },
  { key: "default_og_image_id", label: "Default Social Share Image", type: "media", mediaCategory: "seo", help: "Used when a page or item has no share image of its own. 1200 × 630 px." },
  { key: "favicon_media_id", label: "Favicon", type: "media", mediaCategory: "seo", help: "The browser-tab icon. A square PNG, at least 192 × 192 px. Empty = the bundled icon." },
  {
    key: "default_robots",
    label: "Search Engines",
    type: "select",
    options: [
      { value: "index,follow", label: "Allow indexing (normal)" },
      { value: "noindex,follow", label: "Hide the whole site from search results (e.g. before launch)" },
      { value: "index,nofollow", label: "Index, but don't follow links" },
      { value: "noindex,nofollow", label: "Hide everything and don't follow links" },
    ],
    help: "Applies to every page on top of each page's own setting. When hidden, the sitemap is empty too.",
  },
  {
    key: "default_language",
    label: "Default Language",
    type: "select",
    options: [
      { value: "en", label: "English" },
      { value: "ar", label: "العربية (Arabic)" },
    ],
    help: "The version search engines offer to visitors of no particular language (hreflang x-default).",
  },
  { key: "default_meta_description", label: "Default Meta Description", type: "textarea", bilingual: true, required: true, help: "Used by the home page and any page without a description of its own." },
];

export default function AdminGlobalSeoPage() {
  const site = useAdminData(getSiteSettings);
  if (site === undefined) return <AdminLoading />;
  return (
    <SettingsForm
      table="site_settings"
      title="Global SEO"
      description="Site-wide search and sharing defaults. Pages, services, conditions and articles can each override these in their own SEO screen. The sitemap and robots.txt are rebuilt from the CMS automatically."
      fields={fields}
      initialValues={site ?? {}}
    />
  );
}

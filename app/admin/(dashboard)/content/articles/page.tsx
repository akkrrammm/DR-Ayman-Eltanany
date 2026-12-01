"use client";

import Link from "next/link";
import { getAdminArticles } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  {
    key: "status",
    label: "Status",
    type: "select",
    group: "Publishing",
    options: [
      { value: "draft", label: "Draft — saved, not on the site" },
      { value: "published", label: "Published — live on the site" },
      { value: "archived", label: "Archived — kept, not on the site" },
    ],
    help: "Saving a draft never shows it publicly. Choose Published to put it live.",
  },
  { key: "published_at", label: "Publish Date", type: "date", group: "Publishing", help: "Shown on the article. The newest published article leads the Articles page." },
  { key: "slug", label: "Slug (web address)", type: "text", required: true, group: "Publishing", help: "The article's page is /en/articles/<slug>. Lowercase English, numbers and hyphens." },
  { key: "author", label: "Author", type: "text", group: "Publishing" },
  { key: "read_time_minutes", label: "Reading Time (minutes)", type: "number", group: "Publishing" },
  { key: "image_id", label: "Featured Image", type: "media", mediaCategory: "articles", group: "Publishing", help: "Landscape, roughly 4:3. Used on the card, the pop-up and the article page." },
  { key: "title", label: "Title", type: "text", bilingual: true, required: true, group: "Article" },
  { key: "excerpt", label: "Short Description (card)", type: "textarea", bilingual: true, required: true, group: "Article" },
  { key: "category", label: "Category", type: "text", bilingual: true, group: "Article", help: "Shown as a label on the card, e.g. Knee Health." },
  { key: "content", label: "Full Article", type: "richtext", bilingual: true, group: "Article", help: "Headings, lists, bold, links, quotes and images — no HTML needed." },
  { key: "image_alt", label: "Image Alt Text", type: "text", bilingual: true, group: "Article" },
];

export default function AdminArticlesPage() {
  const rows = useAdminData(getAdminArticles);
  if (rows === undefined) return <AdminLoading />;
  const categories = [...new Set(rows.map((r) => r.category_en).filter((c): c is string => Boolean(c)))].sort();
  return (
    <CollectionManager
      table="articles"
      title="Articles"
      description={
        <>
          Only <strong>Published</strong> articles appear on the site. The Articles page leads with the newest one and
          lists six more; Home shows the published ones marked ★ Featured. Each published article also has its own page;
          its SEO is in{" "}
          <Link href="/admin/seo/articles" className="font-semibold text-brand-accent-strong hover:underline">
            SEO → Article SEO
          </Link>
          .
        </>
      }
      fields={fields}
      rows={rows}
      hasActive={false}
      hasFeatured
      preview="article"
      seoHref="/admin/seo/articles"
      liveHref={(row) => (row.status === "published" && row.slug ? `/en/articles/${row.slug}` : null)}
      filters={[
        { key: "status", label: "Status", options: [{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }, { value: "archived", label: "Archived" }] },
        ...(categories.length ? [{ key: "category_en", label: "Category", options: categories.map((c) => ({ value: c, label: c })) }] : []),
      ]}
      emptyRow={{ slug: "", status: "draft", is_featured: false, author: "Dr. Ayman El-Tanany", read_time_minutes: 4, published_at: new Date().toISOString().slice(0, 10) }}
    />
  );
}

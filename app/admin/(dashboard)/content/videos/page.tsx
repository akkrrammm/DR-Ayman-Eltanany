"use client";

import { getAdminVideos } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  { key: "cover_media_id", label: "Video Cover / Thumbnail (image)", type: "media", mediaBucket: "video-covers", mediaCategory: "videos", group: "Media", help: "Portrait 9:16 image, JPG/PNG/WebP up to 5 MB. Replacing it never touches the video file." },
  { key: "video_media_id", label: "Actual Video (file)", type: "media", mediaBucket: "videos", mediaCategory: "videos", group: "Media", help: "MP4, WebM or MOV up to 500 MB. Replacing it never touches the cover." },
  { key: "external_url", label: "…or a YouTube / Vimeo link", type: "url", group: "Media", help: "Played in an embedded player when no file is uploaded. With neither, the player says “Full video coming soon.”" },
  { key: "duration_label", label: "Duration Label", type: "text", group: "Media", help: "Shown on the cover, e.g. 06:12." },
  { key: "slug", label: "Slug", type: "text", required: true, group: "Details", help: "A unique short name, e.g. understanding-knee-replacement." },
  { key: "published_at", label: "Date", type: "date", group: "Details" },
  { key: "title", label: "Title", type: "text", bilingual: true, required: true, group: "Card" },
  { key: "description", label: "Description", type: "textarea", bilingual: true, group: "Card" },
  { key: "category", label: "Category", type: "text", bilingual: true, group: "Card", help: "Shown above the title, e.g. Joint Replacement." },
  { key: "cover_alt", label: "Cover Alt Text", type: "text", bilingual: true, group: "Card" },
];

export default function AdminVideosPage() {
  const rows = useAdminData(getAdminVideos);
  if (rows === undefined) return <AdminLoading />;
  const categories = [...new Set(rows.map((r) => r.category_en).filter((c): c is string => Boolean(c)))].sort();
  const featured = rows.filter((r) => r.is_featured && r.is_active).length;
  return (
    <CollectionManager
      table="videos"
      title="Video Library"
      description="Every video, in this order on the Videos page. Each has two separate media: its cover image and the actual video. Home shows the visible videos marked ★ Featured."
      fields={fields}
      rows={rows}
      hasFeatured
      preview="video"
      filters={categories.length ? [{ key: "category_en", label: "Category", options: categories.map((c) => ({ value: c, label: c })) }] : []}
      footnote={`${featured} video${featured === 1 ? " is" : "s are"} featured on Home right now.`}
      emptyRow={{ slug: "", is_active: true, is_featured: false, published_at: new Date().toISOString().slice(0, 10) }}
    />
  );
}

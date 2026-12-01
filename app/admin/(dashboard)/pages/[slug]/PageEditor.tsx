"use client";

import Link from "next/link";
import { useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { SectionEditor } from "@/components/admin/SectionEditor";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { getAdminTrustPoints, loadMediaMap, must, mustMaybe } from "@/lib/cms/adminQueries";
import { getPath, setPath } from "@/lib/cms/jsonPath";
import { SECTION_MEDIA_PATHS } from "@/lib/cms/sectionSchemas";
import { trustPointFields } from "@/app/admin/(dashboard)/content/trust-points/fields";

const URL_TO_SLUG: Record<string, string> = {
  home: "",
  about: "about",
  services: "services",
  videos: "videos",
  articles: "articles",
  contact: "contact",
};

async function loadPageEditor(urlSlug: string) {
  const supabase = createClient();
  const page = mustMaybe(await supabase.from("pages").select("*").eq("slug", URL_TO_SLUG[urlSlug]).maybeSingle(), "the page");
  if (!page) return null;

  const [sections, videos, mediaMap, trustPoints] = await Promise.all([
    supabase.from("page_sections").select("*").eq("page_id", page.id).order("display_order").then((r) => must(r, "the page's sections")),
    supabase.from("videos").select("id, title_en, is_active").order("display_order").then((r) => must(r, "videos")),
    loadMediaMap(supabase),
    urlSlug === "home" ? getAdminTrustPoints() : Promise.resolve([]),
  ]);

  // Section content stores media ids; the editor shows the actual files.
  const withMedia = sections.map((section) => {
    let content = (section.content as Record<string, unknown>) ?? {};
    for (const path of SECTION_MEDIA_PATHS) {
      const id = getPath(content, path);
      if (typeof id === "string") content = setPath(content, path, mediaMap.get(id) ?? null);
    }
    return { ...section, content };
  });

  return {
    page,
    sections: withMedia,
    trustPoints,
    videoOptions: videos.map((v) => ({ id: v.id, title: `${v.title_en}${v.is_active ? "" : " (hidden)"}` })),
  };
}

export function PageEditor({ urlSlug }: { urlSlug: string }) {
  const loader = useCallback(() => loadPageEditor(urlSlug), [urlSlug]);
  const data = useAdminData(loader);
  if (data === undefined) return <AdminLoading />;
  if (data === null) return <p className="text-sm text-brand-muted">This page could not be found.</p>;

  const { page, sections, videoOptions, trustPoints } = data;
  const livePath = `/en${page.slug ? `/${page.slug}` : ""}`;

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-3xl">
          <h1 className="text-xl font-bold uppercase tracking-wide text-brand-navy">{page.name_en}</h1>
          <p className="mt-1 text-sm text-brand-muted">
            Sections are listed in the order they appear on the page. Open one to edit its English and Arabic text,
            images and buttons. The closing call-to-action shared by every page is edited once, under{" "}
            <Link href="/admin/settings/cta" className="font-semibold text-brand-accent-strong hover:underline">
              Global Settings → Final CTA
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 text-xs font-semibold">
          <a href={livePath} target="_blank" rel="noreferrer" className="glass-panel rounded-full px-3 py-1.5 text-brand-navy hover:text-brand-accent-strong">
            View live page ↗
          </a>
          <Link href="/admin/seo/pages" className="glass-panel rounded-full px-3 py-1.5 text-brand-navy hover:text-brand-accent-strong">
            Page SEO →
          </Link>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {sections.map((section, index) => (
          <SectionEditor
            key={section.id}
            id={section.id}
            pageSlug={page.slug}
            sectionType={section.section_type}
            position={index + 1}
            initialContent={section.content}
            initialVisible={section.is_visible}
            videoOptions={videoOptions}
          >
            {section.section_type === "why_trust" && (
              <CollectionManager
                table="trust_points"
                title="The points"
                description="Each point is an icon, a title and a short description, shown in this order."
                fields={trustPointFields}
                rows={trustPoints}
                emptyRow={{ icon: "experience", is_active: true, description_en: "", description_ar: "" }}
              />
            )}
          </SectionEditor>
        ))}
        {page.slug !== "contact" && (
          <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl px-5 py-4">
            <span className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-brand-navy">
                {String(sections.length + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-bold text-brand-ink">Final CTA (shared by every page)</span>
            </span>
            <Link href="/admin/settings/cta" className="text-xs font-semibold text-brand-accent-strong hover:underline">
              Edit in Global Settings →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

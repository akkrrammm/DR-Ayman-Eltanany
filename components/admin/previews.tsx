"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { CareItemBody } from "@/components/services/CareItemBody";
import { IconBadge } from "@/components/ui/IconBadge";
import { RichText } from "@/components/ui/RichText";
import { ServiceCard } from "@/components/home/ServiceCard";
import { ArticleCard } from "@/components/home/ArticleCard";
import { VideoCard } from "@/components/home/VideoCard";
import type { IconName } from "@/components/icons/Icon";
import { isRichDoc, type CareItem, type RichNode } from "@/lib/content";
import { formatArticleDate } from "@/lib/dates";
import { resolveMediaUrl, type MediaRow } from "@/lib/cms/media";
import { toEmbedUrl } from "@/lib/video";
import type { Locale, Localized, MediaImage } from "@/lib/types";
import type { VideoItem } from "@/data/videos";
import type { ArticleItem } from "@/data/articles";
import { cn } from "@/lib/utils";

type Row = Record<string, unknown>;

const PLACEHOLDER = "/images/hero/doctor-hero-placeholder.svg";
const text = (row: Row, key: string): string => (typeof row[key] === "string" ? (row[key] as string) : "");
const pair = (row: Row, key: string): Localized => ({ en: text(row, `${key}_en`), ar: text(row, `${key}_ar`) });
const list = (row: Row, key: string): Localized<string[]> => ({
  en: Array.isArray(row[`${key}_en`]) ? (row[`${key}_en`] as string[]) : [],
  ar: Array.isArray(row[`${key}_ar`]) ? (row[`${key}_ar`] as string[]) : [],
});
function image(row: Row, key: string, altKey: string): MediaImage {
  const media = row[key] && typeof row[key] === "object" ? (row[key] as MediaRow) : null;
  const alt = pair(row, altKey);
  return { src: resolveMediaUrl(media) ?? PLACEHOLDER, alt: { en: alt.en || text(row, "title_en"), ar: alt.ar || text(row, "title_ar") } };
}

export function rowToCareItem(row: Row, kind: CareItem["kind"]): CareItem {
  const ctaLabel = pair(row, "cta_label");
  return {
    kind,
    id: text(row, "id") || "preview",
    slug: text(row, "slug") || "preview",
    icon: (text(row, "icon") || "knee") as IconName,
    title: pair(row, "title"),
    description: pair(row, "short_description"),
    image: image(row, "image_id", "image_alt"),
    details: list(row, "full_description"),
    benefits: list(row, "benefits"),
    treatment: list(row, "treatment_info"),
    additional: list(row, "additional_info"),
    cta: ctaLabel.en && text(row, "cta_url") ? { label: ctaLabel, url: text(row, "cta_url") } : null,
    related: [],
    featured: row.is_featured === true,
  };
}

function PreviewFrame({ title, onClose, children }: { title: string; onClose: () => void; children: (locale: Locale) => ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  return (
    <div className="cms-preview fixed inset-0 z-[95] flex items-start justify-center overflow-y-auto bg-brand-navy/70 p-4 sm:p-8" onClick={onClose}>
      <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 shadow-glass-lg">
          <div>
            <p className="text-sm font-bold text-brand-navy">Preview: {title}</p>
            <p className="text-xs text-brand-muted">Drawn with the website&apos;s own components, using your unsaved changes.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full bg-surface-alt p-1">
              {(["en", "ar"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLocale(l)}
                  className={cn("rounded-full px-3 py-1 text-xs font-bold", locale === l ? "bg-brand-navy text-white" : "text-brand-muted")}
                >
                  {l === "en" ? "English" : "العربية"}
                </button>
              ))}
            </div>
            <button type="button" onClick={onClose} className="rounded-full px-3 py-1 text-xs font-semibold text-brand-muted hover:text-brand-ink">
              Close ✕
            </button>
          </div>
        </div>
        <div dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
          {children(locale)}
        </div>
      </div>
    </div>
  );
}

const sectionLabel = "mb-2 mt-6 text-xs font-bold uppercase tracking-wider text-white/80";

/** A service or condition: its card, and its pop-up (= its own page). */
export function CarePreview({ row, kind, onClose }: { row: Row; kind: CareItem["kind"]; onClose: () => void }) {
  const item = rowToCareItem(row, kind);
  return (
    <PreviewFrame title={item.title.en || "Untitled"} onClose={onClose}>
      {(locale) => (
        <>
          <p className={cn(sectionLabel, "mt-0")}>Card</p>
          <div className="max-w-sm">
            <ServiceCard specialty={item} locale={locale} onSelect={() => {}} />
          </div>
          <p className={sectionLabel}>Pop-up and page</p>
          <div className="glass-card-strong overflow-hidden rounded-3xl">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image src={item.image.src} alt={item.image.alt[locale]} fill sizes="42rem" className="object-cover" unoptimized />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/45 via-brand-navy/5 to-transparent" />
              <div className="absolute bottom-4 start-4">
                <IconBadge icon={item.icon} />
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-brand-navy sm:text-3xl">{item.title[locale]}</h2>
              <CareItemBody item={item} locale={locale} />
            </div>
          </div>
        </>
      )}
    </PreviewFrame>
  );
}

function rowToArticle(row: Row): ArticleItem {
  const doc = (key: string): RichNode => (isRichDoc(row[key]) ? (row[key] as RichNode) : { type: "doc", content: [] });
  return {
    id: text(row, "id") || "preview",
    slug: text(row, "slug") || "preview",
    title: pair(row, "title"),
    excerpt: pair(row, "excerpt"),
    body: { en: doc("content_en"), ar: doc("content_ar") },
    image: image(row, "image_id", "image_alt"),
    category: pair(row, "category"),
    date: text(row, "published_at") || new Date().toISOString().slice(0, 10),
    readTimeMinutes: Number(row.read_time_minutes) || 0,
    featured: row.is_featured === true,
  };
}

export function ArticlePreview({ row, onClose }: { row: Row; onClose: () => void }) {
  const article = rowToArticle(row);
  return (
    <PreviewFrame title={article.title.en || "Untitled"} onClose={onClose}>
      {(locale) => (
        <>
          <p className={cn(sectionLabel, "mt-0")}>Card</p>
          <div className="max-w-sm">
            <ArticleCard article={article} locale={locale} />
          </div>
          <p className={sectionLabel}>Pop-up and page</p>
          <div className="glass-card-strong overflow-hidden rounded-3xl">
            <div className="relative aspect-video w-full overflow-hidden">
              <Image src={article.image.src} alt={article.image.alt[locale]} fill sizes="42rem" className="object-cover" unoptimized />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-brand-muted">
                {article.category[locale] && <span className="chip rounded-full px-3 py-1 font-semibold">{article.category[locale]}</span>}
                <time>{formatArticleDate(article.date, locale)}</time>
              </div>
              <h2 className="mt-4 text-2xl font-bold text-brand-navy sm:text-3xl">{article.title[locale]}</h2>
              <RichText doc={article.body[locale]} className="mt-6" />
            </div>
          </div>
        </>
      )}
    </PreviewFrame>
  );
}

export function VideoPreview({ row, onClose }: { row: Row; onClose: () => void }) {
  const cover = row.cover_media_id && typeof row.cover_media_id === "object" ? (row.cover_media_id as MediaRow) : null;
  const file = row.video_media_id && typeof row.video_media_id === "object" ? (row.video_media_id as MediaRow) : null;
  const video: VideoItem = {
    id: text(row, "id") || "preview",
    slug: text(row, "slug") || "preview",
    title: pair(row, "title"),
    description: pair(row, "description"),
    thumbnail: { src: resolveMediaUrl(cover) ?? PLACEHOLDER, alt: pair(row, "cover_alt") },
    src: resolveMediaUrl(file) ?? "",
    externalUrl: file ? undefined : (toEmbedUrl(text(row, "external_url")) ?? undefined),
    duration: text(row, "duration_label"),
    category: pair(row, "category"),
    featured: row.is_featured === true,
    publishedAt: text(row, "published_at"),
  };
  return (
    <PreviewFrame title={video.title.en || "Untitled"} onClose={onClose}>
      {(locale) => (
        <>
          <p className={cn(sectionLabel, "mt-0")}>Card (click the cover to play)</p>
          <div className="max-w-xs">
            <VideoCard video={video} locale={locale} />
          </div>
          {!video.src && !video.externalUrl && (
            <p className="mt-3 rounded-xl bg-white/90 px-3 py-2 text-xs text-brand-ink">
              No video file or YouTube/Vimeo link yet: the player shows &ldquo;Full video coming soon.&rdquo;
            </p>
          )}
        </>
      )}
    </PreviewFrame>
  );
}

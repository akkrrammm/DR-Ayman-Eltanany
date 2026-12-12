import "server-only";
import { cache } from "react";
import { publicRead, type PublicClient } from "./publicClient";
import { toMediaImage, resolveMediaUrl, type MediaRow } from "./media";
import type { SpecialtyItem } from "@/data/specialties";
import type { ConditionItem } from "@/data/conditions";
import { specialties as fallbackSpecialties, conditions as fallbackConditions } from "@/data/care";
import { certificates as fallbackCertificates, type CertificateItem } from "@/data/certificates";
import { careerMilestones as fallbackCareerMilestones, type CareerMilestone } from "@/data/career";
import { statsContent as fallbackStats, type StatItem } from "@/data/stats";
import { faqItems as fallbackFaqItems, type FaqItem } from "@/data/faq";
import { videos as fallbackVideos, type VideoItem } from "@/data/videos";
import { articles as fallbackArticles, type ArticleItem } from "@/data/articles";
import { trustPoints as fallbackTrustPoints, type TrustPoint } from "@/data/trustPoints";
import { fallbackDoctorGallery } from "@/data/doctorGallery";
import { fallbackReviews } from "@/data/reviews";
import { fallbackResearchPapers } from "@/data/research";
import { isRichDoc, paragraphsToDoc, type CareItem, type RelatedLink, type RichNode } from "@/lib/content";
import { toEmbedUrl } from "@/lib/video";
import type { IconName } from "@/components/icons/Icon";
import type { Tables } from "@/lib/supabase/types";
import type { Localized, MediaImage } from "@/lib/types";

/**
 * Every "Content" collection, read from Supabase (active / published rows
 * only, ordered by display_order) with a typed fallback to the bundled
 * /data copy when the CMS can't answer. Each collection is one set of
 * records reused by every page that shows it — Home's featured selection and
 * the full list on the Services, Videos and Articles pages read the same
 * rows, never copies.
 *
 * An empty result is respected: if an admin hides every FAQ, the FAQ list is
 * empty — it does not fall back to placeholder copy.
 */

async function loadMedia(supabase: PublicClient, ids: (string | null | undefined)[]): Promise<Map<string, MediaRow>> {
  const unique = [...new Set(ids.filter((id): id is string => Boolean(id)))];
  if (unique.length === 0) return new Map();
  const { data } = await supabase.from("media").select("*").in("id", unique);
  return new Map((data ?? []).map((m) => [m.id, m] as const));
}

async function mediaMap(label: string, ids: (string | null | undefined)[]): Promise<Map<string, MediaRow>> {
  return (await publicRead(label, async (supabase) => ({ data: await loadMedia(supabase, ids), error: null }))) ?? new Map();
}

function altOf(en: string | null, ar: string | null): Localized | undefined {
  return en && ar ? { en, ar } : undefined;
}

const pick = (media: Map<string, MediaRow>, id: string | null) => (id ? (media.get(id) ?? null) : null);

// ---------------------------------------------------------------------------
// Services and conditions (with their two-way "related" links)
// ---------------------------------------------------------------------------

type ServiceRow = Tables<"services">;
type ConditionRow = Tables<"conditions">;

function toCareItem(
  kind: CareItem["kind"],
  row: ServiceRow | ConditionRow,
  media: Map<string, MediaRow>,
  related: RelatedLink[],
): CareItem {
  const ctaLabel = altOf(row.cta_label_en, row.cta_label_ar);
  return {
    kind,
    id: row.id,
    slug: row.slug,
    icon: row.icon as IconName,
    title: { en: row.title_en, ar: row.title_ar },
    description: { en: row.short_description_en, ar: row.short_description_ar },
    image: toMediaImage(pick(media, row.image_id), { en: row.title_en, ar: row.title_ar }, { alt: altOf(row.image_alt_en, row.image_alt_ar) }),
    details: { en: row.full_description_en, ar: row.full_description_ar },
    benefits: { en: row.benefits_en, ar: row.benefits_ar },
    treatment: { en: row.treatment_info_en ?? [], ar: row.treatment_info_ar ?? [] },
    additional: { en: row.additional_info_en ?? [], ar: row.additional_info_ar ?? [] },
    cta: ctaLabel && row.cta_url ? { label: ctaLabel, url: row.cta_url } : null,
    related,
    featured: row.is_featured,
  };
}

export interface CareCollections {
  services: SpecialtyItem[];
  conditions: ConditionItem[];
}

export const getCareCollections = cache(async (): Promise<CareCollections> => {
  const loaded = await publicRead("getCareCollections", async (supabase) => {
    const [services, conditions, links] = await Promise.all([
      supabase.from("services").select("*").order("display_order"),
      supabase.from("conditions").select("*").order("display_order"),
      supabase.from("service_condition_links").select("service_id, condition_id"),
    ]);
    const error = services.error ?? conditions.error ?? links.error;
    if (error || !services.data || !conditions.data) return { data: null, error };
    return { data: { services: services.data, conditions: conditions.data, links: links.data ?? [] }, error: null };
  });
  if (!loaded) return { services: fallbackSpecialties, conditions: fallbackConditions };

  const media = await mediaMap("getCareCollections media", [...loaded.services, ...loaded.conditions].map((r) => r.image_id));
  const serviceById = new Map(loaded.services.map((s) => [s.id, s]));
  const conditionById = new Map(loaded.conditions.map((c) => [c.id, c]));
  const relatedFor = (kind: "service" | "condition", id: string): RelatedLink[] =>
    loaded.links.flatMap((link): RelatedLink[] => {
      if (kind === "service" && link.service_id === id) {
        const c = conditionById.get(link.condition_id);
        return c ? [{ kind: "condition" as const, slug: c.slug, title: { en: c.title_en, ar: c.title_ar } }] : [];
      }
      if (kind === "condition" && link.condition_id === id) {
        const s = serviceById.get(link.service_id);
        return s ? [{ kind: "service" as const, slug: s.slug, title: { en: s.title_en, ar: s.title_ar } }] : [];
      }
      return [];
    });

  return {
    services: loaded.services.map((row) => toCareItem("service", row, media, relatedFor("service", row.id))),
    conditions: loaded.conditions.map((row) => toCareItem("condition", row, media, relatedFor("condition", row.id))),
  };
});

export async function getServices(): Promise<SpecialtyItem[]> {
  return (await getCareCollections()).services;
}

export async function getConditions(): Promise<ConditionItem[]> {
  return (await getCareCollections()).conditions;
}

/** The services marked Featured — Home's and About's "Top Medical Specialties". */
export async function getFeaturedServices(): Promise<SpecialtyItem[]> {
  return (await getServices()).filter((s) => s.featured);
}

/** The conditions marked Featured — Home's "What Are You Suffering From?". */
export async function getFeaturedConditions(): Promise<ConditionItem[]> {
  return (await getConditions()).filter((c) => c.featured);
}

// ---------------------------------------------------------------------------
// Certificates, career, statistics, FAQs, trust points
// ---------------------------------------------------------------------------

export const getCertificates = cache(async (): Promise<CertificateItem[]> => {
  const rows = await publicRead("getCertificates", (s) => s.from("certificates").select("*").order("display_order"));
  if (!rows) return fallbackCertificates;
  const media = await mediaMap("getCertificates media", rows.map((r) => r.image_id));
  return rows.map((row) => ({
    id: row.id,
    title: { en: row.title_en, ar: row.title_ar },
    institution: { en: row.institution_en, ar: row.institution_ar },
    year: row.year,
    description: { en: row.description_en ?? "", ar: row.description_ar ?? "" },
    image: toMediaImage(pick(media, row.image_id), { en: row.title_en, ar: row.title_ar }, { alt: altOf(row.image_alt_en, row.image_alt_ar) }),
  }));
});

export const getCareerMilestones = cache(async (): Promise<CareerMilestone[]> => {
  const rows = await publicRead("getCareerMilestones", (s) => s.from("career_items").select("*").order("display_order"));
  if (!rows) return fallbackCareerMilestones;
  const media = await mediaMap("getCareerMilestones media", rows.map((r) => r.image_id));
  return rows.map((row) => ({
    id: row.id,
    year: { en: row.year, ar: row.year_ar || row.year },
    icon: row.icon as IconName,
    title: { en: row.position_en, ar: row.position_ar },
    institution: { en: row.institution_en, ar: row.institution_ar },
    description: { en: row.description_en ?? "", ar: row.description_ar ?? "" },
    image: row.image_id && media.get(row.image_id) ? toMediaImage(media.get(row.image_id)!, { en: row.position_en, ar: row.position_ar }) : null,
  }));
});

export const getStatistics = cache(async (): Promise<StatItem[]> => {
  const rows = await publicRead("getStatistics", (s) => s.from("statistics").select("*").order("display_order"));
  if (!rows) return fallbackStats;
  return rows.map((row) => ({
    id: row.id,
    value: Number(row.value),
    prefix: row.prefix,
    suffix: row.suffix,
    label: { en: row.label_en, ar: row.label_ar },
    description: { en: row.description_en ?? "", ar: row.description_ar ?? "" },
    icon: row.icon as IconName,
  }));
});

export const getFaqs = cache(async (): Promise<FaqItem[]> => {
  const rows = await publicRead("getFaqs", (s) => s.from("faqs").select("*").order("display_order"));
  if (!rows) return fallbackFaqItems;
  return rows.map((row) => ({
    id: row.id,
    question: { en: row.question_en, ar: row.question_ar },
    answer: { en: row.answer_en, ar: row.answer_ar },
  }));
});

export const getTrustPoints = cache(async (): Promise<TrustPoint[]> => {
  const rows = await publicRead("getTrustPoints", (s) => s.from("trust_points").select("*").order("display_order"));
  if (!rows) return fallbackTrustPoints;
  return rows.map((row) => ({
    id: row.id,
    icon: row.icon as IconName,
    title: { en: row.title_en, ar: row.title_ar },
    description: { en: row.description_en, ar: row.description_ar },
  }));
});

// ---------------------------------------------------------------------------
// Videos
// ---------------------------------------------------------------------------

export const getVideos = cache(async (): Promise<VideoItem[]> => {
  const rows = await publicRead("getVideos", (s) => s.from("videos").select("*").order("display_order"));
  if (!rows) return fallbackVideos;
  const media = await mediaMap("getVideos media", rows.flatMap((r) => [r.cover_media_id, r.video_media_id]));
  return rows.map((row) => {
    const file = pick(media, row.video_media_id);
    return {
      id: row.id,
      slug: row.slug,
      title: { en: row.title_en, ar: row.title_ar },
      description: { en: row.description_en ?? "", ar: row.description_ar ?? "" },
      thumbnail: toMediaImage(pick(media, row.cover_media_id), { en: row.title_en, ar: row.title_ar }, { alt: altOf(row.cover_alt_en, row.cover_alt_ar) }),
      // An uploaded file wins; otherwise a YouTube/Vimeo link plays in an embedded player.
      src: (file ? resolveMediaUrl(file) : null) ?? "",
      externalUrl: file ? undefined : (toEmbedUrl(row.external_url) ?? undefined),
      duration: row.duration_label ?? "",
      category: { en: row.category_en ?? "", ar: row.category_ar ?? "" },
      featured: row.is_featured,
      publishedAt: row.published_at,
    } satisfies VideoItem;
  });
});

/** The videos marked Featured, in library order — Home's "Featured Videos". */
export async function getFeaturedVideos(): Promise<VideoItem[]> {
  return (await getVideos()).filter((v) => v.featured);
}

// ---------------------------------------------------------------------------
// Articles
// ---------------------------------------------------------------------------

function toDoc(value: unknown): RichNode {
  return isRichDoc(value) ? value : paragraphsToDoc([]);
}

export const getArticles = cache(async (): Promise<ArticleItem[]> => {
  const rows = await publicRead("getArticles", (s) =>
    s.from("articles").select("*").eq("status", "published").order("published_at", { ascending: false }).order("display_order")
  );
  if (!rows) return fallbackArticles;
  const media = await mediaMap("getArticles media", rows.map((r) => r.image_id));
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: { en: row.title_en, ar: row.title_ar },
    excerpt: { en: row.excerpt_en ?? "", ar: row.excerpt_ar ?? "" },
    body: { en: toDoc(row.content_en), ar: toDoc(row.content_ar) },
    image: toMediaImage(pick(media, row.image_id), { en: row.title_en, ar: row.title_ar }, { alt: altOf(row.image_alt_en, row.image_alt_ar) }),
    category: { en: row.category_en ?? "", ar: row.category_ar ?? "" },
    date: row.published_at ?? row.created_at.slice(0, 10),
    readTimeMinutes: row.read_time_minutes,
    featured: row.is_featured,
    author: row.author,
  }));
});

/** Published articles marked Featured — Home's "Featured Articles". */
export async function getFeaturedArticles(): Promise<ArticleItem[]> {
  return (await getArticles()).filter((a) => a.featured);
}

// ---------------------------------------------------------------------------
// Doctor Photo Gallery, Reviews and Research Papers. Each section is hidden
// while it has no entries — with or without a CMS — because a placeholder
// must never be published in place of a real doctor's photos, reviews or
// publication record.
// ---------------------------------------------------------------------------

export interface DoctorGalleryPhoto {
  id: string;
  image: MediaImage;
}

export const getDoctorGallery = cache(async (): Promise<DoctorGalleryPhoto[]> => {
  const rows = await publicRead("getDoctorGallery", (s) => s.from("doctor_gallery").select("*").order("display_order"));
  if (!rows) return fallbackDoctorGallery;
  const media = await mediaMap("getDoctorGallery media", rows.map((r) => r.image_id));
  return rows.map((row) => ({
    id: row.id,
    image: toMediaImage(pick(media, row.image_id), { en: "Dr. Ayman El-Tanany", ar: "د. أيمن الطناني" }, {
      alt: altOf(row.image_alt_en, row.image_alt_ar),
      position: row.image_position ?? undefined,
    }),
  }));
});

export interface Review {
  id: string;
  name: Localized;
  review: Localized;
  /** Null until the clinic uploads one — the card falls back to a neutral placeholder icon, never a real photo. */
  icon: MediaImage | null;
}

export const getReviews = cache(async (): Promise<Review[]> => {
  const rows = await publicRead("getReviews", (s) => s.from("reviews").select("*").order("display_order"));
  if (!rows) return fallbackReviews;
  const media = await mediaMap("getReviews media", rows.map((r) => r.icon_media_id));
  return rows.map((row) => {
    const iconMedia = pick(media, row.icon_media_id);
    return {
      id: row.id,
      name: { en: row.name_en, ar: row.name_ar },
      review: { en: row.review_en, ar: row.review_ar },
      icon: iconMedia ? toMediaImage(iconMedia, { en: row.name_en, ar: row.name_ar }) : null,
    };
  });
});

export interface ResearchPaper {
  id: string;
  title: Localized;
  journalName: string;
  publishYear: string;
  excerpt: Localized;
  externalUrl: string | null;
  image: MediaImage | null;
  /** The paper as a downloadable PDF (documents bucket) — null while an entry is still being prepared. */
  pdfUrl: string | null;
}

export const getResearchPapers = cache(async (): Promise<ResearchPaper[]> => {
  const rows = await publicRead("getResearchPapers", (s) => s.from("research_papers").select("*").order("display_order"));
  if (!rows) return fallbackResearchPapers;
  const media = await mediaMap("getResearchPapers media", rows.flatMap((r) => [r.image_id, r.pdf_media_id]));
  return rows.map((row) => {
    const imgMedia = pick(media, row.image_id);
    const pdfMedia = pick(media, row.pdf_media_id);
    return {
      id: row.id,
      title: { en: row.title_en, ar: row.title_ar },
      journalName: row.journal_name ?? "",
      publishYear: row.publish_year ?? "",
      excerpt: { en: row.excerpt_en ?? "", ar: row.excerpt_ar ?? "" },
      externalUrl: row.external_url,
      image: imgMedia ? toMediaImage(imgMedia, { en: row.title_en, ar: row.title_ar }, { alt: altOf(row.image_alt_en, row.image_alt_ar) }) : null,
      pdfUrl: pdfMedia ? resolveMediaUrl(pdfMedia) : null,
    };
  });
});

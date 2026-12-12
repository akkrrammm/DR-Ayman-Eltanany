import "server-only";
import { getPublicClient } from "./publicClient";
import { toMediaImage, resolveMediaUrl, type MediaRow } from "./media";
import { asRecord, optionalStr, localized, localizedArray, nestedCta, type JsonRecord } from "./jsonContent";
import { heroContent as fallbackHomeHero, type HeroContent } from "@/data/hero";
import { doctorIntroContent as fallbackDoctorIntro, type DoctorIntroContent } from "@/data/doctorIntro";
import { specialtiesIntro as fallbackSpecialtiesIntro } from "@/data/specialties";
import { conditionsIntro as fallbackConditionsIntro } from "@/data/conditions";
import { trustContent as fallbackTrustContent } from "@/data/trustPoints";
import { videos as fallbackVideos, videosIntro as fallbackFeaturedVideosIntro } from "@/data/videos";
import { faqIntro as fallbackFaqIntro } from "@/data/faq";
import { articlesIntro as fallbackFeaturedArticlesIntro } from "@/data/articles";
import { doctorBioContent as fallbackAboutDoctor, type DoctorBioContent } from "@/data/doctor";
import { certificatesIntro as fallbackCertificatesIntro } from "@/data/certificates";
import { careerIntro as fallbackCareerIntro } from "@/data/career";
import { contactCallCard, heroCtas, pageHeroes, sectionIntros } from "@/data/pages";
import { getVideos } from "./publicContent";
import { toEmbedUrl } from "@/lib/video";
import type { VideoItem } from "@/data/videos";
import type { Localized, MediaImage } from "@/lib/types";

/**
 * The `pages` / `page_sections` layer — every "Pages" screen in the CMS
 * admin. One function per real page, each returning a bundle shaped for
 * that page's exact components. A section that Supabase can't see (hidden
 * by an admin, or RLS simply has nothing for it) maps to `null` so the page
 * can skip rendering it — that's how the CMS's per-section visibility
 * toggle actually takes effect. The one exception is `hero`: every page
 * structurally needs one, so a missing hero row falls back to the bundled
 * copy instead of leaving the page headerless. When Supabase itself is
 * unconfigured/unreachable, everything falls back to bundled copy instead —
 * see publicClient.ts.
 */

export interface IntroContent {
  eyebrow: Localized;
  title: Localized;
  description: Localized;
}

export interface WhyTrustContent {
  eyebrow: Localized;
  title: Localized;
  description: Localized;
  portrait: MediaImage;
}

export interface AboutDoctorContent {
  eyebrow: Localized;
  title: Localized;
  paragraphs: Localized<string[]>;
  supportingStatement: Localized;
  image: MediaImage;
  cta: CtaRef;
}

export interface CtaRef {
  label: Localized;
  /** A site path relative to the locale root ("/contact"), a full URL, a tel: link or an #anchor — see toLocaleHref. */
  url: string;
}

export interface PageHero {
  content: HeroContent;
  primaryCta: CtaRef;
  secondaryCta: CtaRef;
}

export interface ContactCtaContent {
  image: MediaImage;
  eyebrow: Localized;
  heading: Localized;
  lines: Localized<string[]>;
  buttonLabel: Localized;
}

export interface ServicesVideos {
  intro: IntroContent;
  video1: VideoItem | null;
  video2: VideoItem | null;
}

const fallbackWhyTrust: WhyTrustContent = {
  eyebrow: fallbackTrustContent.eyebrow,
  title: fallbackTrustContent.title,
  description: fallbackTrustContent.description,
  portrait: fallbackTrustContent.portrait,
};

// ---------------------------------------------------------------------------
// Fallback copy — used when Supabase is unavailable, or when a page's `hero`
// row is (unexpectedly) absent. All of it lives in /data (data/pages.ts and
// the per-section files), the same values migration 0021 seeds the CMS with.
// ---------------------------------------------------------------------------

const HERO_CTAS: Record<keyof typeof heroCtas, { primary: CtaRef; secondary: CtaRef }> = heroCtas;
const BOOK_APPOINTMENT: CtaRef = heroCtas.home.primary;

const pageHero = (page: keyof typeof pageHeroes): HeroContent => ({ ...fallbackHomeHero, ...pageHeroes[page] });

const fallbackAboutHero = pageHero("about");
const fallbackServicesHero = pageHero("services");
const fallbackVideosHero = pageHero("videos");
const fallbackArticlesHero = pageHero("articles");
const fallbackContactHero = pageHero("contact");

// The same collections read differently per page, so each page keeps its own heading.
const fallbackAboutSpecialtiesIntro: IntroContent = sectionIntros.aboutSpecialties;
const fallbackServicesSpecialtiesIntro: IntroContent = sectionIntros.servicesSpecialties;
const fallbackServicesConditionsIntro: IntroContent = sectionIntros.servicesConditions;
const fallbackContactIntro: IntroContent = sectionIntros.contactForm;
const fallbackHomeClinicsIntro: IntroContent = sectionIntros.homeClinics;

const fallbackContactCta: ContactCtaContent = {
  image: {
    src: "/images/doctor/ayman-eltanany-contact.webp",
    alt: { en: "Dr. Ayman El-Tanany, consultant orthopedic surgeon", ar: "د. أيمن الطناني، استشاري جراحة العظام" },
    position: "center 35%",
  },
  eyebrow: contactCallCard.eyebrow,
  heading: contactCallCard.heading,
  lines: contactCallCard.lines,
  buttonLabel: contactCallCard.buttonLabel,
};

// The library's last two entries are the doctor's own films (see data/videos.ts).
const fallbackServicesVideos: ServicesVideos = {
  intro: sectionIntros.servicesVideos,
  video1: fallbackVideos.at(-2) ?? null,
  video2: fallbackVideos.at(-1) ?? null,
};

const fallbackDoctorGalleryIntro: IntroContent = sectionIntros.gallery;
const fallbackResearchIntro: IntroContent = sectionIntros.research;
const fallbackReviewsIntro: IntroContent = sectionIntros.reviews;

/** "69% 30%" -> "31% 30%": the same framing from the other side, for the right-to-left layout. */
export function mirrorPosition(position: string | undefined): string | undefined {
  if (!position) return position;
  const [x, ...rest] = position.trim().split(/\s+/);
  const percent = x.match(/^(-?\d+(?:\.\d+)?)%$/);
  const mirrored = percent ? `${100 - Number(percent[1])}%` : x === "left" ? "right" : x === "right" ? "left" : x;
  return [mirrored, ...rest].join(" ");
}

/** A bilingual value only when the admin actually filled both languages in. */
function localizedIfSet(content: JsonRecord, key: string): Localized | undefined {
  const value = localized(content, key, { en: "", ar: "" });
  return value.en && value.ar ? value : undefined;
}

// ---------------------------------------------------------------------------
// Section-content mappers — each turns one section_type's raw jsonb into the
// exact shape its frontend component expects.
// ---------------------------------------------------------------------------

function toHeroContent(content: JsonRecord, fallback: HeroContent, media: Map<string, MediaRow>): HeroContent {
  const imageId = optionalStr(content, "image_id");
  const imageMedia = imageId ? (media.get(imageId) ?? null) : null;
  const position = optionalStr(content, "image_position") ?? fallback.image.position;
  const rtlId = optionalStr(content, "image_rtl_id");
  const rtlMedia = rtlId ? (media.get(rtlId) ?? null) : null;
  const alt = localizedIfSet(content, "image_alt");
  return {
    imageRtl: rtlMedia ? toMediaImage(rtlMedia, fallback.image.alt, { alt, position: mirrorPosition(position) }) : undefined,
    eyebrow: localized(content, "eyebrow", fallback.eyebrow),
    headline: localized(content, "headline", fallback.headline),
    headlineAccent: localized(content, "headlineAccent", fallback.headlineAccent),
    description: localized(content, "description", fallback.description),
    image: toMediaImage(imageMedia, fallback.image.alt, { position, alt }),
  };
}

function toHeroCtas(content: JsonRecord, fallbackPrimary: CtaRef, fallbackSecondary: CtaRef) {
  return {
    primaryCta: nestedCta(content, "primaryCta", fallbackPrimary),
    secondaryCta: nestedCta(content, "secondaryCta", fallbackSecondary),
  };
}

function toIntroContent(content: JsonRecord, fallback: IntroContent): IntroContent {
  return {
    eyebrow: localized(content, "eyebrow", fallback.eyebrow),
    // contact_intro stores its title as "heading" (see sectionSchemas.ts); every other intro as "title".
    title: localized(content, "heading", localized(content, "title", fallback.title)),
    description: localized(content, "description", fallback.description),
  };
}

function toDoctorIntroContent(content: JsonRecord, fallback: DoctorIntroContent, media: Map<string, MediaRow>): DoctorIntroContent {
  const cta = nestedCta(content, "cta", { label: fallback.cta.label, url: `/${fallback.cta.path}` });
  const coverId = optionalStr(content, "video_cover_media_id");
  const videoId = optionalStr(content, "video_media_id");
  const coverMedia = coverId ? (media.get(coverId) ?? null) : null;
  const videoMedia = videoId ? (media.get(videoId) ?? null) : null;
  const videoAlt = localized(content, "video_alt", fallback.video.poster.alt);
  return {
    eyebrow: localized(content, "eyebrow", fallback.eyebrow),
    title: localized(content, "heading", fallback.title),
    paragraph: localized(content, "paragraph", fallback.paragraph),
    supporting: localized(content, "supporting", fallback.supporting),
    cta: { label: cta.label, path: cta.url.replace(/^\/+/, "") },
    video: {
      poster: toMediaImage(coverMedia, fallback.video.poster.alt, { alt: videoAlt }),
      src: videoMedia ? (resolveMediaUrl(videoMedia) ?? "") : "",
      externalUrl: videoMedia ? undefined : (toEmbedUrl(optionalStr(content, "video_url")) ?? undefined),
    },
  };
}

function toWhyTrustContent(content: JsonRecord, fallback: WhyTrustContent, media: Map<string, MediaRow>): WhyTrustContent {
  const portraitId = optionalStr(content, "portrait_media_id");
  const portraitMedia = portraitId ? (media.get(portraitId) ?? null) : null;
  const portraitAlt = localized(content, "portrait_alt", fallback.portrait.alt);
  return {
    eyebrow: localized(content, "eyebrow", fallback.eyebrow),
    title: localized(content, "heading", fallback.title),
    description: localized(content, "description", fallback.description),
    portrait: toMediaImage(portraitMedia, fallback.portrait.alt, { alt: portraitAlt }),
  };
}

function toAboutDoctorContent(content: JsonRecord, fallback: DoctorBioContent, media: Map<string, MediaRow>): AboutDoctorContent {
  const imageId = optionalStr(content, "image_id");
  const imageMedia = imageId ? (media.get(imageId) ?? null) : null;
  const imageAlt = localized(content, "image_alt", fallback.image.alt);
  return {
    eyebrow: localized(content, "eyebrow", fallback.eyebrow),
    title: localized(content, "heading", fallback.title),
    paragraphs: localizedArray(content, "paragraphs", fallback.paragraphs),
    supportingStatement: localized(content, "supportingStatement", fallback.supportingStatement),
    image: toMediaImage(imageMedia, fallback.image.alt, { alt: imageAlt, position: fallback.image.position }),
    cta: nestedCta(content, "cta", BOOK_APPOINTMENT),
  };
}

function toContactCtaContent(content: JsonRecord, fallback: ContactCtaContent, media: Map<string, MediaRow>): ContactCtaContent {
  const imageId = optionalStr(content, "image_id");
  const imageMedia = imageId ? (media.get(imageId) ?? null) : null;
  const imageAlt = localized(content, "image_alt", fallback.image.alt);
  return {
    image: toMediaImage(imageMedia, fallback.image.alt, { alt: imageAlt, position: fallback.image.position }),
    eyebrow: localized(content, "eyebrow", fallback.eyebrow),
    heading: localized(content, "heading", fallback.heading),
    lines: localizedArray(content, "lines", fallback.lines),
    buttonLabel: localized(content, "button_label", fallback.buttonLabel),
  };
}

/**
 * "video_1_id"/"video_2_id" are `videos.id` values, not media ids — this
 * resolves them against the same Videos collection every other page reads
 * (getVideos(), from publicContent.ts), so a video shown here is never a
 * copy: uploading a new file for it from Content → Videos updates it here
 * too, automatically.
 */
async function toServicesVideos(content: JsonRecord): Promise<ServicesVideos> {
  const intro = toIntroContent(content, sectionIntros.servicesVideos);
  const video1Id = optionalStr(content, "video_1_id");
  const video2Id = optionalStr(content, "video_2_id");
  if (!video1Id && !video2Id) return { intro, video1: null, video2: null };
  const allVideos = await getVideos();
  return {
    intro,
    video1: video1Id ? (allVideos.find((v) => v.id === video1Id) ?? null) : null,
    video2: video2Id ? (allVideos.find((v) => v.id === video2Id) ?? null) : null,
  };
}

// ---------------------------------------------------------------------------
// Shared loader
// ---------------------------------------------------------------------------

type PublicClient = NonNullable<Awaited<ReturnType<typeof getPublicClient>>>;
type SectionsResult = { supabase: PublicClient; sections: Map<string, JsonRecord> } | "unavailable";

async function loadPageSections(slug: string): Promise<SectionsResult> {
  const supabase = await getPublicClient();
  if (!supabase) return "unavailable";
  try {
    const { data: page } = await supabase.from("pages").select("*").eq("slug", slug).maybeSingle();
    if (!page) return "unavailable";
    const { data: rows } = await supabase.from("page_sections").select("*").eq("page_id", page.id);
    if (!rows) return "unavailable";
    return { supabase, sections: new Map(rows.map((r) => [r.section_type, asRecord(r.content) ?? {}])) };
  } catch (error) {
    console.error(`[cms] loadPageSections(${JSON.stringify(slug)}) failed:`, error);
    return "unavailable";
  }
}

const MEDIA_ID_KEYS = ["image_id", "image_rtl_id", "video_cover_media_id", "video_media_id", "portrait_media_id"];

async function loadSectionMedia(supabase: PublicClient, sections: Map<string, JsonRecord>): Promise<Map<string, MediaRow>> {
  const ids = new Set<string>();
  for (const content of sections.values()) {
    for (const key of MEDIA_ID_KEYS) {
      const id = optionalStr(content, key);
      if (id) ids.add(id);
    }
  }
  if (ids.size === 0) return new Map();
  const { data } = await supabase.from("media").select("*").in("id", [...ids]);
  return new Map((data ?? []).map((m) => [m.id, m] as const));
}

function buildHero(sections: Map<string, JsonRecord>, media: Map<string, MediaRow>, fallback: HeroContent, fallbackCtas: { primary: CtaRef; secondary: CtaRef }): PageHero {
  const raw = sections.get("hero");
  if (!raw) return { content: fallback, primaryCta: fallbackCtas.primary, secondaryCta: fallbackCtas.secondary };
  const ctas = toHeroCtas(raw, fallbackCtas.primary, fallbackCtas.secondary);
  return { content: toHeroContent(raw, fallback, media), primaryCta: ctas.primaryCta, secondaryCta: ctas.secondaryCta };
}

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------

export interface HomeSections {
  hero: PageHero;
  showStatistics: boolean;
  doctorIntro: DoctorIntroContent | null;
  specialtiesIntro: IntroContent | null;
  conditionsIntro: IntroContent | null;
  whyTrust: WhyTrustContent | null;
  featuredVideosIntro: IntroContent | null;
  faqIntro: IntroContent | null;
  featuredArticlesIntro: IntroContent | null;
  /** "Two Clinics Near You" — the clinic locations, after Featured Articles. */
  clinicsIntro: IntroContent | null;
}

export async function getHomeSections(): Promise<HomeSections> {
  const result = await loadPageSections("");
  if (result === "unavailable") {
    return {
      hero: { content: fallbackHomeHero, primaryCta: HERO_CTAS.home.primary, secondaryCta: HERO_CTAS.home.secondary },
      showStatistics: true,
      doctorIntro: fallbackDoctorIntro,
      specialtiesIntro: fallbackSpecialtiesIntro,
      conditionsIntro: fallbackConditionsIntro,
      whyTrust: fallbackWhyTrust,
      featuredVideosIntro: fallbackFeaturedVideosIntro,
      faqIntro: fallbackFaqIntro,
      featuredArticlesIntro: fallbackFeaturedArticlesIntro,
      clinicsIntro: fallbackHomeClinicsIntro,
    };
  }
  const { supabase, sections } = result;
  const media = await loadSectionMedia(supabase, sections);

  return {
    hero: buildHero(sections, media, fallbackHomeHero, HERO_CTAS.home),
    showStatistics: sections.has("statistics_intro"),
    doctorIntro: sections.has("doctor_intro") ? toDoctorIntroContent(sections.get("doctor_intro")!, fallbackDoctorIntro, media) : null,
    specialtiesIntro: sections.has("specialties_intro") ? toIntroContent(sections.get("specialties_intro")!, fallbackSpecialtiesIntro) : null,
    conditionsIntro: sections.has("conditions_intro") ? toIntroContent(sections.get("conditions_intro")!, fallbackConditionsIntro) : null,
    whyTrust: sections.has("why_trust") ? toWhyTrustContent(sections.get("why_trust")!, fallbackWhyTrust, media) : null,
    featuredVideosIntro: sections.has("featured_videos_intro")
      ? toIntroContent(sections.get("featured_videos_intro")!, fallbackFeaturedVideosIntro)
      : null,
    faqIntro: sections.has("faq_intro") ? toIntroContent(sections.get("faq_intro")!, fallbackFaqIntro) : null,
    featuredArticlesIntro: sections.has("featured_articles_intro")
      ? toIntroContent(sections.get("featured_articles_intro")!, fallbackFeaturedArticlesIntro)
      : null,
    clinicsIntro: sections.has("clinics_intro") ? toIntroContent(sections.get("clinics_intro")!, fallbackHomeClinicsIntro) : null,
  };
}

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export interface AboutSections {
  hero: PageHero;
  aboutDoctor: AboutDoctorContent | null;
  certificatesIntro: IntroContent | null;
  showStatistics: boolean;
  careerIntro: IntroContent | null;
  specialtiesIntro: IntroContent | null;
  reviewsIntro: IntroContent | null;
  doctorGalleryIntro: IntroContent | null;
  researchIntro: IntroContent | null;
}

const fallbackAboutDoctorContent: AboutDoctorContent = { ...fallbackAboutDoctor, cta: BOOK_APPOINTMENT };

export async function getAboutSections(): Promise<AboutSections> {
  const result = await loadPageSections("about");
  if (result === "unavailable") {
    return {
      hero: { content: fallbackAboutHero, primaryCta: HERO_CTAS.about.primary, secondaryCta: HERO_CTAS.about.secondary },
      aboutDoctor: fallbackAboutDoctorContent,
      certificatesIntro: fallbackCertificatesIntro,
      showStatistics: true,
      careerIntro: fallbackCareerIntro,
      specialtiesIntro: fallbackAboutSpecialtiesIntro,
      reviewsIntro: fallbackReviewsIntro,
      doctorGalleryIntro: fallbackDoctorGalleryIntro,
      researchIntro: fallbackResearchIntro,
    };
  }
  const { supabase, sections } = result;
  const media = await loadSectionMedia(supabase, sections);

  return {
    hero: buildHero(sections, media, fallbackAboutHero, HERO_CTAS.about),
    aboutDoctor: sections.has("about_doctor") ? toAboutDoctorContent(sections.get("about_doctor")!, fallbackAboutDoctor, media) : null,
    certificatesIntro: sections.has("certificates_intro") ? toIntroContent(sections.get("certificates_intro")!, fallbackCertificatesIntro) : null,
    showStatistics: sections.has("statistics_intro"),
    careerIntro: sections.has("career_intro") ? toIntroContent(sections.get("career_intro")!, fallbackCareerIntro) : null,
    specialtiesIntro: sections.has("specialties_intro") ? toIntroContent(sections.get("specialties_intro")!, fallbackAboutSpecialtiesIntro) : null,
    reviewsIntro: sections.has("reviews_intro") ? toIntroContent(sections.get("reviews_intro")!, fallbackReviewsIntro) : null,
    doctorGalleryIntro: sections.has("doctor_gallery_intro")
      ? toIntroContent(sections.get("doctor_gallery_intro")!, fallbackDoctorGalleryIntro)
      : null,
    researchIntro: sections.has("research_intro") ? toIntroContent(sections.get("research_intro")!, fallbackResearchIntro) : null,
  };
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export interface ServicesSections {
  hero: PageHero;
  specialtiesIntro: IntroContent | null;
  conditionsIntro: IntroContent | null;
  servicesVideos: ServicesVideos | null;
}

export async function getServicesSections(): Promise<ServicesSections> {
  const result = await loadPageSections("services");
  if (result === "unavailable") {
    return {
      hero: { content: fallbackServicesHero, primaryCta: HERO_CTAS.services.primary, secondaryCta: HERO_CTAS.services.secondary },
      specialtiesIntro: fallbackServicesSpecialtiesIntro,
      conditionsIntro: fallbackServicesConditionsIntro,
      servicesVideos: fallbackServicesVideos,
    };
  }
  const { supabase, sections } = result;
  const media = await loadSectionMedia(supabase, sections);
  const videosSection = sections.get("services_videos");

  return {
    hero: buildHero(sections, media, fallbackServicesHero, HERO_CTAS.services),
    specialtiesIntro: sections.has("specialties_intro") ? toIntroContent(sections.get("specialties_intro")!, fallbackServicesSpecialtiesIntro) : null,
    conditionsIntro: sections.has("conditions_intro") ? toIntroContent(sections.get("conditions_intro")!, fallbackServicesConditionsIntro) : null,
    servicesVideos: videosSection ? await toServicesVideos(videosSection) : null,
  };
}

// ---------------------------------------------------------------------------
// Videos / Articles — hero only
// ---------------------------------------------------------------------------

export async function getVideosHero(): Promise<PageHero> {
  const result = await loadPageSections("videos");
  if (result === "unavailable") return { content: fallbackVideosHero, primaryCta: HERO_CTAS.videos.primary, secondaryCta: HERO_CTAS.videos.secondary };
  const { supabase, sections } = result;
  const media = await loadSectionMedia(supabase, sections);
  return buildHero(sections, media, fallbackVideosHero, HERO_CTAS.videos);
}

export async function getArticlesHero(): Promise<PageHero> {
  const result = await loadPageSections("articles");
  if (result === "unavailable") return { content: fallbackArticlesHero, primaryCta: HERO_CTAS.articles.primary, secondaryCta: HERO_CTAS.articles.secondary };
  const { supabase, sections } = result;
  const media = await loadSectionMedia(supabase, sections);
  return buildHero(sections, media, fallbackArticlesHero, HERO_CTAS.articles);
}

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

export interface ContactSections {
  hero: PageHero;
  contactIntro: IntroContent | null;
  contactCta: ContactCtaContent | null;
}

export async function getContactSections(): Promise<ContactSections> {
  const result = await loadPageSections("contact");
  if (result === "unavailable") {
    return {
      hero: { content: fallbackContactHero, primaryCta: HERO_CTAS.contact.primary, secondaryCta: HERO_CTAS.contact.secondary },
      contactIntro: fallbackContactIntro,
      contactCta: fallbackContactCta,
    };
  }
  const { supabase, sections } = result;
  const media = await loadSectionMedia(supabase, sections);

  return {
    hero: buildHero(sections, media, fallbackContactHero, HERO_CTAS.contact),
    contactIntro: sections.has("contact_intro") ? toIntroContent(sections.get("contact_intro")!, fallbackContactIntro) : null,
    contactCta: sections.has("contact_cta") ? toContactCtaContent(sections.get("contact_cta")!, fallbackContactCta, media) : null,
  };
}

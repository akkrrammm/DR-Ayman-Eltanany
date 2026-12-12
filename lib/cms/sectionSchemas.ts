export interface SectionFieldDef {
  path: string; // dot-path into content, e.g. "primaryCta.url" or "eyebrow" (bilingual root)
  label: string;
  /**
   * "video_ref" stores a `videos.id` (not a media id) — it renders as a
   * dropdown of existing Content → Videos rows rather than an upload
   * control, so a section can feature an EXISTING video without ever
   * duplicating it: uploading a new file for that video from Content →
   * Videos updates it everywhere it's referenced, including here.
   */
  type: "text" | "textarea" | "media" | "url" | "stringArray" | "video_ref";
  bilingual?: boolean; // true => actual paths are `${path}.en` / `${path}.ar`
  mediaCategory?: string;
  /**
   * Which Storage bucket a `type: "media"` field picks from — determines
   * both the file picker's file-type filter and which existing files show
   * in "choose existing" (see MediaPicker). Defaults to "media" (images).
   */
  mediaBucket?: "media" | "video-covers" | "videos" | "documents";
  help?: string;
  /** Heading the field is listed under in the editor. */
  group?: string;
}

const TEXT = "Text";
const BUTTONS = "Buttons";
const MEDIA = "Media";

const INTRO_FIELDS: SectionFieldDef[] = [
  { path: "eyebrow", label: "Eyebrow (small label above the heading)", type: "text", bilingual: true, group: TEXT },
  { path: "title", label: "Heading", type: "text", bilingual: true, group: TEXT },
  { path: "description", label: "Description", type: "textarea", bilingual: true, group: TEXT },
];

const HERO_FIELDS: SectionFieldDef[] = [
  { path: "image_id", label: "Hero Image", type: "media", mediaCategory: "doctor", mediaBucket: "media", group: MEDIA, help: "Wide photo, roughly 16:9, with the subject away from the text side." },
  { path: "image_rtl_id", label: "Hero Image for the Arabic layout (optional)", type: "media", mediaCategory: "doctor", mediaBucket: "media", group: MEDIA, help: "Arabic pages put the text on the right, so the person should be on the left of this photo. Empty = the same photo as English." },
  { path: "image_position", label: "Image Focal Point (optional)", type: "text", group: MEDIA, help: "CSS object-position of the English photo, e.g. \"69% 30%\", to keep the face in view on every screen. The Arabic photo uses the mirrored value." },
  { path: "primaryCta.url", label: "Primary Button Link", type: "url", group: BUTTONS, help: "A page path such as /contact, a full URL, a phone link such as tel:+201003006307, or a section anchor such as #clinics." },
  { path: "secondaryCta.url", label: "Secondary Button Link", type: "url", group: BUTTONS, help: "Same formats as the primary button." },
  { path: "eyebrow", label: "Eyebrow (small label above the heading)", type: "text", bilingual: true, group: TEXT },
  { path: "headline", label: "Heading", type: "text", bilingual: true, group: TEXT },
  { path: "headlineAccent", label: "Heading, second part (shown in the accent color)", type: "text", bilingual: true, group: TEXT },
  { path: "description", label: "Description", type: "textarea", bilingual: true, group: TEXT },
  { path: "primaryCta.label", label: "Primary Button Label", type: "text", bilingual: true, group: BUTTONS },
  { path: "secondaryCta.label", label: "Secondary Button Label", type: "text", bilingual: true, group: BUTTONS },
  { path: "image_alt", label: "Hero Image Alt Text", type: "text", bilingual: true, group: MEDIA, help: "Describes the photo for screen readers and search engines." },
];

const DOCTOR_INTRO_FIELDS: SectionFieldDef[] = [
  { path: "video_cover_media_id", label: "Video Cover (image)", type: "media", mediaCategory: "doctor", mediaBucket: "video-covers", group: MEDIA, help: "The still image shown before playing. Replacing it never touches the video." },
  { path: "video_media_id", label: "Actual Video (file)", type: "media", mediaCategory: "doctor", mediaBucket: "videos", group: MEDIA, help: "MP4, WebM or MOV, up to 500 MB. Replacing it never touches the cover." },
  { path: "video_url", label: "…or a YouTube / Vimeo link", type: "url", group: MEDIA, help: "Used only when no video file is uploaded. Leave both empty to show \"Full video coming soon.\"" },
  { path: "cta.url", label: "Button Link", type: "url", group: BUTTONS },
  { path: "eyebrow", label: "Eyebrow", type: "text", bilingual: true, group: TEXT },
  { path: "heading", label: "Heading", type: "text", bilingual: true, group: TEXT },
  { path: "paragraph", label: "Paragraph", type: "textarea", bilingual: true, group: TEXT },
  { path: "supporting", label: "Supporting Text", type: "textarea", bilingual: true, group: TEXT },
  { path: "cta.label", label: "Button Label", type: "text", bilingual: true, group: BUTTONS },
  { path: "video_alt", label: "Video Cover Alt Text", type: "text", bilingual: true, group: MEDIA },
];

const WHY_TRUST_FIELDS: SectionFieldDef[] = [
  { path: "portrait_media_id", label: "Doctor Portrait", type: "media", mediaCategory: "doctor", mediaBucket: "media", group: MEDIA, help: "Portrait photo, 3:4." },
  { path: "eyebrow", label: "Eyebrow", type: "text", bilingual: true, group: TEXT },
  { path: "heading", label: "Heading", type: "text", bilingual: true, group: TEXT },
  { path: "description", label: "Description", type: "textarea", bilingual: true, group: TEXT },
  { path: "portrait_alt", label: "Portrait Alt Text", type: "text", bilingual: true, group: MEDIA },
];

const ABOUT_DOCTOR_FIELDS: SectionFieldDef[] = [
  { path: "image_id", label: "Doctor Image", type: "media", mediaCategory: "doctor", mediaBucket: "media", group: MEDIA, help: "Portrait photo, 3:4." },
  { path: "cta.url", label: "Button Link", type: "url", group: BUTTONS },
  { path: "eyebrow", label: "Eyebrow", type: "text", bilingual: true, group: TEXT },
  { path: "heading", label: "Heading", type: "text", bilingual: true, group: TEXT },
  { path: "paragraphs", label: "Biography (one paragraph per line)", type: "stringArray", bilingual: true, group: TEXT },
  { path: "supportingStatement", label: "Supporting Statement (quote)", type: "textarea", bilingual: true, group: TEXT },
  { path: "cta.label", label: "Button Label", type: "text", bilingual: true, group: BUTTONS },
  { path: "image_alt", label: "Image Alt Text", type: "text", bilingual: true, group: MEDIA },
];

const CONTACT_INTRO_FIELDS: SectionFieldDef[] = [
  { path: "eyebrow", label: "Eyebrow", type: "text", bilingual: true, group: TEXT },
  { path: "heading", label: "Form Title", type: "text", bilingual: true, group: TEXT },
  { path: "description", label: "Form Description", type: "textarea", bilingual: true, group: TEXT },
];

const SERVICES_VIDEOS_FIELDS: SectionFieldDef[] = [
  { path: "video_1_id", label: "First Video", type: "video_ref", group: MEDIA },
  { path: "video_2_id", label: "Second Video", type: "video_ref", group: MEDIA },
  { path: "eyebrow", label: "Eyebrow", type: "text", bilingual: true, group: TEXT },
  { path: "title", label: "Heading", type: "text", bilingual: true, group: TEXT },
  { path: "description", label: "Description", type: "textarea", bilingual: true, group: TEXT },
];

const CONTACT_CTA_FIELDS: SectionFieldDef[] = [
  { path: "image_id", label: "Photo", type: "media", mediaCategory: "doctor", mediaBucket: "media", group: MEDIA, help: "Roughly 4:3." },
  { path: "eyebrow", label: "Eyebrow", type: "text", bilingual: true, group: TEXT },
  { path: "heading", label: "Heading", type: "text", bilingual: true, group: TEXT },
  { path: "lines", label: "Credential Lines (one per line)", type: "stringArray", bilingual: true, group: TEXT },
  { path: "button_label", label: "Call Button Label", type: "text", bilingual: true, group: BUTTONS },
  { path: "image_alt", label: "Photo Alt Text", type: "text", bilingual: true, group: MEDIA },
];

export const SECTION_SCHEMAS: Record<string, SectionFieldDef[]> = {
  hero: HERO_FIELDS,
  statistics_intro: [],
  doctor_intro: DOCTOR_INTRO_FIELDS,
  specialties_intro: INTRO_FIELDS,
  conditions_intro: INTRO_FIELDS,
  why_trust: WHY_TRUST_FIELDS,
  featured_videos_intro: INTRO_FIELDS,
  faq_intro: INTRO_FIELDS,
  featured_articles_intro: INTRO_FIELDS,
  clinics_intro: INTRO_FIELDS,
  about_doctor: ABOUT_DOCTOR_FIELDS,
  certificates_intro: INTRO_FIELDS,
  career_intro: INTRO_FIELDS,
  contact_intro: CONTACT_INTRO_FIELDS,
  services_videos: SERVICES_VIDEOS_FIELDS,
  reviews_intro: INTRO_FIELDS,
  doctor_gallery_intro: INTRO_FIELDS,
  research_intro: INTRO_FIELDS,
  contact_cta: CONTACT_CTA_FIELDS,
};

export const SECTION_LABELS: Record<string, string> = {
  hero: "Hero",
  statistics_intro: "Statistics",
  doctor_intro: "Doctor Introduction",
  specialties_intro: "Top Medical Specialties",
  conditions_intro: "What Are You Suffering From?",
  why_trust: "Why Choose Dr. Ayman El-Tanany?",
  featured_videos_intro: "Featured Videos",
  faq_intro: "FAQ",
  featured_articles_intro: "Featured Articles",
  clinics_intro: "Our Clinics",
  about_doctor: "About the Doctor",
  certificates_intro: "Certificates",
  career_intro: "Career Journey",
  contact_intro: "Location & Contact Form",
  services_videos: "Doctor Videos (2)",
  reviews_intro: "Patient Reviews",
  doctor_gallery_intro: "Doctor Photo Gallery",
  research_intro: "Research Papers",
  contact_cta: "Call-to-Action Card",
};

/** Per-page overrides, where a section type means something specific on that page. */
export const PAGE_SECTION_LABELS: Record<string, Record<string, string>> = {
  services: { specialties_intro: "All Services", conditions_intro: "Conditions We Treat" },
};

export const SECTION_NOTES: Record<string, string> = {
  hero: "Every page needs its hero, so it can't be hidden. The contact panel under it (phone, WhatsApp, social icons) is shared by every page: edit it once under Global Settings → Contact Information and Social Media.",
  statistics_intro: "This section has no text of its own. It shows the shared Statistics records (the same ones on Home and About). Use the toggle to show or hide it on this page.",
  why_trust: "The points listed in this section are edited below, in the same place.",
  featured_videos_intro: "Shows the videos marked Featured, in Video Library order.",
  featured_articles_intro: "Shows the published articles marked Featured, newest first.",
  faq_intro: "Shows every visible FAQ, in order.",
  clinics_intro: "Shows every visible clinic location with its map link — or, while a clinic has no map link, the booking numbers from Global Settings → Contact Information.",
  certificates_intro: "Hidden automatically while there are no visible certificates.",
  services_videos: "Pick any two existing videos. To change a video's file, cover or title, edit it in Content → Videos — it updates everywhere it appears.",
  reviews_intro: "Hidden automatically while there are no visible reviews.",
  doctor_gallery_intro: "Hidden automatically while there are no visible photos.",
  research_intro: "Hidden automatically while there are no visible papers.",
  contact_cta: "The phone number itself comes from Global Settings → Contact Information; only the button's label is set here.",
  contact_intro: "The clinic cards come from Content → Clinic Locations; the form's fields, messages and WhatsApp template from Global Settings → Contact Form.",
};

/** Sections that show shared records: a link to where those records are edited. */
export const SECTION_COLLECTIONS: Record<string, { label: string; href: string; featuredOnly?: boolean }> = {
  statistics_intro: { label: "Edit the statistics", href: "/admin/content/statistics" },
  specialties_intro: { label: "Edit the services", href: "/admin/content/services" },
  conditions_intro: { label: "Edit the conditions", href: "/admin/content/conditions" },
  featured_videos_intro: { label: "Edit the videos", href: "/admin/content/videos" },
  faq_intro: { label: "Edit the FAQs", href: "/admin/content/faqs" },
  featured_articles_intro: { label: "Edit the articles", href: "/admin/content/articles" },
  clinics_intro: { label: "Edit the clinic locations", href: "/admin/content/locations" },
  certificates_intro: { label: "Edit the certificates", href: "/admin/content/certificates" },
  career_intro: { label: "Edit the career journey", href: "/admin/content/career" },
  reviews_intro: { label: "Edit the reviews", href: "/admin/content/reviews" },
  doctor_gallery_intro: { label: "Edit the photos", href: "/admin/content/doctor-gallery" },
  research_intro: { label: "Edit the research papers", href: "/admin/content/research" },
  contact_intro: { label: "Edit the clinic locations", href: "/admin/content/locations" },
};

/** Which records a specialties/conditions section shows on each page. */
export function selectionNote(pageSlug: string, sectionType: string): string | null {
  if (sectionType === "specialties_intro") return pageSlug === "services" ? "Shows every visible service." : "Shows the services marked Featured.";
  if (sectionType === "conditions_intro") return pageSlug === "services" ? "Shows every visible condition." : "Shows the conditions marked Featured.";
  if (sectionType === "certificates_intro") return "Shows every visible certificate, in order.";
  if (sectionType === "career_intro") return "Shows every visible career item, in order.";
  return null;
}

/** Sections that can't be hidden, because the page doesn't work without them. */
export const ALWAYS_VISIBLE = new Set(["hero"]);

/** Every media field path across all section types (used to load previews). */
export const SECTION_MEDIA_PATHS = [...new Set(Object.values(SECTION_SCHEMAS).flat().filter((f) => f.type === "media").map((f) => f.path))];

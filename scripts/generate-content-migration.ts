/**
 * Writes supabase/migrations/0021_content.sql from the bundled /data copy,
 * so the CMS is seeded with exactly the content the site shows without it.
 *
 *   npx -y tsx scripts/generate-content-migration.ts
 *
 * Re-run it after changing the /data files, before the migration has been
 * applied to a real project. Once applied, edit the content in the CMS.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { siteContent, clinicPhones } from "@/data/site";
import { heroContent } from "@/data/hero";
import { doctorIntroContent } from "@/data/doctorIntro";
import { doctorBioContent } from "@/data/doctor";
import { trustContent, trustPoints } from "@/data/trustPoints";
import { statsContent } from "@/data/stats";
import { careerIntro, careerMilestones } from "@/data/career";
import { certificatesIntro } from "@/data/certificates";
import { faqIntro, faqItems } from "@/data/faq";
import { finalCtaButtons, finalCtaContent } from "@/data/cta";
import { contactFormContent, whatsappTemplate } from "@/data/contactForm";
import { contactInfo, contactLocations } from "@/data/contact";
import { specialtiesIntro, specialtySeeds } from "@/data/specialties";
import { conditionsIntro, conditionSeeds } from "@/data/conditions";
import { careCta, careLinks, featuredConditionSlugs } from "@/data/care";
import { articleSeeds, articlesIntro } from "@/data/articles";
import { videos, videosIntro } from "@/data/videos";
import { contactCallCard, heroCtas, pageHeroes, sectionIntros } from "@/data/pages";
import { linesToDoc } from "@/lib/content";
import { PAGE_SEO_FALLBACK } from "@/lib/seo";
import { UI_LABEL_DEFAULTS } from "@/lib/uiLabels";
import type { Localized } from "@/lib/types";

// Run from the project root (see the usage line above).
const ROOT = process.cwd();
const out: string[] = [];
const emit = (...lines: string[]) => out.push(...lines);

// --- SQL literals ------------------------------------------------------------
const q = (value: string | null | undefined) => (value === null || value === undefined ? "null" : `'${value.replaceAll("'", "''")}'`);
const arr = (values: readonly string[]) => (values.length ? `array[${values.map(q).join(", ")}]::text[]` : `'{}'::text[]`);
const json = (value: unknown) => `${q(JSON.stringify(value))}::jsonb`;
const bool = (value: boolean) => (value ? "true" : "false");
const pad = (n: number) => String(n).padStart(12, "0");
const uuid = (prefix: string, n: number) => `'${prefix}-0000-0000-0000-${pad(n)}'`;

// --- Fixed ids (see 0012_seed_data.sql) --------------------------------------
const PAGE = { home: 1, about: 2, services: 3, videos: 4, articles: 5, contact: 6 } as const;
const pageId = (page: keyof typeof PAGE) => uuid("10000000", PAGE[page]);
const serviceId = (index: number) => uuid("30000000", index + 1);
const conditionId = (index: number) => uuid("31000000", index + 1);
const careerId = (index: number) => uuid("33000000", index + 1);
const videoId = (index: number) => uuid("34000000", index + 1);
const articleId = (index: number) => uuid("35000000", index + 1);
const trustId = (index: number) => uuid("36000000", index + 1);

/** Bundled image path → media row id. New illustrations get rows of their own below. */
const NEW_MEDIA: { id: number; path: string; category: "services" | "conditions"; alt: Localized }[] = [
  { id: 70, path: "/images/specialties/specialty-orthopedic-placeholder.svg", category: "services", alt: { en: "Musculoskeletal conditions illustration", ar: "رسم توضيحي لأمراض الجهاز العضلي الهيكلي" } },
  { id: 71, path: "/images/specialties/specialty-spine-placeholder.svg", category: "services", alt: { en: "Spine surgery illustration of the vertebrae", ar: "رسم توضيحي لفقرات العمود الفقري" } },
  { id: 72, path: "/images/specialties/specialty-fracture-placeholder.svg", category: "services", alt: { en: "Orthopedic surgery illustration of a bone", ar: "رسم توضيحي لعظمة يرمز لجراحة العظام" } },
  { id: 73, path: "/images/specialties/specialty-consultation-placeholder.svg", category: "services", alt: { en: "Orthopedic consultation and treatment plan illustration", ar: "رسم توضيحي لاستشارة العظام وخطة العلاج" } },
  { id: 74, path: "/images/conditions/condition-hip-placeholder.svg", category: "conditions", alt: { en: "Hip pain illustration", ar: "رسم توضيحي لألم الحوض" } },
  { id: 75, path: "/images/conditions/condition-disc-placeholder.svg", category: "conditions", alt: { en: "Slipped disc illustration", ar: "رسم توضيحي للانزلاق الغضروفي" } },
];
const MEDIA_BY_PATH = new Map<string, string>([
  ["/images/specialties/specialty-joint-placeholder.svg", uuid("20000000", 13)],
  ["/images/specialties/specialty-sports-placeholder.svg", uuid("20000000", 14)],
  ["/images/conditions/condition-knee-placeholder.svg", uuid("20000000", 20)],
  ["/images/conditions/condition-back-placeholder.svg", uuid("20000000", 21)],
  ["/images/conditions/condition-shoulder-placeholder.svg", uuid("20000000", 22)],
  ["/images/conditions/condition-neck-placeholder.svg", uuid("20000000", 23)],
  ["/images/conditions/condition-joint-placeholder.svg", uuid("20000000", 24)],
  ["/images/conditions/condition-sports-placeholder.svg", uuid("20000000", 25)],
  ...NEW_MEDIA.map((m) => [m.path, uuid("20000000", m.id)] as [string, string]),
]);
/** The seeded video covers, in the seed's order (0012 / 0019). */
const VIDEO_COVER_IDS = [40, 41, 42, 43, 44, 45, 46, 47, 48, 57, 58];

function mediaId(path: string): string {
  const id = MEDIA_BY_PATH.get(path);
  if (!id) throw new Error(`No media row for ${path}`);
  return id;
}

const L = (value: Localized) => ({ en: value.en, ar: value.ar });
const cta = (c: { label: Localized; url: string }) => ({ label: L(c.label), url: c.url });

function updateSection(page: keyof typeof PAGE, sectionType: string, content: Record<string, unknown>) {
  emit(`update public.page_sections set content = content || ${json(content)}`, `where page_id = ${pageId(page)} and section_type = ${q(sectionType)};`);
}

function intro(value: { eyebrow: Localized; title: Localized; description: Localized }, titleKey: "title" | "heading" = "title") {
  return { eyebrow: L(value.eyebrow), [titleKey]: L(value.title), description: L(value.description) };
}

function heroSection(page: keyof typeof heroCtas, hero: { eyebrow: Localized; headline: Localized; headlineAccent: Localized; description: Localized }) {
  return {
    eyebrow: L(hero.eyebrow),
    headline: L(hero.headline),
    headlineAccent: L(hero.headlineAccent),
    description: L(hero.description),
    primaryCta: cta(heroCtas[page].primary),
    secondaryCta: cta(heroCtas[page].secondary),
    image_alt: { en: "Dr. Ayman El-Tanany, consultant orthopedic surgeon", ar: "د. أيمن الطناني، استشاري جراحة العظام" },
  };
}

// ============================================================================
emit(
  "-- ============================================================================",
  "-- 0021: The website's content — written for the verified facts",
  "-- ============================================================================",
  "-- GENERATED by scripts/generate-content-migration.ts from the /data files, so",
  "-- the CMS starts with exactly the copy the site shows without it. Edit the",
  "-- content in the CMS after this has run (or edit /data and regenerate before).",
  "--",
  "-- Verified facts only: consultant orthopedic surgeon; orthopedic, joint and",
  "-- spine surgery, sports injuries and musculoskeletal conditions; 30 years of",
  "-- experience; approximately 6,500 operations; Kasr Al Ainy Faculty of",
  "-- Medicine, Cairo University; clinics in Madinaty and in Shibin El Qanater,",
  "-- Qalyubia; phones 01003006307 and 01223406728. Nothing else is stated as a",
  "-- fact: no street addresses, hours, map links, email, certificates, reviews,",
  "-- awards or procedures beyond these. Placeholder rows those would fill are",
  "-- hidden instead (see CONTENT-NEEDED.md).",
  "--",
  "-- Schema: two optional columns only — a second phone number and an Arabic",
  "-- career year. Everything else is content.",
  "",
  "begin;",
  "",
);

// --- Schema additions ---------------------------------------------------------
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Schema: a second booking number; the career year in Arabic",
  "-- ---------------------------------------------------------------------------",
  "alter table public.contact_settings",
  "  add column if not exists phone_2_display text,",
  "  add column if not exists phone_2_href text;",
  "comment on column public.contact_settings.phone_2_display is 'Optional second booking number, as shown. Empty hides it everywhere.';",
  "comment on column public.contact_settings.phone_2_href is 'tel: link of the second booking number, e.g. tel:+201223406728.';",
  "",
  "alter table public.career_items add column if not exists year_ar text;",
  "comment on column public.career_items.year_ar is 'The year / stage label on the Arabic site; empty = the same as year.';",
  "",
  "comment on column public.contact_form_settings.whatsapp_template_en is",
  "  'Plain-text template with {{name}} {{phone}} {{clinic}} {{contactMethod}} {{date}} {{message}} placeholders, substituted client-side before opening wa.me.';",
  "",
);

// --- Media ------------------------------------------------------------------------
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Media: card illustrations for the new topics (bundled with the site)",
  "-- ---------------------------------------------------------------------------",
  "insert into public.media (id, external_url, file_name, mime_type, kind, category, alt_text_en, alt_text_ar, width, height) values",
  NEW_MEDIA.map(
    (m) =>
      `  (${uuid("20000000", m.id)}, ${q(m.path)}, ${q(m.path.split("/").pop()!)}, 'image/svg+xml', 'image', '${m.category}', ${q(m.alt.en)}, ${q(m.alt.ar)}, 800, 640)`,
  ).join(",\n"),
  "on conflict (id) do nothing;",
  "",
);

// --- Global settings -----------------------------------------------------------
const [phone1, phone2] = clinicPhones;
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Global settings",
  "-- ---------------------------------------------------------------------------",
  "update public.site_settings set",
  `  org_name_en = ${q(siteContent.brand.nameLocalized.en)}, org_name_ar = ${q(siteContent.brand.nameLocalized.ar)},`,
  `  doctor_credentials_en = ${q(siteContent.brand.credentials.en)}, doctor_credentials_ar = ${q(siteContent.brand.credentials.ar)},`,
  `  default_meta_description_en = ${q(siteContent.seo.defaultDescription.en)},`,
  `  default_meta_description_ar = ${q(siteContent.seo.defaultDescription.ar)}`,
  "where id;",
  "",
  "update public.navbar_settings set",
  `  appointment_label_en = ${q(siteContent.actions.bookAppointment.en)}, appointment_label_ar = ${q(siteContent.actions.bookAppointment.ar)}, appointment_url = '/contact'`,
  "where id;",
  "",
  "update public.footer_settings set",
  `  description_en = ${q(siteContent.footer.tagline.en)}, description_ar = ${q(siteContent.footer.tagline.ar)},`,
  `  copyright_en = ${q(siteContent.footer.rights.en)}, copyright_ar = ${q(siteContent.footer.rights.ar)}`,
  "where id;",
  "",
  "update public.cta_settings set",
  `  heading_en = ${q(finalCtaContent.title.en)}, heading_ar = ${q(finalCtaContent.title.ar)},`,
  `  description_en = ${q(finalCtaContent.description.en)}, description_ar = ${q(finalCtaContent.description.ar)},`,
  `  primary_label_en = ${q(finalCtaButtons.primary.label.en)}, primary_label_ar = ${q(finalCtaButtons.primary.label.ar)}, primary_url = ${q(finalCtaButtons.primary.url)},`,
  `  secondary_label_en = ${q(finalCtaButtons.secondary.label.en)}, secondary_label_ar = ${q(finalCtaButtons.secondary.label.ar)}, secondary_url = ${q(finalCtaButtons.secondary.url)},`,
  "  is_visible = true",
  "where id;",
  "",
  "-- Verified numbers only. Email and general booking hours are not provided yet:",
  "-- left empty, which hides them on the site.",
  "update public.contact_settings set",
  `  phone_display = ${q(phone1.display)}, phone_href = ${q(phone1.href)},`,
  `  phone_2_display = ${q(phone2.display)}, phone_2_href = ${q(phone2.href)},`,
  `  whatsapp_number = ${q(contactInfo.whatsappHref.replace(/\D/g, ""))}, -- TO CONFIRM: receives WhatsApp`,
  "  email = '', working_hours_en = null, working_hours_ar = null",
  "where id;",
  "",
);

const fieldLabels = {
  fullName: { label: L(contactFormContent.fields.fullName.label), placeholder: L(contactFormContent.fields.fullName.placeholder), required: true },
  phone: { label: L(contactFormContent.fields.phone.label), placeholder: L(contactFormContent.fields.phone.placeholder), required: true },
  preferredClinic: { label: L(contactFormContent.fields.preferredClinic.label), required: false },
  preferredContact: { label: L(contactFormContent.fields.preferredContact.label), required: false },
  preferredDate: { label: L(contactFormContent.fields.preferredDate.label), required: false },
  message: { label: L(contactFormContent.fields.message.label), placeholder: L(contactFormContent.fields.message.placeholder), required: false },
};
emit(
  "update public.contact_form_settings set",
  `  field_labels = ${json(fieldLabels)},`,
  `  success_message_en = ${q(contactFormContent.success.description.en)}, success_message_ar = ${q(contactFormContent.success.description.ar)},`,
  `  error_message_en = ${q(contactFormContent.validation.fixErrors.en)}, error_message_ar = ${q(contactFormContent.validation.fixErrors.ar)},`,
  `  whatsapp_template_en = ${q(whatsappTemplate.en)}, whatsapp_template_ar = ${q(whatsappTemplate.ar)}`,
  "where id;",
  "",
  "-- The two clinics: town only until street addresses, hours and map links are",
  "-- confirmed. Without a map link the card offers the booking numbers.",
);
contactLocations.forEach((location, index) => {
  emit(
    "insert into public.contact_locations (id, name_en, name_ar, address_en, address_ar, hours_en, hours_ar, map_url, display_order, is_active)",
    `values (${uuid("42000000", index + 1)}, ${q(location.name.en)}, ${q(location.name.ar)}, ${q(location.address.en)}, ${q(location.address.ar)}, null, null, '', ${index + 1}, true)`,
    "on conflict (id) do update set name_en = excluded.name_en, name_ar = excluded.name_ar, address_en = excluded.address_en,",
    "  address_ar = excluded.address_ar, hours_en = null, hours_ar = null, map_url = '', display_order = excluded.display_order, is_active = true;",
  );
});
emit(
  "",
  "-- Social links: only the verified phone and WhatsApp; no social accounts were provided.",
  `update public.social_links set label_en = 'Call', label_ar = 'اتصال', value = ${q(phone1.href)}, is_active = true where id = ${uuid("41000000", 1)};`,
  `update public.social_links set label_en = 'WhatsApp', label_ar = 'واتساب', value = ${q(contactInfo.whatsappHref)}, is_active = true where id = ${uuid("41000000", 2)};`,
  `update public.social_links set is_active = false where id in (${uuid("41000000", 3)}, ${uuid("41000000", 4)});`,
  "",
);

// --- Buttons & Labels ------------------------------------------------------------
const CHANGED_LABELS = [
  "view_all_services",
  "explore_all_conditions",
  "key_benefits",
  "treatment_info",
  "additional_info",
  "related_services",
  "back_to_services",
  "booking_times",
  "form_invalid_phone",
  "footer_follow",
] as const;
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Buttons & Labels",
  "-- ---------------------------------------------------------------------------",
  ...CHANGED_LABELS.map(
    (key) => `update public.ui_labels set value_en = ${q(UI_LABEL_DEFAULTS[key].en)}, value_ar = ${q(UI_LABEL_DEFAULTS[key].ar)} where key = '${key}';`,
  ),
  "update public.ui_labels set description = 'Heading of the short list in service pop-ups and pages' where key = 'key_benefits';",
  "update public.ui_labels set description = 'Heading of the second paragraph block in service and condition pop-ups' where key = 'treatment_info';",
  "update public.ui_labels set description = 'Heading of the last paragraph block in service and condition pop-ups' where key = 'additional_info';",
  "insert into public.ui_labels (key, group_name, description, value_en, value_ar, display_order) values",
  `  ('symptoms_heading', 'Pop-ups & detail pages', 'Heading of the short list in condition pop-ups and pages', ${q(UI_LABEL_DEFAULTS.symptoms_heading.en)}, ${q(UI_LABEL_DEFAULTS.symptoms_heading.ar)}, 115)`,
  "on conflict (key) do nothing;",
  "",
);

// --- Pages -------------------------------------------------------------------------
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Pages: hero and section copy (images and focal points are kept)",
  "-- ---------------------------------------------------------------------------",
);
updateSection("home", "hero", heroSection("home", heroContent));
updateSection("home", "doctor_intro", {
  eyebrow: L(doctorIntroContent.eyebrow),
  heading: L(doctorIntroContent.title),
  paragraph: L(doctorIntroContent.paragraph),
  supporting: L(doctorIntroContent.supporting),
  cta: { label: L(doctorIntroContent.cta.label), url: `/${doctorIntroContent.cta.path}` },
  video_alt: L(doctorIntroContent.video.poster.alt),
});
updateSection("home", "specialties_intro", intro(specialtiesIntro));
updateSection("home", "conditions_intro", intro(conditionsIntro));
updateSection("home", "why_trust", {
  eyebrow: L(trustContent.eyebrow),
  heading: L(trustContent.title),
  description: L(trustContent.description),
  portrait_alt: L(trustContent.portrait.alt),
});
updateSection("home", "featured_videos_intro", intro(videosIntro));
updateSection("home", "faq_intro", intro(faqIntro));
updateSection("home", "featured_articles_intro", intro(articlesIntro));
emit(
  "insert into public.page_sections (page_id, section_type, display_order, is_visible, content)",
  `values (${pageId("home")}, 'clinics_intro', 10, true, ${json(intro(sectionIntros.homeClinics))})`,
  "on conflict (page_id, section_type) do nothing;",
  "",
);
updateSection("about", "hero", heroSection("about", pageHeroes.about));
updateSection("about", "about_doctor", {
  eyebrow: L(doctorBioContent.eyebrow),
  heading: L(doctorBioContent.title),
  paragraphs: { en: doctorBioContent.paragraphs.en, ar: doctorBioContent.paragraphs.ar },
  supportingStatement: L(doctorBioContent.supportingStatement),
  cta: cta(heroCtas.about.primary),
  image_alt: L(doctorBioContent.image.alt),
});
updateSection("about", "certificates_intro", intro(certificatesIntro));
updateSection("about", "career_intro", intro(careerIntro));
updateSection("about", "specialties_intro", intro(sectionIntros.aboutSpecialties));
updateSection("about", "reviews_intro", intro(sectionIntros.reviews));
updateSection("about", "doctor_gallery_intro", intro(sectionIntros.gallery));
updateSection("about", "research_intro", intro(sectionIntros.research));
emit("");
updateSection("services", "hero", heroSection("services", pageHeroes.services));
updateSection("services", "specialties_intro", intro(sectionIntros.servicesSpecialties));
updateSection("services", "conditions_intro", intro(sectionIntros.servicesConditions));
updateSection("services", "services_videos", {
  ...intro(sectionIntros.servicesVideos),
  video_1_id: videoId(videos.length - 2).replaceAll("'", ""),
  video_2_id: videoId(videos.length - 1).replaceAll("'", ""),
});
updateSection("videos", "hero", heroSection("videos", pageHeroes.videos));
updateSection("articles", "hero", heroSection("articles", pageHeroes.articles));
emit("");
updateSection("contact", "hero", heroSection("contact", pageHeroes.contact));
updateSection("contact", "contact_cta", {
  eyebrow: L(contactCallCard.eyebrow),
  heading: L(contactCallCard.heading),
  lines: { en: contactCallCard.lines.en, ar: contactCallCard.lines.ar },
  button_label: L(contactCallCard.buttonLabel),
  image_alt: { en: "Dr. Ayman El-Tanany, consultant orthopedic surgeon", ar: "د. أيمن الطناني، استشاري جراحة العظام" },
});
updateSection("contact", "contact_intro", intro(sectionIntros.contactForm, "heading"));
emit("");

emit(
  "-- ---------------------------------------------------------------------------",
  "-- Page SEO",
  "-- ---------------------------------------------------------------------------",
);
const PAGE_PATHS: Record<keyof typeof PAGE, keyof typeof PAGE_SEO_FALLBACK> = {
  home: "",
  about: "about",
  services: "services",
  videos: "videos",
  articles: "articles",
  contact: "contact",
};
for (const page of Object.keys(PAGE) as (keyof typeof PAGE)[]) {
  const seo = PAGE_SEO_FALLBACK[PAGE_PATHS[page]];
  emit(
    "insert into public.page_seo (page_id, seo_title_en, seo_title_ar, meta_description_en, meta_description_ar)",
    `values (${pageId(page)}, ${q(seo.title.en)}, ${q(seo.title.ar)}, ${q(seo.description.en)}, ${q(seo.description.ar)})`,
    "on conflict (page_id) do update set seo_title_en = excluded.seo_title_en, seo_title_ar = excluded.seo_title_ar,",
    "  meta_description_en = excluded.meta_description_en, meta_description_ar = excluded.meta_description_ar;",
  );
}
emit("");

// --- Services and conditions ---------------------------------------------------------
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Services (the verified areas of practice) and conditions",
  "-- ---------------------------------------------------------------------------",
  "-- Slugs change with the new topics, so the old ones are cleared first.",
  "delete from public.service_condition_links;",
  `update public.services set slug = 'old-' || id where slug not like 'old-%';`,
  `update public.conditions set slug = 'old-' || id where slug not like 'old-%';`,
  "",
);

type Seed = (typeof specialtySeeds)[number];
function careUpsert(table: "services" | "conditions", id: string, seed: Seed, order: number, featured: boolean) {
  emit(
    `insert into public.${table} (id, slug, icon, title_en, title_ar, short_description_en, short_description_ar,`,
    "  full_description_en, full_description_ar, benefits_en, benefits_ar, treatment_info_en, treatment_info_ar,",
    "  additional_info_en, additional_info_ar, image_id, image_alt_en, image_alt_ar, cta_label_en, cta_label_ar, cta_url,",
    "  display_order, is_active, is_featured)",
    `values (${id}, ${q(seed.slug)}, ${q(seed.icon)}, ${q(seed.title.en)}, ${q(seed.title.ar)},`,
    `  ${q(seed.description.en)}, ${q(seed.description.ar)},`,
    `  ${arr(seed.details.en)},`,
    `  ${arr(seed.details.ar)},`,
    `  ${arr(seed.benefits.en)},`,
    `  ${arr(seed.benefits.ar)},`,
    `  ${arr(seed.treatment.en)},`,
    `  ${arr(seed.treatment.ar)},`,
    `  ${arr(seed.additional.en)},`,
    `  ${arr(seed.additional.ar)},`,
    `  ${mediaId(seed.image.src)}, ${q(seed.image.alt.en)}, ${q(seed.image.alt.ar)},`,
    `  ${q(careCta.label.en)}, ${q(careCta.label.ar)}, ${q(careCta.url)}, ${order}, true, ${bool(featured)})`,
    "on conflict (id) do update set",
    "  slug = excluded.slug, icon = excluded.icon, title_en = excluded.title_en, title_ar = excluded.title_ar,",
    "  short_description_en = excluded.short_description_en, short_description_ar = excluded.short_description_ar,",
    "  full_description_en = excluded.full_description_en, full_description_ar = excluded.full_description_ar,",
    "  benefits_en = excluded.benefits_en, benefits_ar = excluded.benefits_ar,",
    "  treatment_info_en = excluded.treatment_info_en, treatment_info_ar = excluded.treatment_info_ar,",
    "  additional_info_en = excluded.additional_info_en, additional_info_ar = excluded.additional_info_ar,",
    "  image_id = excluded.image_id, image_alt_en = excluded.image_alt_en, image_alt_ar = excluded.image_alt_ar,",
    "  cta_label_en = excluded.cta_label_en, cta_label_ar = excluded.cta_label_ar, cta_url = excluded.cta_url,",
    "  display_order = excluded.display_order, is_active = true, is_featured = excluded.is_featured;",
  );
  const seoTable = table === "services" ? "service_seo" : "condition_seo";
  const fk = table === "services" ? "service_id" : "condition_id";
  const seo = seed.seo ?? { title: seed.title, description: seed.description };
  emit(
    `insert into public.${seoTable} (${fk}, seo_title_en, seo_title_ar, meta_description_en, meta_description_ar)`,
    `values (${id}, ${q(seo.title.en)}, ${q(seo.title.ar)}, ${q(seo.description.en)}, ${q(seo.description.ar)})`,
    `on conflict (${fk}) do update set seo_title_en = excluded.seo_title_en, seo_title_ar = excluded.seo_title_ar,`,
    "  meta_description_en = excluded.meta_description_en, meta_description_ar = excluded.meta_description_ar;",
    "",
  );
}
specialtySeeds.forEach((seed, index) => careUpsert("services", serviceId(index), seed, index + 1, true));
conditionSeeds.forEach((seed, index) =>
  careUpsert("conditions", conditionId(index), seed, index + 1, featuredConditionSlugs.includes(seed.slug)),
);
emit(
  "-- Any older seed rows beyond these stay in the CMS, hidden.",
  `update public.services set is_active = false where slug like 'old-%';`,
  `update public.conditions set is_active = false where slug like 'old-%';`,
  "",
  "insert into public.service_condition_links (service_id, condition_id) values",
  Object.entries(careLinks)
    .flatMap(([serviceSlug, conditionSlugs]) => {
      const s = specialtySeeds.findIndex((seed) => seed.slug === serviceSlug);
      return conditionSlugs.map((slug) => `  (${serviceId(s)}, ${conditionId(conditionSeeds.findIndex((seed) => seed.slug === slug))})`);
    })
    .join(",\n"),
  "on conflict do nothing;",
  "",
);

// --- Statistics, trust points, career, certificates, FAQs -------------------------------
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Statistics (verified figures), trust points, career, certificates",
  "-- ---------------------------------------------------------------------------",
);
statsContent.forEach((stat, index) => {
  emit(
    `update public.statistics set icon = ${q(stat.icon)}, value = ${stat.value}, prefix = ${q(stat.prefix)}, suffix = ${q(stat.suffix)},`,
    `  label_en = ${q(stat.label.en)}, label_ar = ${q(stat.label.ar)}, description_en = ${q(stat.description.en)}, description_ar = ${q(stat.description.ar)}, is_active = true`,
    `where display_order = ${index + 1};`,
  );
});
emit("");
trustPoints.forEach((point, index) => {
  emit(
    "insert into public.trust_points (id, icon, title_en, title_ar, description_en, description_ar, display_order, is_active)",
    `values (${trustId(index)}, ${q(point.icon)}, ${q(point.title.en)}, ${q(point.title.ar)}, ${q(point.description.en)}, ${q(point.description.ar)}, ${index + 1}, true)`,
    "on conflict (id) do update set icon = excluded.icon, title_en = excluded.title_en, title_ar = excluded.title_ar,",
    "  description_en = excluded.description_en, description_ar = excluded.description_ar, display_order = excluded.display_order, is_active = true;",
  );
});
emit("");
careerMilestones.forEach((milestone, index) => {
  emit(
    "insert into public.career_items (id, year, year_ar, icon, position_en, position_ar, institution_en, institution_ar, description_en, description_ar, display_order, is_active)",
    `values (${careerId(index)}, ${q(milestone.year.en)}, ${q(milestone.year.ar)}, ${q(milestone.icon)}, ${q(milestone.title.en)}, ${q(milestone.title.ar)},`,
    `  ${q(milestone.institution.en)}, ${q(milestone.institution.ar)}, ${q(milestone.description.en)}, ${q(milestone.description.ar)}, ${index + 1}, true)`,
    "on conflict (id) do update set year = excluded.year, year_ar = excluded.year_ar, icon = excluded.icon,",
    "  position_en = excluded.position_en, position_ar = excluded.position_ar, institution_en = excluded.institution_en,",
    "  institution_ar = excluded.institution_ar, description_en = excluded.description_en, description_ar = excluded.description_ar,",
    "  display_order = excluded.display_order, is_active = true;",
  );
});
emit(
  `update public.career_items set is_active = false where position_en like '[%';`,
  "",
  "-- No certificate has been verified yet: the placeholders are hidden, which",
  "-- hides the About page's section until real ones are added.",
  `update public.certificates set is_active = false where title_en like '[%';`,
  "",
);

// FAQs: the seed questions (read from 0012) are replaced; anything else is kept.
const seedSql = readFileSync(join(ROOT, "supabase/migrations/0012_seed_data.sql"), "utf8");
const faqBlock = seedSql.slice(seedSql.indexOf("insert into public.faqs"));
const seedQuestions = [...faqBlock.slice(0, faqBlock.indexOf(";\n")).matchAll(/^\('((?:[^']|'')*)'/gm)].map((m) => m[1].replaceAll("''", "'"));
if (seedQuestions.length === 0) throw new Error("Could not read the seed FAQs from 0012_seed_data.sql");
emit(
  "-- ---------------------------------------------------------------------------",
  "-- FAQs: the seed questions are replaced",
  "-- ---------------------------------------------------------------------------",
  `delete from public.faqs where question_en in (${seedQuestions.map(q).join(", ")}) or question_en like '[%';`,
  "insert into public.faqs (question_en, question_ar, answer_en, answer_ar, display_order, is_active) values",
  faqItems
    .map((faq, index) => `  (${q(faq.question.en)}, ${q(faq.question.ar)},\n   ${q(faq.answer.en)},\n   ${q(faq.answer.ar)}, ${index + 1}, true)`)
    .join(",\n") + ";",
  "",
);

// --- Videos ------------------------------------------------------------------------------
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Videos: the planned topics (each shows \"Full video coming soon.\" until a",
  "-- file or YouTube link is added)",
  "-- ---------------------------------------------------------------------------",
  `update public.videos set slug = 'old-' || id where slug not like 'old-%';`,
);
videos.forEach((video, index) => {
  emit(
    "insert into public.videos (id, slug, title_en, title_ar, description_en, description_ar, category_en, category_ar,",
    "  cover_media_id, cover_alt_en, cover_alt_ar, duration_label, display_order, is_active, is_featured, published_at)",
    `values (${videoId(index)}, ${q(video.slug)}, ${q(video.title.en)}, ${q(video.title.ar)},`,
    `  ${q(video.description.en)}, ${q(video.description.ar)}, ${q(video.category.en)}, ${q(video.category.ar)},`,
    `  ${uuid("20000000", VIDEO_COVER_IDS[index])}, ${q(video.thumbnail.alt.en)}, ${q(video.thumbnail.alt.ar)}, null, ${index + 1}, true, ${bool(video.featured)}, ${q(video.publishedAt)})`,
    "on conflict (id) do update set slug = excluded.slug, title_en = excluded.title_en, title_ar = excluded.title_ar,",
    "  description_en = excluded.description_en, description_ar = excluded.description_ar,",
    "  category_en = excluded.category_en, category_ar = excluded.category_ar,",
    "  cover_alt_en = excluded.cover_alt_en, cover_alt_ar = excluded.cover_alt_ar,",
    "  display_order = excluded.display_order, is_active = true, is_featured = excluded.is_featured, published_at = excluded.published_at;",
  );
});
emit(`update public.videos set is_active = false where slug like 'old-%';`, "");

// --- Articles ----------------------------------------------------------------------------
emit(
  "-- ---------------------------------------------------------------------------",
  "-- Articles (patient education; to be reviewed by the doctor)",
  "-- ---------------------------------------------------------------------------",
  `update public.articles set slug = 'old-' || id where slug not like 'old-%';`,
);
articleSeeds.forEach((article, index) => {
  emit(
    "insert into public.articles (id, slug, title_en, title_ar, excerpt_en, excerpt_ar, content_en, content_ar, image_id, image_alt_en, image_alt_ar,",
    "  category_en, category_ar, read_time_minutes, status, is_featured, display_order, published_at)",
    `values (${articleId(index)}, ${q(article.slug)}, ${q(article.title.en)}, ${q(article.title.ar)},`,
    `  ${q(article.excerpt.en)}, ${q(article.excerpt.ar)},`,
    `  ${json(linesToDoc(article.content.en))},`,
    `  ${json(linesToDoc(article.content.ar))},`,
    `  ${mediaId(article.image.src)}, ${q(article.image.alt.en)}, ${q(article.image.alt.ar)}, ${q(article.category.en)}, ${q(article.category.ar)},`,
    `  ${article.readTimeMinutes}, 'published', ${bool(article.featured)}, ${index + 1}, ${q(article.date)})`,
    "on conflict (id) do update set slug = excluded.slug, title_en = excluded.title_en, title_ar = excluded.title_ar,",
    "  excerpt_en = excluded.excerpt_en, excerpt_ar = excluded.excerpt_ar, content_en = excluded.content_en, content_ar = excluded.content_ar,",
    "  image_id = excluded.image_id, image_alt_en = excluded.image_alt_en, image_alt_ar = excluded.image_alt_ar,",
    "  category_en = excluded.category_en, category_ar = excluded.category_ar, read_time_minutes = excluded.read_time_minutes,",
    "  status = 'published', is_featured = excluded.is_featured, display_order = excluded.display_order, published_at = excluded.published_at;",
  );
  const seo = article.seo ?? { title: article.title, description: article.excerpt };
  emit(
    "insert into public.article_seo (article_id, seo_title_en, seo_title_ar, meta_description_en, meta_description_ar)",
    `values (${articleId(index)}, ${q(seo.title.en)}, ${q(seo.title.ar)}, ${q(seo.description.en)}, ${q(seo.description.ar)})`,
    "on conflict (article_id) do update set seo_title_en = excluded.seo_title_en, seo_title_ar = excluded.seo_title_ar,",
    "  meta_description_en = excluded.meta_description_en, meta_description_ar = excluded.meta_description_ar;",
    "",
  );
});
emit(`update public.articles set status = 'archived' where slug like 'old-%';`, "", "commit;", "");

const target = join(ROOT, "supabase/migrations/0021_content.sql");
writeFileSync(target, out.join("\n"));
console.log(`wrote ${target} (${out.length} lines)`);

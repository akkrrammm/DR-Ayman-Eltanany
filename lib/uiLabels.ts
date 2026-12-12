import type { Localized } from "@/lib/types";

/**
 * Small shared interface text — button and link labels, form messages,
 * accessible names. Edited in the CMS under Global Settings → Buttons &
 * Labels (the `ui_labels` table, seeded with these values by
 * supabase/migrations/0019_cms_completion.sql and 0021_content.sql). These defaults are used
 * only when the CMS is unavailable or a key is missing.
 *
 * Plain data, no "server-only": client components read it too.
 */
export const UI_LABEL_DEFAULTS = {
  learn_more: { en: "Learn More", ar: "اعرف المزيد" },
  read_more: { en: "Read More", ar: "اقرأ المزيد" },
  read_article: { en: "Read Article", ar: "اقرأ المقال" },
  view_all_services: { en: "View All Specialties", ar: "كل التخصصات" },
  explore_all_conditions: { en: "Explore All Conditions", ar: "كل الحالات" },
  view_all_videos: { en: "View All Videos", ar: "عرض كل الفيديوهات" },
  view_all_articles: { en: "View All Articles", ar: "عرض كل المقالات" },
  call_us_now: { en: "Call us now", ar: "اتصل بنا الآن" },
  /** Services: the heading of the short list in the pop-up. */
  key_benefits: { en: "What It Covers", ar: "يشمل" },
  /** Conditions: the heading of the short list in the pop-up. */
  symptoms_heading: { en: "Common Symptoms", ar: "الأعراض الشائعة" },
  treatment_info: { en: "Diagnosis & Treatment", ar: "التشخيص والعلاج" },
  additional_info: { en: "When to See a Specialist", ar: "إمتى تكشف عند متخصص" },
  related_conditions: { en: "Related Conditions", ar: "حالات ذات صلة" },
  related_services: { en: "Related Specialties", ar: "تخصصات ذات صلة" },
  min_read: { en: "min read", ar: "دقائق قراءة" },
  video_coming_soon: { en: "Full video coming soon.", ar: "الفيديو الكامل قريبًا." },
  close: { en: "Close", ar: "إغلاق" },
  back_to_services: { en: "Back to Specialties & Conditions", ar: "العودة للتخصصات والحالات" },
  back_to_articles: { en: "Back to Articles", ar: "العودة إلى المقالات" },
  booking_times: { en: "Booking hours", ar: "مواعيد الحجز" },
  open_in_maps: { en: "Open in Maps", ar: "افتح في الخرائط" },
  reach_us_directly: { en: "Or reach us directly", ar: "أو تواصل معنا مباشرة" },
  form_submit: { en: "Send via WhatsApp", ar: "إرسال عبر واتساب" },
  form_success_title: { en: "Ready to Send", ar: "جاهز للإرسال" },
  form_required: { en: "This field is required.", ar: "هذا الحقل مطلوب." },
  form_invalid_phone: { en: "Please enter a valid phone number.", ar: "من فضلك اكتب رقم موبايل صحيح." },
  contact_method_phone: { en: "Phone Call", ar: "مكالمة هاتفية" },
  contact_method_whatsapp: { en: "WhatsApp", ar: "واتساب" },
  contact_method_email: { en: "Email", ar: "البريد الإلكتروني" },
  footer_quick_links: { en: "Quick Links", ar: "روابط سريعة" },
  footer_contact: { en: "Get in Touch", ar: "تواصل معنا" },
  footer_follow: { en: "Call or WhatsApp", ar: "اتصال أو واتساب" },
  download_pdf: { en: "Download PDF", ar: "تحميل الملف" },
  view_published_paper: { en: "View Published Paper", ar: "عرض البحث المنشور" },
  previous_certificate: { en: "Previous certificate", ar: "الشهادة السابقة" },
  next_certificate: { en: "Next certificate", ar: "الشهادة التالية" },
  previous_photo: { en: "Previous photo", ar: "الصورة السابقة" },
  next_photo: { en: "Next photo", ar: "الصورة التالية" },
  skip_to_content: { en: "Skip to content", ar: "تخطَّ إلى المحتوى" },
  menu: { en: "Menu", ar: "القائمة" },
  play_video: { en: "Play video", ar: "تشغيل الفيديو" },
} as const satisfies Record<string, Localized>;

export type UiLabelKey = keyof typeof UI_LABEL_DEFAULTS;
export type UiLabels = Record<UiLabelKey, Localized>;

export function isUiLabelKey(key: string): key is UiLabelKey {
  return Object.prototype.hasOwnProperty.call(UI_LABEL_DEFAULTS, key);
}

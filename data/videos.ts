import type { Localized, MediaImage } from "@/lib/types";

export const videosIntro = {
  eyebrow: { en: "Watch & Learn", ar: "شاهد وتعرف" } satisfies Localized,
  title: { en: "Explore Our Specialties Up Close", ar: "تعرّف على تخصصاتنا عن قرب" } satisfies Localized,
  description: {
    en: "Simple Explanations of Key Orthopedic Topics with Dr. Ayman El-Tanany",
    ar: "شرح مبسط لأهم موضوعات العظام والمفاصل مع د. أيمن الطناني",
  } satisfies Localized,
};

export interface VideoItem {
  id: string;
  slug: string;
  title: Localized;
  description: Localized;
  thumbnail: MediaImage;
  /**
   * Playable video file. Empty until Dr. Ayman El-Tanany's real footage is
   * available, which makes the modal show its "Full video coming soon." state —
   * swap this one string per video, nothing else changes.
   */
  src: string;
  /** A YouTube/Vimeo embed URL, played in an iframe instead of `src`. */
  externalUrl?: string;
  /** mm:ss shown on the card; "--:--" until the real video exists. */
  duration: string;
  category: Localized;
  /** Selects which videos surface in the Home page's Featured Videos section. */
  featured: boolean;
  publishedAt: string;
}

const NO_FILE_YET = "";
const NO_DURATION_YET = "--:--";

/**
 * The single source of truth for all videos. The /videos page lists
 * everything here; the Home page simply filters `featured === true`.
 *
 * NOT PROVIDED YET: no real videos exist. The topics below are suggestions to
 * record against, not published films — see CONTENT-NEEDED.md.
 */
export const videos: VideoItem[] = [
  {
    id: "video-01",
    slug: "understanding-knee-replacement",
    title: {
      en: "Understanding Knee Replacement Surgery",
      ar: "فهم عملية استبدال مفصل الركبة",
    },
    description: {
      en: "What to expect before, during and after a knee replacement.",
      ar: "ما يجب توقعه قبل وأثناء وبعد عملية استبدال الركبة.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-01.svg",
      alt: { en: "Knee replacement video thumbnail", ar: "صورة مصغرة لفيديو استبدال الركبة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Joint Replacement", ar: "استبدال المفاصل" },
    featured: true,
    publishedAt: "2026-02-10",
  },
  {
    id: "video-02",
    slug: "recovering-from-sports-injuries",
    title: {
      en: "Recovering from Common Sports Injuries",
      ar: "التعافي من الإصابات الرياضية الشائعة",
    },
    description: {
      en: "A practical look at rehabilitation timelines for ligament and tendon injuries.",
      ar: "نظرة عملية على الجداول الزمنية للتعافي من إصابات الأربطة والأوتار.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-02.svg",
      alt: { en: "Sports injury recovery video thumbnail", ar: "صورة مصغرة لفيديو التعافي من الإصابات الرياضية" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Sports Injuries", ar: "إصابات الملاعب" },
    featured: true,
    publishedAt: "2026-01-22",
  },
  {
    id: "video-03",
    slug: "arthroscopy-explained",
    title: {
      en: "Arthroscopic Surgery, Explained Simply",
      ar: "جراحة المناظير ببساطة",
    },
    description: {
      en: "How keyhole surgery reduces recovery time compared to open procedures.",
      ar: "كيف تقلل جراحة المناظير من مدة التعافي مقارنة بالجراحة المفتوحة.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-03.svg",
      alt: { en: "Arthroscopic surgery video thumbnail", ar: "صورة مصغرة لفيديو جراحة المناظير" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Arthroscopic Surgery", ar: "جراحة المناظير" },
    featured: true,
    publishedAt: "2025-12-18",
  },
  {
    id: "video-04",
    slug: "living-with-hip-arthritis",
    title: {
      en: "Living with Hip Arthritis",
      ar: "التعايش مع التهاب مفصل الحوض",
    },
    description: {
      en: "Non-surgical strategies and knowing when it's time to consider surgery.",
      ar: "استراتيجيات غير جراحية ومتى يكون الوقت مناسبًا للتفكير في الجراحة.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-01.svg",
      alt: { en: "Hip arthritis video thumbnail", ar: "صورة مصغرة لفيديو التهاب مفصل الحوض" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Hip Surgery", ar: "جراحة الحوض" },
    featured: false,
    publishedAt: "2025-11-05",
  },
  {
    id: "video-05",
    slug: "shoulder-rotator-cuff",
    title: {
      en: "Rotator Cuff Injuries: Causes & Care",
      ar: "إصابات الكفة المدورة: الأسباب والعلاج",
    },
    description: {
      en: "Identifying early symptoms and treatment options for shoulder tears.",
      ar: "التعرف على الأعراض المبكرة وخيارات العلاج لتمزقات الكتف.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-02.svg",
      alt: { en: "Rotator cuff video thumbnail", ar: "صورة مصغرة لفيديو الكفة المدورة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Shoulder Surgery", ar: "جراحة الكتف" },
    featured: false,
    publishedAt: "2025-10-14",
  },
  {
    id: "video-06",
    slug: "post-surgery-physiotherapy",
    title: {
      en: "The Role of Physiotherapy After Surgery",
      ar: "دور العلاج الطبيعي بعد الجراحة",
    },
    description: {
      en: "Why structured rehabilitation is essential to a full, lasting recovery.",
      ar: "لماذا يُعد التأهيل المنظم أساسيًا لتعافٍ كامل ودائم.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-03.svg",
      alt: { en: "Physiotherapy video thumbnail", ar: "صورة مصغرة لفيديو العلاج الطبيعي" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Recovery", ar: "التعافي" },
    featured: false,
    publishedAt: "2025-09-29",
  },
  {
    id: "video-07",
    slug: "neck-pain-when-to-worry",
    title: {
      en: "Neck Pain: When Should You Worry?",
      ar: "ألم الرقبة: متى يجب أن تقلق؟",
    },
    description: {
      en: "Telling ordinary stiffness apart from nerve-related neck pain that needs evaluation.",
      ar: "التمييز بين التيبس العادي وألم الرقبة المرتبط بالأعصاب الذي يحتاج تقييمًا طبيًا.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-07.svg",
      alt: { en: "Neck pain video thumbnail", ar: "صورة مصغرة لفيديو ألم الرقبة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Neck Pain", ar: "ألم الرقبة" },
    featured: false,
    publishedAt: "2025-08-14",
  },
  {
    id: "video-08",
    slug: "understanding-back-pain",
    title: {
      en: "Understanding Chronic Back Pain",
      ar: "فهم ألم الظهر المزمن",
    },
    description: {
      en: "Common causes of persistent back pain and a realistic path toward relief.",
      ar: "الأسباب الشائعة لألم الظهر المستمر ومسار واقعي نحو التخفيف منه.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-08.svg",
      alt: { en: "Chronic back pain video thumbnail", ar: "صورة مصغرة لفيديو ألم الظهر المزمن" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Back Pain", ar: "ألم الظهر" },
    featured: false,
    publishedAt: "2025-07-22",
  },
  {
    id: "video-09",
    slug: "what-to-expect-before-surgery",
    title: {
      en: "What to Expect Before Any Orthopedic Surgery",
      ar: "ما الذي يجب توقعه قبل أي جراحة عظام",
    },
    description: {
      en: "A walkthrough of the consultation, imaging and preparation steps before an operation.",
      ar: "جولة توضيحية حول الاستشارة والأشعة وخطوات التحضير قبل العملية.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-09.svg",
      alt: { en: "Pre-surgery preparation video thumbnail", ar: "صورة مصغرة لفيديو التحضير قبل الجراحة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Patient Guide", ar: "دليل المريض" },
    featured: false,
    publishedAt: "2025-06-30",
  },
  // The last two are the doctor's own films: they close the library, join the
  // Home page's featured row and fill the Services page's "Meet the doctor"
  // section (see fallbackServicesVideos in lib/cms/publicSections.ts).
  {
    id: "video-10",
    slug: "meet-the-doctor",
    title: {
      en: "[Doctor introduction video]",
      ar: "[فيديو تعريفي بالدكتور]",
    },
    description: {
      en: "[Video and description to be provided]",
      ar: "[الفيديو والوصف قيد الإضافة]",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-07.svg",
      alt: { en: "Doctor introduction video thumbnail", ar: "صورة مصغرة للفيديو التعريفي بالدكتور" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "Dr. Ayman El-Tanany", ar: "د. أيمن الطناني" },
    featured: true,
    publishedAt: "2025-05-30",
  },
  {
    id: "video-11",
    slug: "inside-the-clinic",
    title: {
      en: "[Clinic or surgical care video]",
      ar: "[فيديو عن العيادة أو الرعاية الجراحية]",
    },
    description: {
      en: "[Video and description to be provided]",
      ar: "[الفيديو والوصف قيد الإضافة]",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-08.svg",
      alt: { en: "Clinic video thumbnail", ar: "صورة مصغرة لفيديو العيادة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: { en: "The Clinic", ar: "العيادة" },
    featured: true,
    publishedAt: "2025-04-30",
  },
];

export const featuredVideos = videos.filter((video) => video.featured);

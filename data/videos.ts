import type { Localized, MediaImage } from "@/lib/types";

export const videosIntro = {
  eyebrow: { en: "Watch & Learn", ar: "شاهد واتعلّم" } satisfies Localized,
  title: { en: "Short Videos on Bone and Joint Health", ar: "فيديوهات قصيرة عن صحة العظام والمفاصل" } satisfies Localized,
  description: {
    en: "Clear explanations of common orthopedic problems, their treatment and recovery, from Dr. Ayman El-Tanany's clinic.",
    ar: "شرح واضح لأشهر مشكلات العظام والمفاصل وعلاجها والتعافي منها، من عيادة د. أيمن الطناني.",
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
/** Empty until the real video exists: the duration chip is hidden rather than showing a placeholder. */
const NO_DURATION_YET = "";

const CATEGORY = {
  knee: { en: "Knee Health", ar: "صحة الركبة" },
  spine: { en: "Back & Spine", ar: "الظهر والعمود الفقري" },
  sports: { en: "Sports Injuries", ar: "إصابات الملاعب" },
  joints: { en: "Joint Health", ar: "صحة المفاصل" },
  guide: { en: "Patient Guide", ar: "دليل المريض" },
  doctor: { en: "Dr. Ayman El-Tanany", ar: "د. أيمن الطناني" },
  clinic: { en: "The Clinic", ar: "العيادة" },
} satisfies Record<string, Localized>;

/**
 * The single source of truth for all videos. The /videos page lists
 * everything here; the Home page simply filters `featured === true`.
 *
 * NOT PROVIDED YET: no real videos exist. These are the planned topics, each
 * showing "Full video coming soon." until its file or YouTube link is added
 * in the CMS (Content → Videos) — see CONTENT-NEEDED.md.
 */
export const videos: VideoItem[] = [
  {
    id: "video-01",
    slug: "knee-pain-explained",
    title: { en: "Knee Pain Explained: Common Causes", ar: "ألم الركبة: أشهر الأسباب" },
    description: {
      en: "Why the knee hurts — from cartilage wear to meniscus and ligament injuries — and the signs that need a specialist.",
      ar: "ليه الركبة بتوجع، من خشونة الغضروف لإصابات الغضروف الهلالي والأربطة، والعلامات اللي محتاجة متخصص.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-01.svg",
      alt: { en: "Knee pain video thumbnail", ar: "صورة مصغرة لفيديو ألم الركبة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.knee,
    featured: true,
    publishedAt: "2026-12-05",
  },
  {
    id: "video-02",
    slug: "sports-injuries-first-steps",
    title: { en: "Sports Injuries: What to Do in the First Days", ar: "إصابات الملاعب: تعمل إيه في الأيام الأولى" },
    description: {
      en: "First steps after a sprain or twist, the warning signs of a ligament injury, and a safe return to sport.",
      ar: "أول خطوات بعد الالتواء أو الإصابة، وعلامات إصابة الأربطة، وإزاي ترجع للرياضة بأمان.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-02.svg",
      alt: { en: "Sports injuries video thumbnail", ar: "صورة مصغرة لفيديو إصابات الملاعب" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.sports,
    featured: true,
    publishedAt: "2026-11-28",
  },
  {
    id: "video-03",
    slug: "slipped-disc-and-sciatica",
    title: { en: "Slipped Disc and Sciatica: Your Treatment Options", ar: "الغضروف وعرق النسا: خيارات العلاج" },
    description: {
      en: "What a slipped disc is, why most cases improve without surgery, and when an operation is considered.",
      ar: "يعني إيه انزلاق غضروفي، وليه أغلب الحالات بتتحسن من غير جراحة، وإمتى العملية بتتطرح.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-03.svg",
      alt: { en: "Slipped disc video thumbnail", ar: "صورة مصغرة لفيديو الغضروف" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.spine,
    featured: true,
    publishedAt: "2026-11-21",
  },
  {
    id: "video-04",
    slug: "hip-pain-causes",
    title: { en: "Hip Pain: Is It the Joint?", ar: "ألم الحوض: هل المشكلة في المفصل؟" },
    description: {
      en: "Groin, outer hip or buttock pain — what each can mean, and how hip problems are diagnosed.",
      ar: "ألم الأُربية أو جنب الحوض أو المقعدة: كل واحد ممكن يعني إيه، وإزاي مشكلات الحوض بتتشخص.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-01.svg",
      alt: { en: "Hip pain video thumbnail", ar: "صورة مصغرة لفيديو ألم الحوض" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.joints,
    featured: false,
    publishedAt: "2026-11-14",
  },
  {
    id: "video-05",
    slug: "shoulder-pain-and-stiffness",
    title: { en: "Shoulder Pain and Stiffness", ar: "ألم الكتف وتيبّسه" },
    description: {
      en: "Common causes of shoulder pain, from tendon problems to a frozen shoulder, and how they are treated.",
      ar: "أشهر أسباب ألم الكتف، من مشكلات الأوتار لتجمد الكتف، وإزاي بتتعالج.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-02.svg",
      alt: { en: "Shoulder pain video thumbnail", ar: "صورة مصغرة لفيديو ألم الكتف" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.joints,
    featured: false,
    publishedAt: "2026-11-07",
  },
  {
    id: "video-06",
    slug: "exercises-for-knee-osteoarthritis",
    title: { en: "Everyday Steps for Knee Osteoarthritis", ar: "خطوات يومية لخشونة الركبة" },
    description: {
      en: "Weight, movement and muscle strength: practical steps that ease knee osteoarthritis pain.",
      ar: "الوزن والحركة وقوة العضلات: خطوات عملية بتقلل ألم خشونة الركبة.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-03.svg",
      alt: { en: "Knee osteoarthritis video thumbnail", ar: "صورة مصغرة لفيديو خشونة الركبة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.joints,
    featured: false,
    publishedAt: "2026-10-31",
  },
  {
    id: "video-07",
    slug: "neck-pain-when-to-worry",
    title: { en: "Neck Pain: When Should You Worry?", ar: "ألم الرقبة: إمتى تقلق؟" },
    description: {
      en: "Posture, strain and disc problems — and the neck pain symptoms that need a specialist's attention.",
      ar: "القعدة والمجهود ومشكلات الغضروف، وأعراض ألم الرقبة اللي محتاجة متخصص.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-07.svg",
      alt: { en: "Neck pain video thumbnail", ar: "صورة مصغرة لفيديو ألم الرقبة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.spine,
    featured: false,
    publishedAt: "2026-10-24",
  },
  {
    id: "video-08",
    slug: "understanding-back-pain",
    title: { en: "Understanding Lower Back Pain", ar: "افهم ألم أسفل الظهر" },
    description: {
      en: "Why lower back pain happens, what helps it settle and the red flags that need urgent care.",
      ar: "ليه بيحصل ألم أسفل الظهر، وإيه اللي بيساعده يهدى، وعلامات الخطر اللي محتاجة كشف عاجل.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-08.svg",
      alt: { en: "Back pain video thumbnail", ar: "صورة مصغرة لفيديو ألم الظهر" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.spine,
    featured: false,
    publishedAt: "2026-10-17",
  },
  {
    id: "video-09",
    slug: "preparing-for-your-orthopedic-visit",
    title: { en: "Preparing for Your Orthopedic Visit", ar: "قبل كشف العظام" },
    description: {
      en: "What to bring, how to describe your symptoms and the questions worth asking at your consultation.",
      ar: "تجيب معاك إيه، وإزاي توصف الأعراض، والأسئلة اللي تستاهل تسألها في الكشف.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-09.svg",
      alt: { en: "Orthopedic visit video thumbnail", ar: "صورة مصغرة لفيديو كشف العظام" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.guide,
    featured: false,
    publishedAt: "2026-10-10",
  },
  // The last two are the doctor's own films: they close the library, join the
  // Home page's featured row and fill the Services page's "Meet the doctor"
  // section (see fallbackServicesVideos in lib/cms/publicSections.ts).
  {
    id: "video-10",
    slug: "meet-the-doctor",
    title: { en: "Meet Dr. Ayman El-Tanany", ar: "تعرّف على د. أيمن الطناني" },
    description: {
      en: "Consultant orthopedic surgeon, Kasr Al Ainy graduate, with 30 years of experience — and his approach to patient care.",
      ar: "استشاري جراحة العظام وخريج قصر العيني بخبرة ٣٠ عامًا، وأسلوبه في رعاية المرضى.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-07.svg",
      alt: { en: "Dr. Ayman El-Tanany introduction video thumbnail", ar: "صورة مصغرة للفيديو التعريفي بد. أيمن الطناني" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.doctor,
    featured: true,
    publishedAt: "2026-10-03",
  },
  {
    id: "video-11",
    slug: "your-visit-to-the-clinic",
    title: { en: "Your Visit to the Clinic", ar: "زيارتك للعيادة" },
    description: {
      en: "What to expect when you visit the clinic in Madinaty or Shibin El Qanater, from booking to your treatment plan.",
      ar: "تتوقع إيه لما تزور العيادة في مدينتي أو شبين القناطر، من الحجز لحد خطة العلاج.",
    },
    thumbnail: {
      src: "/images/videos/video-placeholder-08.svg",
      alt: { en: "Clinic visit video thumbnail", ar: "صورة مصغرة لفيديو زيارة العيادة" },
    },
    src: NO_FILE_YET,
    duration: NO_DURATION_YET,
    category: CATEGORY.clinic,
    featured: true,
    publishedAt: "2026-09-26",
  },
];

export const featuredVideos = videos.filter((video) => video.featured);

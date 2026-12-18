import type { Localized } from "@/lib/types";

/**
 * Page copy not covered by another /data file: each page's hero text and
 * buttons, and the headings of sections that show shared records. The same
 * values seed the CMS (Pages → each page) — see
 * supabase/migrations/0021_content.sql, generated from these files.
 */

export interface HeroCopy {
  eyebrow: Localized;
  headline: Localized;
  headlineAccent: Localized;
  description: Localized;
}

export interface CtaCopy {
  label: Localized;
  /** A page path ("/contact"), a full URL, or a tel: link. */
  url: string;
}

export interface IntroCopy {
  eyebrow: Localized;
  title: Localized;
  description: Localized;
}

const BOOK: CtaCopy = { label: { en: "Book an Appointment", ar: "احجز موعدك" }, url: "/contact" };
const CALL: CtaCopy = { label: { en: "Call the Clinic", ar: "اتصل بالعيادة" }, url: "tel:+201003006307" };
const SPECIALTIES: CtaCopy = { label: { en: "Explore Specialties", ar: "تعرّف على التخصصات" }, url: "/services" };

/** Hero buttons per page (the home hero's text lives in data/hero.ts). */
export const heroCtas: Record<"home" | "about" | "services" | "videos" | "articles" | "contact", { primary: CtaCopy; secondary: CtaCopy }> = {
  home: { primary: BOOK, secondary: SPECIALTIES },
  about: { primary: BOOK, secondary: CALL },
  services: { primary: BOOK, secondary: CALL },
  videos: { primary: BOOK, secondary: SPECIALTIES },
  articles: { primary: BOOK, secondary: SPECIALTIES },
  // The Contact hero shows only its second button.
  contact: { primary: BOOK, secondary: { label: { en: "Find Your Nearest Clinic", ar: "اعرف أقرب عيادة لك" }, url: "#clinics" } },
};

export const pageHeroes: Record<"about" | "services" | "videos" | "articles" | "contact", HeroCopy> = {
  about: {
    eyebrow: { en: "About the Doctor", ar: "عن الطبيب" },
    headline: { en: "25 Years of Orthopedic Surgery,", ar: "٢٥ عامًا في جراحة العظام" },
    headlineAccent: { en: "Built on Careful Diagnosis", ar: "أساسها التشخيص الدقيق" },
    description: {
      en: "A Kasr Al Ainy graduate and consultant orthopedic surgeon with 25 years of experience and more than 15,000 successful operations, caring for joints, the spine, fractures and sports injuries.",
      ar: "خريج طب قصر العيني واستشاري جراحة العظام، بخبرة ٢٥ عامًا وأكثر من ١٥ ألف عملية ناجحة، في علاج المفاصل والعمود الفقري والكسور وإصابات الملاعب.",
    },
  },
  services: {
    eyebrow: { en: "Specialties & Conditions", ar: "التخصصات والحالات" },
    headline: { en: "Orthopedic Care", ar: "رعاية متكاملة للعظام" },
    headlineAccent: { en: "from Diagnosis to Recovery", ar: "من التشخيص حتى التعافي" },
    description: {
      en: "Care for bones, joints, the spine and sports injuries — with non-surgical treatment first whenever it can work, and surgery when it is truly needed.",
      ar: "علاج العظام والمفاصل والعمود الفقري وإصابات الملاعب، مع البدء بالعلاج غير الجراحي كلما كان مناسبًا، والجراحة لما تكون فعلًا ضرورية.",
    },
  },
  videos: {
    eyebrow: { en: "Video Library", ar: "مكتبة الفيديو" },
    headline: { en: "Understand Your Bones and Joints", ar: "افهم عظامك ومفاصلك" },
    headlineAccent: { en: "in a Few Minutes", ar: "في دقائق" },
    description: {
      en: "Short, clear explanations of common orthopedic problems, treatment options and recovery, from Dr. Ayman El-Tanany.",
      ar: "شروحات قصيرة وواضحة لأشهر مشكلات العظام والمفاصل، وخيارات العلاج، والتعافي، مع د. أيمن الطناني.",
    },
  },
  articles: {
    eyebrow: { en: "Patient Guides", ar: "دليل المريض" },
    headline: { en: "Reliable Answers About", ar: "معلومات موثوقة عن" },
    headlineAccent: { en: "Bones, Joints and the Spine", ar: "العظام والمفاصل والعمود الفقري" },
    description: {
      en: "Practical articles on knee pain, back and disc problems, sports injuries and joint health — what causes them, and when to see a specialist.",
      ar: "مقالات عملية عن ألم الركبة ومشكلات الظهر والغضروف وإصابات الملاعب وصحة المفاصل: أسبابها، وإمتى تحتاج تكشف عند متخصص.",
    },
  },
  contact: {
    eyebrow: { en: "Book an Appointment", ar: "احجز موعدك" },
    headline: { en: "Book Your Visit", ar: "احجز زيارتك" },
    headlineAccent: { en: "in Madinaty", ar: "في مدينتي" },
    description: {
      en: "Call 0100 300 6307 or 0122 340 6728, or send a booking request on WhatsApp. Choose the clinic that is closest to you.",
      ar: "اتصل على 01003006307 أو 01223406728، أو ابعت طلب الحجز على واتساب، واختار العيادة الأقرب ليك.",
    },
  },
};

/** Section headings that differ per page, for sections showing shared records. */
export const sectionIntros = {
  aboutSpecialties: {
    eyebrow: { en: "Areas of Expertise", ar: "مجالات التخصص" },
    title: { en: "What Dr. Ayman Treats", ar: "مجالات علاج د. أيمن" },
    description: {
      en: "Spinal fixation, long bone fracture fixation, orthopedic, joint and spine surgery, sports injuries and musculoskeletal conditions — each starting with an accurate diagnosis.",
      ar: "تثبيت العمود الفقري، وتثبيت كسور العظام الطويلة، وجراحة العظام والمفاصل والعمود الفقري، وإصابات الملاعب، وأمراض الجهاز العضلي الهيكلي؛ وكلها تبدأ بتشخيص دقيق.",
    },
  },
  servicesSpecialties: {
    eyebrow: { en: "Specialties", ar: "التخصصات" },
    title: { en: "Our Orthopedic Specialties", ar: "تخصصاتنا في جراحة العظام" },
    description: {
      en: "Tap a specialty to see the conditions it covers, how they are diagnosed and treated, and when to book a consultation.",
      ar: "اضغط على أي تخصص لتعرف الحالات اللي بيشملها، وإزاي بيتم تشخيصها وعلاجها، وإمتى تحجز استشارة.",
    },
  },
  servicesConditions: {
    eyebrow: { en: "Conditions We Treat", ar: "حالات نعالجها" },
    title: { en: "Find Your Condition", ar: "اعرف حالتك" },
    description: {
      en: "Common symptoms, how each condition is diagnosed, the treatment options and the signs that mean you should see a specialist.",
      ar: "الأعراض الشائعة، وطريقة التشخيص، وخيارات العلاج، والعلامات اللي معناها إنك محتاج تكشف عند متخصص.",
    },
  },
  servicesVideos: {
    eyebrow: { en: "Watch & Learn", ar: "شاهد وتعرّف" },
    title: { en: "Meet Dr. Ayman El-Tanany", ar: "تعرّف على د. أيمن الطناني" },
    description: {
      en: "A closer look at the doctor and the care behind every treatment plan.",
      ar: "لمحة أقرب عن الطبيب والرعاية وراء كل خطة علاج.",
    },
  },
  homeClinics: {
    eyebrow: { en: "Our Clinics", ar: "عياداتنا" },
    title: { en: "Two Clinics in Madinaty", ar: "عيادتان في مدينتي" },
    description: {
      en: "Dr. Ayman El-Tanany sees patients at All Seasons Park and at Medical Center 1 in Madinaty. Call either number to book at the clinic that suits you.",
      ar: "يستقبل د. أيمن الطناني المرضى في أول سيزونز بارك وفي المركز الطبي 1 بمدينتي. اتصل على أي رقم واحجز في العيادة الأنسب ليك.",
    },
  },
  contactForm: {
    eyebrow: { en: "Visit or Message Us", ar: "زورنا أو راسلنا" },
    title: { en: "Our Clinics & Booking Request", ar: "عياداتنا وطلب الحجز" },
    description: {
      en: "Call either clinic directly, or fill in the form to send your booking request on WhatsApp.",
      ar: "اتصل بالعيادة مباشرة، أو املأ النموذج علشان تبعت طلب الحجز على واتساب.",
    },
  },
  reviews: {
    eyebrow: { en: "Patient Stories", ar: "آراء المرضى" },
    title: { en: "What Patients Say", ar: "ماذا يقول المرضى" },
    description: {
      en: "Experiences shared by Dr. Ayman El-Tanany's patients, published with their consent.",
      ar: "تجارب شاركها مرضى د. أيمن الطناني، ومنشورة بموافقتهم.",
    },
  },
  gallery: {
    eyebrow: { en: "In Pictures", ar: "بالصور" },
    title: { en: "Moments from the Clinic", ar: "لقطات من العيادة" },
    description: {
      en: "A look at Dr. Ayman El-Tanany's work and clinics.",
      ar: "نظرة على عمل د. أيمن الطناني وعياداته.",
    },
  },
  research: {
    eyebrow: { en: "Publications", ar: "الأبحاث المنشورة" },
    title: { en: "Scientific Publications", ar: "الأبحاث العلمية" },
    description: {
      en: "Research published by Dr. Ayman El-Tanany.",
      ar: "أبحاث نشرها د. أيمن الطناني.",
    },
  },
} satisfies Record<string, IntroCopy>;

/** Contact page: the call card at the top. */
export const contactCallCard = {
  eyebrow: { en: "Call to Book", ar: "اتصل واحجز" } satisfies Localized,
  heading: { en: "Speak with the Clinic Directly", ar: "كلّم العيادة مباشرة" } satisfies Localized,
  lines: {
    en: ["Consultant Orthopedic Surgeon", "25 years of experience, more than 15,000 successful operations", "Two clinics in Madinaty"],
    ar: ["استشاري جراحة العظام", "خبرة ٢٥ عامًا وأكثر من ١٥ ألف عملية ناجحة", "عيادتان في مدينتي"],
  } satisfies Localized<string[]>,
  buttonLabel: { en: "Call Now", ar: "اتصل الآن" } satisfies Localized,
};

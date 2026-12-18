import type { Localized, MediaVideo } from "@/lib/types";

export interface DoctorIntroContent {
  eyebrow: Localized;
  title: Localized;
  paragraph: Localized;
  supporting: Localized;
  cta: { label: Localized; path: string };
  video: MediaVideo;
}

/**
 * The text beside the introduction video is, at the doctor's team's request,
 * the same wording as on Dr. Islam Mousa's site — only the name and the years
 * of experience (25) are Dr. Ayman El-Tanany's.
 */
export const doctorIntroContent: DoctorIntroContent = {
  eyebrow: { en: "Meet Your Surgeon", ar: "تعرف على طبيبك" },
  title: {
    en: "A Surgeon Focused on Your Full Recovery",
    ar: "جراح يركز على تعافيك الكامل",
  },
  paragraph: {
    en: "With 25 years dedicated to orthopedic and joint replacement surgery, Dr. Ayman El-Tanany has built a practice on precision, evidence-based technique and genuine care for every patient's story.",
    ar: "بخبرة تمتد ٢٥ عامًا في جراحة العظام واستبدال المفاصل، بنى د. أيمن الطناني ممارسة طبية قائمة على الدقة والأسلوب العلمي والاهتمام الحقيقي بقصة كل مريض.",
  },
  supporting: {
    en: "From arthroscopic sports repairs to complex joint reconstruction, every treatment plan is tailored — combining modern technology with a calm, reassuring approach.",
    ar: "من إصلاحات المناظير الرياضية إلى إعادة بناء المفاصل المعقدة، تُصمَّم كل خطة علاجية خصيصًا لكل حالة، بالجمع بين التقنية الحديثة وأسلوب هادئ ومطمئن.",
  },
  cta: {
    label: { en: "Learn More About Dr. Ayman El-Tanany", ar: "تعرف أكثر على د. أيمن الطناني" },
    path: "about",
  },
  video: {
    poster: {
      src: "/images/doctor/ayman-eltanany-intro-cover.webp",
      alt: {
        en: "Dr. Ayman El-Tanany, introduction video",
        ar: "د. أيمن الطناني، فيديو تعريفي",
      },
    },
    // Empty until Dr. Ayman El-Tanany's real introduction video is available:
    // the modal shows its built-in "Full video coming soon." state.
    src: "",
  },
};

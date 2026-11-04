import type { Localized, MediaVideo } from "@/lib/types";

export interface DoctorIntroContent {
  eyebrow: Localized;
  title: Localized;
  paragraph: Localized;
  supporting: Localized;
  cta: { label: Localized; path: string };
  video: MediaVideo;
}

export const doctorIntroContent: DoctorIntroContent = {
  eyebrow: { en: "Meet Your Surgeon", ar: "تعرف على طبيبك" },
  title: {
    en: "A Surgeon Who Puts Your Recovery First",
    ar: "جراح يضع تعافيك في المقدمة",
  },
  paragraph: {
    en: "Dr. Ayman El-Tanany provides care based on precision and attention to each patient's needs, with a treatment plan tailored to every condition.",
    ar: "رعاية د. أيمن الطناني تقوم على الدقة والاهتمام باحتياجات كل مريض، مع وضع خطة مناسبة لكل حالة.",
  },
  supporting: {
    en: "From accurate diagnosis to full recovery, every case is approached with the plan best suited to it, combining modern techniques with careful surgical judgment.",
    ar: "من التشخيص الدقيق حتى التعافي الكامل، يتم اختيار النهج المناسب لكل حالة، بالاعتماد على التقنيات الحديثة والتقييم الجراحي الدقيق.",
  },
  cta: {
    label: { en: "Learn More About Dr. Ayman El-Tanany", ar: "تعرف أكثر على د. أيمن الطناني" },
    path: "about",
  },
  video: {
    poster: {
      src: "/images/video/introduction-video-placeholder.svg",
      alt: {
        en: "Introductory video placeholder thumbnail",
        ar: "صورة مصغرة مؤقتة للفيديو التعريفي",
      },
    },
    // Empty until Dr. Ayman El-Tanany's real introduction video is available:
    // the modal shows its built-in "Full video coming soon." state.
    src: "",
  },
};

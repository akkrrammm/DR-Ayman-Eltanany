import type { Localized, MediaImage } from "@/lib/types";

export interface TrustPoint {
  id: string;
  icon: "experience" | "patient" | "technique" | "plan" | "safety";
  title: Localized;
  description: Localized;
}

export const trustContent = {
  eyebrow: { en: "Why Choose Us", ar: "لماذا تختارنا" } satisfies Localized,
  title: { en: "Why Is Dr. Ayman El-Tanany the Right Choice for You?", ar: "لماذا د. أيمن الطناني خيارك المناسب؟" } satisfies Localized,
  description: {
    en: "Precision in every procedure, clarity at every step, and genuine care for your results.",
    ar: "رعاية جراحية تجمع بين الدقة والوضوح والاهتمام الحقيقي بكل حالة.",
  } satisfies Localized,
  portrait: {
    src: "/images/trust/doctor-portrait-placeholder.svg",
    alt: {
      en: "Portrait placeholder of Dr. Ayman El-Tanany",
      ar: "صورة توضيحية مؤقتة للدكتور أيمن الطناني",
    },
  } satisfies MediaImage,
};

export const trustPoints: TrustPoint[] = [
  {
    id: "experience",
    icon: "experience",
    title: { en: "Focused Orthopedic Care", ar: "رعاية متخصصة في جراحة العظام" },
    description: {
      en: "Dedicated to diagnosing and treating bone, joint and sports-related conditions.",
      ar: "تركيز على تشخيص وعلاج حالات العظام والمفاصل والإصابات الرياضية.",
    },
  },
  {
    id: "patient",
    icon: "patient",
    title: { en: "Patient-Centered Care", ar: "رعاية تتمحور حول المريض" },
    description: {
      en: "Every treatment plan starts with truly listening to your story and goals.",
      ar: "تبدأ كل خطة علاجية بالاستماع الحقيقي لقصتك وأهدافك.",
    },
  },
  {
    id: "technique",
    icon: "technique",
    title: { en: "Modern Treatment Techniques", ar: "تقنيات علاجية حديثة" },
    description: {
      en: "Minimally invasive and arthroscopic methods for faster, safer recovery.",
      ar: "أساليب طفيفة التوغل وجراحة المناظير لتعافٍ أسرع وأكثر أمانًا.",
    },
  },
  {
    id: "plan",
    icon: "plan",
    title: { en: "Personalized Treatment Plans", ar: "خطط علاج مخصصة" },
    description: {
      en: "No two patients are alike — care is tailored to your body and lifestyle.",
      ar: "لا يوجد مريضان متشابهان، لذا تُصمَّم الرعاية بما يناسب جسمك وأسلوب حياتك.",
    },
  },
  {
    id: "safety",
    icon: "safety",
    title: { en: "Precision and Safety", ar: "الدقة والأمان" },
    description: {
      en: "Rigorous surgical standards and post-operative monitoring at every step.",
      ar: "معايير جراحية دقيقة ومتابعة حريصة بعد العملية في كل خطوة.",
    },
  },
];

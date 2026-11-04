import type { Localized, MediaImage } from "@/lib/types";

export interface HeroContent {
  eyebrow: Localized;
  headline: Localized;
  headlineAccent: Localized;
  description: Localized;
  image: MediaImage;
}

export const heroContent: HeroContent = {
  eyebrow: {
    en: "Orthopedic Surgeon",
    ar: "جراحة العظام",
  },
  headline: {
    en: "Precise Expertise.. Better Movement",
    ar: "خبرة دقيقة.. حركة أفضل",
  },
  headlineAccent: {
    en: "With the Latest Medical Techniques",
    ar: "بأحدث التقنيات الطبية",
  },
  description: {
    en: "Dr. Ayman El-Tanany provides orthopedic surgical care focused on helping patients regain mobility and return to their daily lives with greater comfort, from diagnosis through recovery.",
    ar: "رعاية جراحية في العظام مع د. أيمن الطناني، تساعد المريض على استعادة حركته والعودة إلى حياته بشكل أفضل، بدءًا من التشخيص وحتى مرحلة التعافي.",
  },
  image: {
    // Swap this path for the doctor's real hero photograph when available —
    // the layout, framing and gradient treatment stay unchanged.
    src: "/images/hero/doctor-hero-placeholder.svg",
    alt: {
      en: "Dr. Ayman El-Tanany, orthopedic surgeon, portrait placeholder",
      ar: "د. أيمن الطناني، جراحة العظام، صورة توضيحية مؤقتة",
    },
    // The placeholder is wide (1920x1080) like the hero band, with the figure
    // where the doctor's photo will sit, so it shows little of this crop. Re-check
    // this value once the real photo is in, against its own framing.
    position: "center 82%",
  },
};

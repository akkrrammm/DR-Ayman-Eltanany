import type { Localized, MediaImage } from "@/lib/types";

export interface HeroContent {
  eyebrow: Localized;
  headline: Localized;
  headlineAccent: Localized;
  description: Localized;
  image: MediaImage;
  /**
   * The Arabic (right-to-left) layout mirrors the hero: the text moves to the
   * right, so the photo needs the person on the left. Optional; without it the
   * same image is used with its focal point mirrored.
   */
  imageRtl?: MediaImage;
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
  // A 2800x1600 studio portrait composed for the hero: the doctor stands on
  // the photo side (where the brand overlay is lightest) and the studio
  // backdrop extends under the text. The focal point keeps his face in frame
  // on every screen width.
  image: {
    src: "/images/doctor/ayman-eltanany-hero.webp",
    alt: { en: "Dr. Ayman El-Tanany, orthopedic surgeon", ar: "د. أيمن الطناني، جراحة العظام" },
    position: "69% 30%",
  },
  imageRtl: {
    src: "/images/doctor/ayman-eltanany-hero-rtl.webp",
    alt: { en: "Dr. Ayman El-Tanany, orthopedic surgeon", ar: "د. أيمن الطناني، جراحة العظام" },
    position: "31% 30%",
  },
};

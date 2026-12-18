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
    en: "Consultant Orthopedic Surgeon",
    ar: "استشاري جراحة العظام",
  },
  headline: {
    en: "25 Years of Orthopedic Expertise",
    ar: "خبرة ٢٥ عامًا في جراحة العظام",
  },
  headlineAccent: {
    en: "for Joints, Spine & Sports Injuries",
    ar: "للمفاصل والعمود الفقري وإصابات الملاعب",
  },
  description: {
    en: "Dr. Ayman El-Tanany is a Kasr Al Ainy–trained consultant with more than 15,000 successful operations behind him. He starts with an accurate diagnosis, explains every option clearly, and recommends surgery only when it is the right choice for you.",
    ar: "د. أيمن الطناني استشاري جراحة العظام، خريج طب قصر العيني، وأجرى أكثر من ١٥ ألف عملية جراحية ناجحة. يبدأ بتشخيص دقيق، ويشرح لك كل الاختيارات بوضوح، ولا يرشّح الجراحة إلا عندما تكون الحل الأنسب لحالتك.",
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

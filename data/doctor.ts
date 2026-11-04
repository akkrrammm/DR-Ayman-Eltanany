import type { Localized, MediaImage } from "@/lib/types";

/**
 * The About page's main biography section — one logical content group,
 * kept separate from the shorter Home page introduction in `doctorIntro.ts`.
 *
 * NOT PROVIDED YET: the bracketed text marks facts only the doctor can
 * supply. Never replace it with assumed credentials — see CONTENT-NEEDED.md.
 */
export interface DoctorBioContent {
  eyebrow: Localized;
  title: Localized;
  paragraphs: Localized<string[]>;
  supportingStatement: Localized;
  image: MediaImage;
}

export const doctorBioContent: DoctorBioContent = {
  eyebrow: { en: "Meet Dr. Ayman El-Tanany", ar: "تعرف على د. أيمن الطناني" },
  title: {
    en: "Precise Surgical Expertise.. Care That Begins with Your Needs",
    ar: "خبرة جراحية دقيقة.. واهتمام يبدأ من احتياجاتك",
  },
  paragraphs: {
    en: [
      "Dr. Ayman El-Tanany is an orthopedic surgeon. [Biography to be provided: current position, medical education, surgical training and places of practice.]",
      "[To be provided: academic and research activity, professional memberships and areas of clinical focus.]",
    ],
    ar: [
      "د. أيمن الطناني متخصص في جراحة العظام. [السيرة المهنية قيد الإضافة: المنصب الحالي، والتعليم الطبي، والتدريب الجراحي، وأماكن الممارسة.]",
      "[قيد الإضافة: النشاط الأكاديمي والبحثي، والعضويات المهنية، ومجالات الاهتمام السريري.]",
    ],
  },
  supportingStatement: {
    en: "Every plan begins with understanding your condition and needs, because the best care is the one that fits you and your lifestyle.",
    ar: "كل خطة تبدأ بفهم حالتك واحتياجاتك، لأن الرعاية الأفضل هي التي تناسبك وتنسجم مع أسلوب حياتك.",
  },
  image: {
    src: "/images/about/doctor-about-placeholder.svg",
    alt: {
      en: "Dr. Ayman El-Tanany, orthopedic surgeon, professional portrait placeholder",
      ar: "د. أيمن الطناني، جراحة العظام، صورة مهنية توضيحية مؤقتة",
    },
    position: "center 30%",
  },
};

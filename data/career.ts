import type { Localized, MediaImage } from "@/lib/types";
import type { IconName } from "@/components/icons/Icon";

export const careerIntro = {
  eyebrow: { en: "The Journey", ar: "المسيرة المهنية" } satisfies Localized,
  title: { en: "Specialized Expertise.. Precision at Every Step", ar: "خبرة متخصصة.. ودقة في كل خطوة" } satisfies Localized,
  description: {
    en: "A professional journey combining surgical precision, scientific knowledge and personalized care for every case.",
    ar: "رحلة مهنية تجمع بين الدقة الجراحية والمعرفة العلمية والاهتمام بكل حالة.",
  } satisfies Localized,
};

export interface CareerMilestone {
  id: string;
  year: string;
  icon: IconName;
  title: Localized;
  institution: Localized;
  description: Localized;
  /** Optional photo for this milestone (CMS: Content → Career Journey). */
  image?: MediaImage | null;
}

const placeholderMilestone = {
  year: "—",
  title: { en: "[Career milestone]", ar: "[محطة مهنية]" },
  institution: { en: "[Institution]", ar: "[الجهة]" },
  description: { en: "[Details to be provided]", ar: "[التفاصيل قيد الإضافة]" },
};

/**
 * NOT PROVIDED YET: replace each entry with a real milestone from the doctor's
 * CV (see CONTENT-NEEDED.md) — the timeline's design stays exactly as it is.
 */
export const careerMilestones: CareerMilestone[] = [
  { id: "milestone-1", icon: "plan", ...placeholderMilestone },
  { id: "milestone-2", icon: "technique", ...placeholderMilestone },
  { id: "milestone-3", icon: "safety", ...placeholderMilestone },
  { id: "milestone-4", icon: "arthroscopy", ...placeholderMilestone },
  { id: "milestone-5", icon: "experience", ...placeholderMilestone },
  { id: "milestone-6", icon: "patients", ...placeholderMilestone },
];

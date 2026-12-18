import type { Localized } from "@/lib/types";
import type { IconName } from "@/components/icons/Icon";

export interface StatItem {
  id: string;
  /** 0 means "not provided yet" — StatCard shows a dash instead of a count-up. */
  value: number;
  prefix: string;
  suffix: string;
  label: Localized;
  /** Optional line under the label; hidden while empty. */
  description: Localized;
  icon: IconName;
}

/**
 * The four verified figures, as supplied by the doctor's team: 25 years of
 * experience, more than 15,000 successful operations, more than 50,000 cases
 * treated and 5,000 fracture fixation cases.
 */
export const statsContent: StatItem[] = [
  {
    id: "experience",
    value: 25,
    prefix: "",
    suffix: "",
    label: { en: "Years of Experience", ar: "عامًا من الخبرة" },
    icon: "experience",
    description: { en: "In orthopedic surgery", ar: "في جراحة العظام" },
  },
  {
    id: "operations",
    value: 15000,
    prefix: "",
    suffix: "+",
    label: { en: "Successful Operations", ar: "عملية ناجحة" },
    icon: "procedures",
    description: { en: "Across his surgical career", ar: "على مدار مسيرته الجراحية" },
  },
  {
    id: "cases",
    value: 50000,
    prefix: "",
    suffix: "+",
    label: { en: "Cases Treated", ar: "حالة تم علاجها" },
    icon: "patients",
    description: { en: "Bone, joint and spine conditions", ar: "في العظام والمفاصل والعمود الفقري" },
  },
  {
    id: "fracture-fixation",
    value: 5000,
    prefix: "",
    suffix: "",
    label: { en: "Fracture Fixation Cases", ar: "حالة تثبيت كسور" },
    icon: "fracture",
    description: { en: "Surgical fixation of broken bones", ar: "تثبيت جراحي للعظام المكسورة" },
  },
];

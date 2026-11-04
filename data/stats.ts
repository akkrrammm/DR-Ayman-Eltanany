import type { Localized } from "@/lib/types";

export interface StatItem {
  id: string;
  /** 0 means "not provided yet" — StatCard shows a dash instead of a count-up. */
  value: number;
  suffix: string;
  label: Localized;
  icon: "experience" | "procedures" | "patients" | "cases";
}

/**
 * NOT PROVIDED YET: these figures are the doctor's own achievements, so they
 * stay at 0 until real numbers are supplied — see CONTENT-NEEDED.md.
 */
export const statsContent: StatItem[] = [
  {
    id: "experience",
    value: 0,
    suffix: "+",
    label: { en: "Years of Experience", ar: "سنوات الخبرة" },
    icon: "experience",
  },
  {
    id: "procedures",
    value: 0,
    suffix: "+",
    label: { en: "Successful Procedures", ar: "عملية جراحية ناجحة" },
    icon: "procedures",
  },
  {
    id: "patients",
    value: 0,
    suffix: "+",
    label: { en: "Patients Treated", ar: "حالات تم علاجها" },
    icon: "patients",
  },
  {
    id: "cases",
    value: 0,
    suffix: "+",
    label: { en: "Complex Medical Cases", ar: "حالة طبية معقدة" },
    icon: "cases",
  },
];

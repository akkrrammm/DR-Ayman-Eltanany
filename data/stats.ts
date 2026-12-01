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
 * NOT PROVIDED YET: these figures are the doctor's own achievements, so they
 * stay at 0 until real numbers are supplied — see CONTENT-NEEDED.md.
 */
export const statsContent: StatItem[] = [
  {
    id: "experience",
    value: 0,
    prefix: "",
    suffix: "+",
    label: { en: "Years of Experience", ar: "سنوات الخبرة" },
    icon: "experience",
    description: { en: "", ar: "" },
  },
  {
    id: "procedures",
    value: 0,
    prefix: "",
    suffix: "+",
    label: { en: "Successful Procedures", ar: "عملية جراحية ناجحة" },
    icon: "procedures",
    description: { en: "", ar: "" },
  },
  {
    id: "patients",
    value: 0,
    prefix: "",
    suffix: "+",
    label: { en: "Patients Treated", ar: "حالات تم علاجها" },
    icon: "patients",
    description: { en: "", ar: "" },
  },
  {
    id: "cases",
    value: 0,
    prefix: "",
    suffix: "+",
    label: { en: "Complex Medical Cases", ar: "حالة طبية معقدة" },
    icon: "cases",
    description: { en: "", ar: "" },
  },
];

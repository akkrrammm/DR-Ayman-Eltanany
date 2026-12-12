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
 * Verified figures only: 30 years of experience and approximately 6,500
 * successful operations (shown with "≈", since the figure is approximate),
 * plus two plain facts — the five verified areas of expertise and two clinics.
 */
export const statsContent: StatItem[] = [
  {
    id: "experience",
    value: 30,
    prefix: "",
    suffix: "",
    label: { en: "Years of Experience", ar: "عامًا من الخبرة" },
    icon: "experience",
    description: { en: "In orthopedic surgery", ar: "في جراحة العظام" },
  },
  {
    id: "operations",
    value: 6500,
    prefix: "≈",
    suffix: "",
    label: { en: "Successful Operations", ar: "عملية جراحية ناجحة" },
    icon: "procedures",
    description: { en: "Approximately, across his career", ar: "تقريبًا على مدار مسيرته" },
  },
  {
    id: "specialties",
    value: 5,
    prefix: "",
    suffix: "",
    label: { en: "Areas of Expertise", ar: "مجالات تخصص" },
    icon: "joint",
    description: {
      en: "Orthopedics, joints, spine, sports injuries and musculoskeletal conditions",
      ar: "العظام، والمفاصل، والعمود الفقري، وإصابات الملاعب، والجهاز العضلي الهيكلي",
    },
  },
  {
    id: "clinics",
    value: 2,
    prefix: "",
    suffix: "",
    label: { en: "Clinic Locations", ar: "عيادتان لاستقبالك" },
    icon: "map-pin",
    description: { en: "Madinaty and Shibin El Qanater", ar: "في مدينتي وشبين القناطر" },
  },
];

import type { Localized, MediaImage } from "@/lib/types";
import type { IconName } from "@/components/icons/Icon";

export const careerIntro = {
  eyebrow: { en: "The Journey", ar: "المسيرة المهنية" } satisfies Localized,
  title: { en: "A Career Built on Experience", ar: "مسيرة بُنيت على الخبرة" } satisfies Localized,
  description: {
    en: "From Kasr Al Ainy, through Nasser Institute, Red Crescent, Agouza and Al Haram hospitals, to two clinics in Madinaty serving patients today.",
    ar: "من قصر العيني، مرورًا بمستشفيات معهد ناصر والهلال الأحمر والعجوزة والهرم، إلى عيادتين في مدينتي تستقبلان المرضى اليوم.",
  } satisfies Localized,
};

export interface CareerMilestone {
  id: string;
  /** A year ("2010") or a short stage label, in each language. */
  year: Localized;
  icon: IconName;
  title: Localized;
  institution: Localized;
  description: Localized;
  /** Optional photo for this milestone (CMS: Content → Career Journey). */
  image?: MediaImage | null;
}

/**
 * The verified milestones, told without dates: the hospitals he worked at are
 * confirmed, but the years and posts are still to be supplied
 * (CONTENT-NEEDED.md). The "year" slot carries a short stage label instead,
 * and the CMS can switch it to a year.
 */
export const careerMilestones: CareerMilestone[] = [
  {
    id: "milestone-education",
    year: { en: "Kasr Al Ainy", ar: "قصر العيني" },
    icon: "graduation",
    title: { en: "Medical Graduate", ar: "تخرج في كلية الطب" },
    institution: { en: "Faculty of Medicine, Cairo University", ar: "كلية طب قصر العيني – جامعة القاهرة" },
    description: {
      en: "His medical education began at one of Egypt's oldest and best-known medical schools.",
      ar: "بدأت رحلته الطبية في واحدة من أعرق كليات الطب في مصر.",
    },
  },
  {
    id: "milestone-specialty",
    year: { en: "Orthopedics", ar: "جراحة العظام" },
    icon: "bone",
    title: { en: "Orthopedic Surgery", ar: "التخصص في جراحة العظام" },
    institution: { en: "Joints · Spine · Sports injuries", ar: "المفاصل · العمود الفقري · إصابات الملاعب" },
    description: {
      en: "A career dedicated to bones, joints, the spine and the musculoskeletal system.",
      ar: "مسيرة مكرّسة للعظام والمفاصل والعمود الفقري والجهاز العضلي الهيكلي.",
    },
  },
  {
    id: "milestone-hospitals",
    year: { en: "Hospitals", ar: "المستشفيات" },
    icon: "hospital",
    title: { en: "Hospital Experience", ar: "الخبرة في المستشفيات" },
    institution: { en: "Nasser Institute · Red Crescent · Agouza · Al Haram", ar: "معهد ناصر · الهلال الأحمر · العجوزة · الهرم" },
    description: {
      en: "He has worked at Nasser Institute Hospital for Research and Treatment, Red Crescent Hospital, Agouza Hospital and Al Haram Hospital.",
      ar: "عمل في مستشفى معهد ناصر للبحوث والعلاج، ومستشفى الهلال الأحمر، ومستشفى العجوزة، ومستشفى الهرم.",
    },
  },
  {
    id: "milestone-operations",
    year: { en: "15,000+", ar: "١٥٬٠٠٠+" },
    icon: "procedures",
    title: { en: "Successful Operations", ar: "عملية جراحية ناجحة" },
    institution: { en: "Across his surgical career", ar: "على مدار مسيرته الجراحية" },
    description: {
      en: "More than 15,000 successful operations, more than 50,000 cases treated and 5,000 fracture fixation cases.",
      ar: "أكثر من ١٥ ألف عملية ناجحة، وأكثر من ٥٠ ألف حالة تم علاجها، و٥ آلاف حالة تثبيت كسور.",
    },
  },
  {
    id: "milestone-experience",
    year: { en: "25 Years", ar: "٢٥ عامًا" },
    icon: "experience",
    title: { en: "Consultant Orthopedic Surgeon", ar: "استشاري جراحة العظام" },
    institution: { en: "A quarter of a century of practice", ar: "ربع قرن من الممارسة" },
    description: {
      en: "Twenty-five years of diagnosing, treating and following up orthopedic patients.",
      ar: "خمسة وعشرون عامًا من تشخيص وعلاج ومتابعة مرضى العظام.",
    },
  },
  {
    id: "milestone-clinics",
    year: { en: "Today", ar: "اليوم" },
    icon: "map-pin",
    title: { en: "Two Clinics in Madinaty", ar: "عيادتان في مدينتي" },
    institution: { en: "All Seasons Park · Medical Center 1", ar: "أول سيزونز بارك · المركز الطبي 1" },
    description: {
      en: "Patients are seen at his two clinics in Madinaty: All Seasons Park and Medical Center 1.",
      ar: "يستقبل المرضى في عيادتيه بمدينتي: أول سيزونز بارك والمركز الطبي 1.",
    },
  },
];

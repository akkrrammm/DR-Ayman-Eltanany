import type { Localized } from "@/lib/types";

/**
 * Global site identity, SEO defaults and reusable UI microcopy.
 * In the CMS: Website Settings (name, title), Global SEO, Buttons & Labels.
 *
 * Verified facts used across the site (supplied by the doctor's team):
 * consultant orthopedic surgeon (orthopedic, joint and spine surgery, sports
 * injuries, musculoskeletal conditions, spinal fixation and long bone
 * fracture fixation); 25 years of experience; more than 15,000 successful
 * operations; more than 50,000 cases treated; 5,000 fracture fixation cases;
 * graduate of Kasr Al Ainy Faculty of Medicine, Cairo University; two clinics
 * in Madinaty (All Seasons Park and Medical Center 1); phones 01003006307
 * and 01223406728. Nothing beyond these is claimed.
 */
export const siteContent = {
  brand: {
    name: "Dr. Ayman El-Tanany" as const,
    nameLocalized: {
      en: "Dr. Ayman El-Tanany",
      ar: "د. أيمن الطناني",
    } satisfies Localized,
    credentials: {
      en: "Consultant Orthopedic Surgeon",
      ar: "استشاري جراحة العظام",
    } satisfies Localized,
  },

  seo: {
    titleTemplate: {
      en: "%s | Dr. Ayman El-Tanany",
      ar: "%s | د. أيمن الطناني",
    } satisfies Localized,
    defaultTitle: {
      en: "Dr. Ayman El-Tanany | Consultant Orthopedic Surgeon in Madinaty",
      ar: "د. أيمن الطناني | استشاري جراحة العظام في مدينتي",
    } satisfies Localized,
    /** The Home page's meta description, and the default for any page without one. */
    defaultDescription: {
      en: "Consultant orthopedic surgeon with 25 years of experience and more than 15,000 successful operations. Joint, spine, fracture and sports injury care in Madinaty.",
      ar: "استشاري جراحة العظام بخبرة ٢٥ عامًا وأكثر من ١٥ ألف عملية ناجحة. علاج المفاصل والعمود الفقري والكسور وإصابات الملاعب في مدينتي.",
    } satisfies Localized,
    keywords: {
      en: [
        "orthopedic surgeon in Madinaty",
        "orthopedic doctor in Egypt",
        "joint surgeon",
        "spine specialist",
        "spinal fixation",
        "fracture fixation",
        "sports injury specialist",
        "knee pain",
        "back pain",
        "disc herniation",
      ],
      ar: [
        "استشاري جراحة عظام",
        "دكتور عظام",
        "دكتور عظام في مدينتي",
        "دكتور مفاصل",
        "دكتور عمود فقري",
        "تثبيت العمود الفقري",
        "تثبيت الكسور",
        "دكتور إصابات ملاعب",
        "الانزلاق الغضروفي",
      ],
    } satisfies Localized<string[]>,
  },

  /** Shared action labels reused across Navbar, Hero, CTA sections, etc. */
  actions: {
    bookAppointment: { en: "Book an Appointment", ar: "احجز موعدك" } satisfies Localized,
    exploreServices: { en: "Explore Specialties", ar: "تعرّف على التخصصات" } satisfies Localized,
    contactUs: { en: "Contact the Doctor", ar: "تواصل مع الدكتور" } satisfies Localized,
    callClinic: { en: "Call the Clinic", ar: "اتصل بالعيادة" } satisfies Localized,
    findClinic: { en: "Find Your Nearest Clinic", ar: "اعرف أقرب عيادة لك" } satisfies Localized,
  },

  footer: {
    tagline: {
      en: "Consultant orthopedic surgeon for joints, spine, fractures and sports injuries — 25 years of experience, with two clinics in Madinaty.",
      ar: "استشاري جراحة العظام والمفاصل والعمود الفقري والكسور وإصابات الملاعب، بخبرة ٢٥ عامًا وعيادتين في مدينتي.",
    } satisfies Localized,
    rights: {
      en: "All rights reserved.",
      ar: "جميع الحقوق محفوظة.",
    } satisfies Localized,
  },
} as const;

/** The two verified booking numbers, in the order they are shown. */
export const clinicPhones = [
  { display: "0100 300 6307", href: "tel:+201003006307" },
  { display: "0122 340 6728", href: "tel:+201223406728" },
] as const;

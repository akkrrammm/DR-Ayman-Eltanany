import type { Localized, MediaImage } from "@/lib/types";

/**
 * Single source of truth for every contact + social value used across the
 * site (Hero panel, Footer, and the Contact page) when Supabase is
 * unavailable — see lib/cms/publicSettings.ts, which reads the real,
 * CMS-editable values these mirror.
 *
 * NOT PROVIDED YET: every value below is a placeholder until the clinic
 * supplies the real one (see CONTENT-NEEDED.md). Bracketed text is shown as
 * is; the links are deliberately inert, so no patient can reach a wrong
 * number by mistake.
 */
export const contactInfo = {
  phoneDisplay: "[Phone number]",
  phoneHref: "tel:",
  whatsappHref: "https://wa.me/",
  email: "[Email address]",
  emailHref: "mailto:",
  /** General reception/booking-line hours — not any one branch's visiting hours, see contactLocations. */
  workingHours: {
    en: "[Booking hours]",
    ar: "[مواعيد الحجز]",
  } satisfies Localized,
};

export interface ContactLocation {
  id: string;
  name: Localized;
  address: Localized;
  /** This branch's specific visiting hours (a doctor is only physically present on these days). */
  hours: Localized;
  mapUrl: string;
  /** Optional photo or map image on the location card (CMS: Content → Clinic Locations). */
  image?: MediaImage | null;
}

/** The clinic's branches, in display order — see lib/cms/publicSettings.ts's getContactLocations() for the CMS-editable version. */
export const contactLocations: ContactLocation[] = [
  {
    id: "clinic-1",
    name: { en: "[Clinic branch 1]", ar: "[فرع العيادة ١]" },
    address: {
      en: "[Clinic address to be provided]",
      ar: "[عنوان العيادة قيد الإضافة]",
    },
    hours: {
      en: "[Booking times]",
      ar: "[مواعيد الحجز]",
    },
    mapUrl: "#",
  },
  {
    id: "clinic-2",
    name: { en: "[Clinic branch 2]", ar: "[فرع العيادة ٢]" },
    address: {
      en: "[Clinic address to be provided]",
      ar: "[عنوان العيادة قيد الإضافة]",
    },
    hours: {
      en: "[Booking times]",
      ar: "[مواعيد الحجز]",
    },
    mapUrl: "#",
  },
];

export interface SocialLink {
  key: "whatsapp" | "facebook" | "instagram" | "youtube" | "phone";
  label: Localized;
  href: string;
}

export const socialLinks: SocialLink[] = [
  { key: "phone", label: { en: "Call", ar: "اتصال" }, href: contactInfo.phoneHref },
  { key: "whatsapp", label: { en: "WhatsApp", ar: "واتساب" }, href: contactInfo.whatsappHref },
  { key: "facebook", label: { en: "Facebook", ar: "فيسبوك" }, href: "#" },
  { key: "instagram", label: { en: "Instagram", ar: "إنستغرام" }, href: "#" },
];

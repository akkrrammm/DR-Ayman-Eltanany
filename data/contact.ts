import type { Localized, MediaImage } from "@/lib/types";
import { clinicPhones } from "@/data/site";

/**
 * Contact details used across the site (Hero panel, Footer, Contact page)
 * when Supabase is unavailable — the same values the CMS is seeded with
 * (Global Settings → Contact Information, Content → Clinic Locations).
 *
 * Verified: the two phone numbers and the two clinic towns. Not provided yet
 * (left empty, so nothing is shown rather than something invented): an email
 * address, booking hours, street addresses and map links.
 *
 * TO CONFIRM: the WhatsApp destination is set to the first number. Confirm it
 * receives WhatsApp messages (CONTENT-NEEDED.md).
 */
export const contactInfo = {
  phoneDisplay: clinicPhones[0].display,
  phoneHref: clinicPhones[0].href,
  /** The second booking number, shown beside the first wherever both fit. */
  phone2Display: clinicPhones[1].display as string,
  phone2Href: clinicPhones[1].href as string,
  whatsappHref: "https://wa.me/201003006307",
  email: "",
  emailHref: "",
  /** General booking hours — empty until confirmed, which hides the line. */
  workingHours: { en: "", ar: "" } satisfies Localized,
};

export interface ContactLocation {
  id: string;
  name: Localized;
  address: Localized;
  /** This branch's specific visiting hours (a doctor is only physically present on these days). */
  hours: Localized;
  /** A Google Maps link. Empty until provided: the card then offers the phone numbers instead. */
  mapUrl: string;
  /** Optional photo or map image on the location card (CMS: Content → Clinic Locations). */
  image?: MediaImage | null;
}

/** The clinic's branches, in display order — see lib/cms/publicSettings.ts's getContactLocations() for the CMS-editable version. */
export const contactLocations: ContactLocation[] = [
  {
    id: "clinic-madinaty",
    name: { en: "Madinaty Clinic", ar: "عيادة مدينتي" },
    address: { en: "Madinaty, Egypt", ar: "مدينتي، مصر" },
    hours: { en: "", ar: "" },
    mapUrl: "",
  },
  {
    id: "clinic-shibin-el-qanater",
    name: { en: "Shibin El Qanater Clinic", ar: "عيادة شبين القناطر" },
    address: { en: "Shibin El Qanater, Qalyubia, Egypt", ar: "شبين القناطر، القليوبية، مصر" },
    hours: { en: "", ar: "" },
    mapUrl: "",
  },
];

export interface SocialLink {
  key: "whatsapp" | "facebook" | "instagram" | "youtube" | "phone";
  label: Localized;
  href: string;
}

/** Only real channels: the clinic's phone and WhatsApp. Social accounts are added in the CMS once they exist. */
export const socialLinks: SocialLink[] = [
  { key: "phone", label: { en: "Call the clinic", ar: "اتصل بالعيادة" }, href: contactInfo.phoneHref },
  { key: "whatsapp", label: { en: "WhatsApp", ar: "واتساب" }, href: contactInfo.whatsappHref },
];

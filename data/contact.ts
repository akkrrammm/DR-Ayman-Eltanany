import type { Localized, MediaImage } from "@/lib/types";
import { clinicPhones } from "@/data/site";

/**
 * Contact details used across the site (Hero panel, Footer, Contact page)
 * when Supabase is unavailable — the same values the CMS is seeded with
 * (Global Settings → Contact Information, Content → Clinic Locations).
 *
 * Verified: the two phone numbers and the two clinics, both in Madinaty, with
 * the Google Maps links the doctor's team supplied. Not provided yet (left
 * empty, so nothing is shown rather than something invented): an email
 * address and booking hours.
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
    id: "clinic-all-seasons-park",
    name: { en: "Madinaty — All Seasons Park", ar: "مدينتي – أول سيزونز بارك" },
    address: { en: "All Seasons Park, Madinaty, New Cairo, Cairo", ar: "أول سيزونز بارك، مدينتي، القاهرة الجديدة، القاهرة" },
    hours: { en: "", ar: "" },
    mapUrl: "https://maps.app.goo.gl/awijDK35eegaLKj2A",
  },
  {
    id: "clinic-medical-center-1",
    name: { en: "Madinaty — Medical Center 1", ar: "مدينتي – المركز الطبي 1" },
    address: { en: "Medical Center 1, South Sector, Madinaty, Cairo", ar: "المركز الطبي 1، القطاع الجنوبي، مدينتي، القاهرة" },
    hours: { en: "", ar: "" },
    mapUrl: "https://maps.app.goo.gl/osfBy3q9C2C3XPgDA",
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

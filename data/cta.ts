import type { Localized } from "@/lib/types";

export interface CtaContent {
  eyebrow: Localized;
  title: Localized;
  description: Localized;
}

export const finalCtaContent: CtaContent = {
  eyebrow: { en: "Ready When You Are", ar: "في انتظارك" },
  title: {
    en: "Don't Let Pain Decide Your Day",
    ar: "ماتسيبش الألم يتحكم في يومك",
  },
  description: {
    en: "Book a consultation with Dr. Ayman El-Tanany in Madinaty or Shibin El Qanater and leave with a clear diagnosis and a plan you understand.",
    ar: "احجز استشارتك مع د. أيمن الطناني في مدينتي أو شبين القناطر، واخرج بتشخيص واضح وخطة علاج فاهمها.",
  },
};

/** The Final CTA's buttons: book online, or call the clinic directly. */
export const finalCtaButtons = {
  primary: { label: { en: "Book an Appointment", ar: "احجز موعدك" } satisfies Localized, url: "/contact" },
  secondary: { label: { en: "Call the Clinic", ar: "اتصل بالعيادة" } satisfies Localized, url: "tel:+201003006307" },
};

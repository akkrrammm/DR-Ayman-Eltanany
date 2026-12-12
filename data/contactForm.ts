import type { Localized } from "@/lib/types";

export type ContactMethod = "phone" | "whatsapp" | "email";

export interface ContactFormValues {
  fullName: string;
  phone: string;
  /** The clinic the patient would like to visit (its name, in the page's language). */
  preferredClinic: string;
  preferredContact: ContactMethod;
  preferredDate: string;
  message: string;
}

/**
 * The booking form's copy when the CMS is unavailable — the same values the
 * CMS is seeded with (Global Settings → Contact Form). The form sends nothing
 * itself: it opens WhatsApp with the request ready, and the patient sends it.
 */
export const contactFormContent = {
  fields: {
    fullName: {
      label: { en: "Full Name", ar: "الاسم بالكامل" } satisfies Localized,
      placeholder: { en: "e.g. Ahmed Hassan", ar: "مثال: أحمد حسن" } satisfies Localized,
    },
    phone: {
      label: { en: "Mobile Number", ar: "رقم الموبايل" } satisfies Localized,
      placeholder: { en: "e.g. 0100 123 4567", ar: "مثال: 01001234567" } satisfies Localized,
    },
    preferredClinic: {
      label: { en: "Preferred Clinic", ar: "العيادة المناسبة لك" } satisfies Localized,
    },
    preferredContact: {
      label: { en: "How Should We Contact You?", ar: "نتواصل معاك إزاي؟" } satisfies Localized,
    },
    preferredDate: {
      label: { en: "Preferred Date", ar: "اليوم المناسب لك" } satisfies Localized,
    },
    message: {
      label: { en: "Reason for Your Visit", ar: "سبب الزيارة" } satisfies Localized,
      placeholder: {
        en: "Briefly, e.g. knee pain for two weeks. No need to send medical reports here.",
        ar: "باختصار، مثلًا: ألم في الركبة من أسبوعين. مش محتاج تبعت تقارير طبية هنا.",
      } satisfies Localized,
    },
  },

  validation: {
    fixErrors: {
      en: "Please fill in the required fields so we can reach you.",
      ar: "من فضلك املأ الحقول المطلوبة علشان نقدر نتواصل معاك.",
    } satisfies Localized,
  },

  success: {
    description: {
      en: "WhatsApp has opened with your request ready. Press send, and the clinic will reply to confirm your appointment.",
      ar: "اتفتح واتساب ورسالة الحجز جاهزة. اضغط إرسال، وهترد عليك العيادة لتأكيد الموعد.",
    } satisfies Localized,
  },
};

/** The WhatsApp message the form fills in; {{placeholders}} are replaced with the patient's answers. */
export const whatsappTemplate: Localized = {
  en: "Hello, I would like to book an appointment with Dr. Ayman El-Tanany.\n\nName: {{name}}\nMobile: {{phone}}\nPreferred clinic: {{clinic}}\nContact me by: {{contactMethod}}\nPreferred date: {{date}}\nReason for visit: {{message}}",
  ar: "مرحبًا، أرغب في حجز موعد مع د. أيمن الطناني.\n\nالاسم: {{name}}\nرقم الموبايل: {{phone}}\nالعيادة: {{clinic}}\nالتواصل عن طريق: {{contactMethod}}\nاليوم المناسب: {{date}}\nسبب الزيارة: {{message}}",
};

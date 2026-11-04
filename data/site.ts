import type { Localized } from "@/lib/types";

/**
 * Global site identity, SEO defaults and reusable UI microcopy.
 * One logical content group — the future CMS "Site Settings" singleton.
 */
export const siteContent = {
  brand: {
    name: "Dr. Ayman El-Tanany" as const,
    nameLocalized: {
      en: "Dr. Ayman El-Tanany",
      ar: "د. أيمن الطناني",
    } satisfies Localized,
    // The Arabic line names the specialty, not a rank: whether the title is
    // "consultant" (استشاري) is one of the facts still to be confirmed — see
    // CONTENT-NEEDED.md.
    credentials: {
      en: "Orthopedic Surgeon",
      ar: "جراحة العظام",
    } satisfies Localized,
  },

  seo: {
    titleTemplate: {
      en: "%s | Dr. Ayman El-Tanany — Orthopedic Surgeon",
      ar: "%s | د. أيمن الطناني - جراحة العظام",
    } satisfies Localized,
    defaultTitle: {
      en: "Dr. Ayman El-Tanany | Orthopedic Surgeon",
      ar: "د. أيمن الطناني | جراحة العظام",
    } satisfies Localized,
    defaultDescription: {
      en: "Dr. Ayman El-Tanany is an orthopedic surgeon providing care for bone and joint conditions, from diagnosis through recovery.",
      ar: "د. أيمن الطناني، جراحة العظام. رعاية لحالات العظام والمفاصل من التشخيص وحتى التعافي.",
    } satisfies Localized,
    keywords: {
      en: ["orthopedic surgeon", "orthopedic surgery", "bone and joint care", "sports injuries", "knee pain", "back pain"],
      ar: ["جراح عظام", "جراحة العظام", "العظام والمفاصل", "إصابات الملاعب", "ألم الركبة", "ألم الظهر"],
    } satisfies Localized<string[]>,
  },

  /** Shared action labels reused across Navbar, Hero, CTA sections, etc. */
  actions: {
    bookAppointment: { en: "Book an Appointment", ar: "احجز موعدك" } satisfies Localized,
    exploreServices: { en: "Explore Services", ar: "استكشف الخدمات" } satisfies Localized,
    contactUs: { en: "Contact Us", ar: "تواصل معنا" } satisfies Localized,
    readMore: { en: "Read More", ar: "اقرأ المزيد" } satisfies Localized,
    learnMore: { en: "Learn More", ar: "اعرف المزيد" } satisfies Localized,
    viewAllServices: { en: "View All Services", ar: "عرض كل الخدمات" } satisfies Localized,
    exploreAllConditions: { en: "Explore All Conditions", ar: "استكشف كل الحالات" } satisfies Localized,
    viewAllVideos: { en: "View All Videos", ar: "عرض كل الفيديوهات" } satisfies Localized,
    viewAllArticles: { en: "View All Articles", ar: "عرض كل المقالات" } satisfies Localized,
    learnMoreAboutDoctor: { en: "Learn More About Dr. Ayman El-Tanany", ar: "تعرف أكثر على د. أيمن الطناني" } satisfies Localized,
    close: { en: "Close", ar: "إغلاق" } satisfies Localized,
    play: { en: "Play video", ar: "تشغيل الفيديو" } satisfies Localized,
    menu: { en: "Menu", ar: "القائمة" } satisfies Localized,
    minRead: { en: "min read", ar: "دقائق قراءة" } satisfies Localized,
    skipToContent: { en: "Skip to content", ar: "تخطَّ إلى المحتوى" } satisfies Localized,
    videoComingSoon: { en: "Full video coming soon.", ar: "الفيديو الكامل قريبًا." } satisfies Localized,
  },

  footer: {
    tagline: {
      en: "Precision orthopedic care, guided by modern medicine and genuine compassion.",
      ar: "رعاية دقيقة لعظامك ومفاصلك، بأحدث الأساليب الطبية وبعناية إنسانية حقيقية.",
    } satisfies Localized,
    quickLinksTitle: { en: "Quick Links", ar: "روابط سريعة" } satisfies Localized,
    contactTitle: { en: "Get in Touch", ar: "تواصل معنا" } satisfies Localized,
    followTitle: { en: "Follow", ar: "تابعنا" } satisfies Localized,
    rights: {
      en: "All rights reserved.",
      ar: "جميع الحقوق محفوظة.",
    } satisfies Localized,
  },
} as const;

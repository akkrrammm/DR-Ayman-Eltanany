import "server-only";
import { cache } from "react";
import { publicRead } from "./publicClient";
import { siteContent } from "@/data/site";
import { navigationItems as fallbackNavigationItems, type NavItem } from "@/data/navigation";
import {
  contactInfo as fallbackContactInfo,
  contactLocations as fallbackContactLocations,
  socialLinks as fallbackSocialLinks,
  type ContactLocation,
  type SocialLink,
} from "@/data/contact";
import { finalCtaButtons, finalCtaContent } from "@/data/cta";
import { contactFormContent, whatsappTemplate as fallbackWhatsappTemplate } from "@/data/contactForm";
import { toMediaImage, type MediaRow } from "./media";
export { contactPhones } from "@/lib/phones";
import { UI_LABEL_DEFAULTS, isUiLabelKey, type UiLabels } from "@/lib/uiLabels";
import type { Localized, MediaImage } from "@/lib/types";

/**
 * Everything under "Global Settings" in the CMS: identity, Navbar, Footer,
 * the one Final CTA, contact details, clinic locations, the contact form and
 * the shared Buttons & Labels. Supabase first; the bundled /data copy is used
 * only when the CMS can't answer (see publicRead in publicClient.ts).
 */

async function mediaById(label: string, id: string | null): Promise<MediaRow | null> {
  if (!id) return null;
  return publicRead(label, (s) => s.from("media").select("*").eq("id", id).maybeSingle());
}

// ---------------------------------------------------------------------------
// Identity + Navbar
// ---------------------------------------------------------------------------

export interface SiteBranding {
  name: Localized;
  credentials: Localized;
  /** Optional logo shown next to the name in the navbar — null until one is uploaded. */
  logo: MediaImage | null;
}

export const getSiteBranding = cache(async (): Promise<SiteBranding> => {
  const data = await publicRead("getSiteBranding", (s) => s.from("site_settings").select("*").eq("id", true).maybeSingle());
  if (!data) return { name: siteContent.brand.nameLocalized, credentials: siteContent.brand.credentials, logo: null };
  const logoMedia = await mediaById("getSiteBranding logo", data.logo_media_id);
  return {
    name: { en: data.org_name_en, ar: data.org_name_ar },
    credentials: { en: data.doctor_credentials_en, ar: data.doctor_credentials_ar },
    logo: logoMedia ? toMediaImage(logoMedia, { en: data.org_name_en, ar: data.org_name_ar }) : null,
  };
});

export interface NavbarContent {
  appointmentLabel: Localized;
  /** Relative to the locale root with a leading slash ("/contact"), or an absolute URL. */
  appointmentUrl: string;
}

export const getNavbarContent = cache(async (): Promise<NavbarContent> => {
  const data = await publicRead("getNavbarContent", (s) => s.from("navbar_settings").select("*").eq("id", true).maybeSingle());
  if (!data) return { appointmentLabel: siteContent.actions.bookAppointment, appointmentUrl: "/contact" };
  return {
    appointmentLabel: { en: data.appointment_label_en, ar: data.appointment_label_ar },
    appointmentUrl: data.appointment_url || "/contact",
  };
});

export const getNavigationItems = cache(async (): Promise<NavItem[]> => {
  const rows = await publicRead("getNavigationItems", (s) => s.from("navigation_items").select("*").order("display_order"));
  if (!rows) return fallbackNavigationItems;
  return rows.map((row) => ({
    key: row.id,
    label: { en: row.label_en, ar: row.label_ar },
    path: row.url === "/" ? "" : row.url.replace(/^\/+/, ""),
  }));
});

// Icon.tsx only draws glyphs for these platforms — a CMS row using a
// platform outside this set (tiktok/twitter/linkedin) is skipped here rather
// than rendered with no icon. The CMS only offers these five.
const SOCIAL_ICON_PLATFORMS = new Set<SocialLink["key"]>(["phone", "whatsapp", "facebook", "instagram", "youtube"]);

export const getSocialLinks = cache(async (): Promise<SocialLink[]> => {
  const rows = await publicRead("getSocialLinks", (s) => s.from("social_links").select("*").order("display_order"));
  if (!rows) return fallbackSocialLinks;
  return rows
    .filter((row) => SOCIAL_ICON_PLATFORMS.has(row.platform as SocialLink["key"]))
    .map((row) => ({ key: row.platform as SocialLink["key"], label: { en: row.label_en, ar: row.label_ar }, href: row.value }));
});

// ---------------------------------------------------------------------------
// Contact details + clinic locations
// ---------------------------------------------------------------------------

export interface ContactInfo {
  phoneDisplay: string;
  phoneHref: string;
  /** A second booking number — empty when there is only one. */
  phone2Display: string;
  phone2Href: string;
  whatsappHref: string;
  /** Empty until the clinic provides one; every email link is hidden while it is. */
  email: string;
  emailHref: string;
  /** General reception/booking-line hours — NOT any one branch's visiting hours, see getContactLocations(). */
  workingHours: Localized;
}

export const getContactInfo = cache(async (): Promise<ContactInfo> => {
  const data = await publicRead("getContactInfo", (s) => s.from("contact_settings").select("*").eq("id", true).maybeSingle());
  // An empty phone is the column default on an unseeded row — treat that the
  // same as "not configured yet" rather than showing blanks. Email, the
  // second number and hours are optional: empty values hide their lines.
  if (!data || !data.phone_display) return fallbackContactInfo;
  const digits = data.whatsapp_number.replace(/\D/g, "");
  const email = data.email.trim();
  return {
    phoneDisplay: data.phone_display,
    phoneHref: data.phone_href,
    phone2Display: data.phone_2_display ?? "",
    phone2Href: data.phone_2_href ?? "",
    whatsappHref: digits ? `https://wa.me/${digits}` : "",
    email,
    emailHref: email ? `mailto:${email}` : "",
    workingHours: { en: data.working_hours_en ?? "", ar: data.working_hours_ar ?? "" },
  };
});

export const getContactLocations = cache(async (): Promise<ContactLocation[]> => {
  const rows = await publicRead("getContactLocations", (s) => s.from("contact_locations").select("*").order("display_order"));
  if (!rows) return fallbackContactLocations;
  const ids = rows.map((r) => r.image_id).filter((id): id is string => Boolean(id));
  const media = ids.length
    ? new Map(((await publicRead("getContactLocations media", (s) => s.from("media").select("*").in("id", ids))) ?? []).map((m) => [m.id, m] as const))
    : new Map<string, MediaRow>();
  return rows.map((row) => {
    const image = row.image_id ? media.get(row.image_id) : undefined;
    const alt = row.image_alt_en && row.image_alt_ar ? { en: row.image_alt_en, ar: row.image_alt_ar } : undefined;
    return {
      id: row.id,
      name: { en: row.name_en, ar: row.name_ar },
      address: { en: row.address_en, ar: row.address_ar },
      hours: { en: row.hours_en ?? "", ar: row.hours_ar ?? "" },
      mapUrl: row.map_url,
      image: image ? toMediaImage(image, { en: row.name_en, ar: row.name_ar }, { alt }) : null,
    };
  });
});

// ---------------------------------------------------------------------------
// Footer + Final CTA
// ---------------------------------------------------------------------------

export interface FooterContent {
  tagline: Localized;
  rights: Localized;
}

export const getFooterContent = cache(async (): Promise<FooterContent> => {
  const data = await publicRead("getFooterContent", (s) => s.from("footer_settings").select("*").eq("id", true).maybeSingle());
  if (!data) return { tagline: siteContent.footer.tagline, rights: siteContent.footer.rights };
  return {
    tagline: { en: data.description_en ?? "", ar: data.description_ar ?? "" },
    rights: { en: data.copyright_en, ar: data.copyright_ar },
  };
});

/** The one Final CTA shown on every page (Global Settings → Final CTA). */
export interface FinalCtaSettings {
  title: Localized;
  description: Localized;
  primaryLabel: Localized;
  primaryUrl: string;
  secondaryLabel: Localized;
  secondaryUrl: string;
  /** Optional photo behind the brand gradient. */
  backgroundImage: MediaImage | null;
  isVisible: boolean;
}

export const getFinalCtaSettings = cache(async (): Promise<FinalCtaSettings> => {
  const data = await publicRead("getFinalCtaSettings", (s) => s.from("cta_settings").select("*").eq("id", true).maybeSingle());
  if (!data) {
    return {
      title: finalCtaContent.title,
      description: finalCtaContent.description,
      primaryLabel: finalCtaButtons.primary.label,
      primaryUrl: finalCtaButtons.primary.url,
      secondaryLabel: finalCtaButtons.secondary.label,
      secondaryUrl: finalCtaButtons.secondary.url,
      backgroundImage: null,
      isVisible: true,
    };
  }
  const background = await mediaById("getFinalCtaSettings background", data.background_image_id);
  const alt = data.background_image_alt_en && data.background_image_alt_ar ? { en: data.background_image_alt_en, ar: data.background_image_alt_ar } : undefined;
  return {
    title: { en: data.heading_en, ar: data.heading_ar },
    description: { en: data.description_en ?? "", ar: data.description_ar ?? "" },
    primaryLabel: { en: data.primary_label_en, ar: data.primary_label_ar },
    primaryUrl: data.primary_url,
    secondaryLabel: { en: data.secondary_label_en, ar: data.secondary_label_ar },
    secondaryUrl: data.secondary_url,
    backgroundImage: background ? toMediaImage(background, { en: "", ar: "" }, { alt: alt ?? { en: "", ar: "" } }) : null,
    isVisible: data.is_visible,
  };
});

// ---------------------------------------------------------------------------
// Contact form
// ---------------------------------------------------------------------------

export interface ContactFormField {
  label: Localized;
  placeholder?: Localized;
  required: boolean;
}

export interface ContactFormFieldLabels {
  fullName: ContactFormField & { placeholder: Localized };
  phone: ContactFormField & { placeholder: Localized };
  /** Shown only when there is more than one clinic location. */
  preferredClinic: ContactFormField;
  preferredContact: ContactFormField;
  preferredDate: ContactFormField;
  message: ContactFormField & { placeholder: Localized };
}

export interface ContactFormSettings {
  fieldLabels: ContactFormFieldLabels;
  successMessage: Localized;
  errorMessage: Localized;
  whatsappTemplate: Localized;
}

const FALLBACK_FIELDS: ContactFormFieldLabels = {
  fullName: { ...contactFormContent.fields.fullName, required: true },
  phone: { ...contactFormContent.fields.phone, required: true },
  preferredClinic: { label: contactFormContent.fields.preferredClinic.label, required: false },
  preferredContact: { label: contactFormContent.fields.preferredContact.label, required: false },
  preferredDate: { ...contactFormContent.fields.preferredDate, required: false },
  message: { ...contactFormContent.fields.message, required: false },
};

function readLocalized(value: unknown, fallback: Localized): Localized {
  const v = value as Partial<Localized> | null | undefined;
  return v && typeof v.en === "string" && typeof v.ar === "string" ? { en: v.en, ar: v.ar } : fallback;
}

/** Merges the stored field_labels jsonb over the defaults, field by field, so a partial row never breaks the form. */
function readFieldLabels(raw: unknown): ContactFormFieldLabels {
  const stored = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, Record<string, unknown> | undefined>;
  const out = {} as Record<keyof ContactFormFieldLabels, ContactFormField>;
  for (const key of Object.keys(FALLBACK_FIELDS) as (keyof ContactFormFieldLabels)[]) {
    const base = FALLBACK_FIELDS[key];
    const s = stored[key] ?? {};
    out[key] = {
      label: readLocalized(s.label, base.label),
      ...(base.placeholder ? { placeholder: readLocalized(s.placeholder, base.placeholder) } : {}),
      required: typeof s.required === "boolean" ? s.required : base.required,
    };
  }
  return out as ContactFormFieldLabels;
}

/** The bundled WhatsApp message template (data/contactForm.ts), used until the CMS has one. */
export const DEFAULT_WHATSAPP_TEMPLATE: Localized = fallbackWhatsappTemplate;

export const getContactFormSettings = cache(async (): Promise<ContactFormSettings> => {
  const data = await publicRead("getContactFormSettings", (s) => s.from("contact_form_settings").select("*").eq("id", true).maybeSingle());
  if (!data) {
    return {
      fieldLabels: FALLBACK_FIELDS,
      successMessage: contactFormContent.success.description,
      errorMessage: contactFormContent.validation.fixErrors,
      whatsappTemplate: DEFAULT_WHATSAPP_TEMPLATE,
    };
  }
  return {
    fieldLabels: readFieldLabels(data.field_labels),
    successMessage: { en: data.success_message_en, ar: data.success_message_ar },
    errorMessage: { en: data.error_message_en, ar: data.error_message_ar },
    whatsappTemplate: { en: data.whatsapp_template_en, ar: data.whatsapp_template_ar },
  };
});

// ---------------------------------------------------------------------------
// Buttons & Labels
// ---------------------------------------------------------------------------

export const getUiLabels = cache(async (): Promise<UiLabels> => {
  const rows = await publicRead("getUiLabels", (s) => s.from("ui_labels").select("key, value_en, value_ar"));
  const labels: UiLabels = { ...UI_LABEL_DEFAULTS };
  for (const row of rows ?? []) {
    if (isUiLabelKey(row.key)) labels[row.key] = { en: row.value_en, ar: row.value_ar };
  }
  return labels;
});

import type { Locale } from "@/lib/types";

/**
 * Turns a URL entered in the CMS into a link: a site path ("/contact",
 * "contact", "/") is placed under the current language; full URLs and
 * tel:/mailto:/WhatsApp/#anchor links are used as they are.
 */
export function toLocaleHref(locale: Locale, url: string | null | undefined): string {
  const value = (url ?? "").trim();
  if (!value || value === "/") return `/${locale}`;
  if (/^(https?:|mailto:|tel:|#)/i.test(value)) return value;
  if (/^\/(en|ar)(\/|$)/.test(value)) return value;
  return `/${locale}/${value.replace(/^\/+/, "")}`;
}

export function isExternalHref(href: string): boolean {
  return /^https?:/i.test(href);
}

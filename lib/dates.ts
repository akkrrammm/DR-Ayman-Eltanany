import { localeTag, type Locale } from "@/lib/i18n/config";

/** "24 November 2026" in the page's language. */
export function formatArticleDate(date: string, locale: Locale): string {
  return new Date(date).toLocaleDateString(localeTag[locale], { year: "numeric", month: "long", day: "numeric" });
}

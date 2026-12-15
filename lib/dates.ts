import { localeTag, type Locale } from "@/lib/i18n/config";

/** "24 November 2026" in the page's language. */
export function formatArticleDate(date: string, locale: Locale): string {
  return new Date(date).toLocaleDateString(localeTag[locale], { year: "numeric", month: "long", day: "numeric" });
}

/**
 * Converts a "mm:ss" or "h:mm:ss" duration label (e.g. a video's `duration`
 * field) into the ISO 8601 form ("PT3M45S") schema.org's VideoObject.duration
 * expects. Returns undefined for an empty or unrecognised value — callers
 * should omit `duration` from the JSON-LD rather than fabricate one.
 */
export function toIso8601Duration(label: string): string | undefined {
  const parts = label.trim().split(":").map(Number);
  if (parts.length < 2 || parts.length > 3 || parts.some((p) => !Number.isFinite(p) || p < 0)) return undefined;
  const [hours, minutes, seconds] = parts.length === 3 ? parts : [0, parts[0], parts[1]];
  if (hours === 0 && minutes === 0 && seconds === 0) return undefined;
  return `PT${hours ? `${hours}H` : ""}${minutes ? `${minutes}M` : ""}${seconds ? `${seconds}S` : ""}`;
}

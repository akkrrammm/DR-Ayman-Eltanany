import { createClient } from "@/lib/supabase/client";
import type { MediaRow } from "@/lib/cms/media";

/**
 * Browser-side readers for the CMS screens (signed-in session, so RLS
 * applies). Each selects EVERY row — hidden and draft items included,
 * because the CMS must be able to edit them — and swaps media foreign keys
 * for their media rows so image/video pickers can preview the current file.
 * Errors are thrown, so a screen shows "couldn't load" instead of an empty
 * list that looks like lost content.
 */

type Client = ReturnType<typeof createClient>;

/** Rows of a list query, or throws with a readable message. */
export function must<R extends { data: unknown; error: { message: string } | null }>(result: R, what: string): Exclude<R["data"], null> {
  if (result.error) throw new Error(`Couldn't load ${what}: ${result.error.message}`);
  return (result.data ?? []) as Exclude<R["data"], null>;
}

/** One optional row (maybeSingle), or throws with a readable message. */
export function mustMaybe<R extends { data: unknown; error: { message: string } | null }>(result: R, what: string): R["data"] {
  if (result.error) throw new Error(`Couldn't load ${what}: ${result.error.message}`);
  return result.data;
}

export async function loadMediaMap(supabase: Client) {
  const rows = must(await supabase.from("media").select("*"), "the media library");
  return new Map(rows.map((m) => [m.id, m] as const));
}

export function attachMedia<T extends Record<string, unknown>>(row: T, mediaMap: Map<string, MediaRow>, ...fkKeys: (keyof T)[]): T {
  const next = { ...row };
  for (const key of fkKeys) {
    const id = row[key];
    if (typeof id === "string") (next as Record<string, unknown>)[key as string] = mediaMap.get(id) ?? null;
  }
  return next;
}

async function withMedia<T extends Record<string, unknown>>(
  what: string,
  query: (supabase: Client) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
  ...fkKeys: (keyof T)[]
): Promise<T[]> {
  const supabase = createClient();
  const [rows, mediaMap] = await Promise.all([query(supabase).then((r) => must(r, what)), fkKeys.length ? loadMediaMap(supabase) : new Map<string, MediaRow>()]);
  return rows.map((row) => attachMedia(row, mediaMap, ...fkKeys));
}

export const getAdminServices = () => withMedia("services", (s) => s.from("services").select("*").order("display_order"), "image_id");
export const getAdminConditions = () => withMedia("conditions", (s) => s.from("conditions").select("*").order("display_order"), "image_id");
export const getAdminCertificates = () => withMedia("certificates", (s) => s.from("certificates").select("*").order("display_order"), "image_id");
export const getAdminCareerItems = () => withMedia("career items", (s) => s.from("career_items").select("*").order("display_order"), "image_id");
export const getAdminStatistics = () => withMedia("statistics", (s) => s.from("statistics").select("*").order("display_order"));
export const getAdminFaqs = () => withMedia("FAQs", (s) => s.from("faqs").select("*").order("display_order"));
export const getAdminTrustPoints = () => withMedia("trust points", (s) => s.from("trust_points").select("*").order("display_order"));
export const getAdminVideos = () => withMedia("videos", (s) => s.from("videos").select("*").order("display_order"), "cover_media_id", "video_media_id");
export const getAdminArticles = () => withMedia("articles", (s) => s.from("articles").select("*").order("display_order"), "image_id");
export const getAdminDoctorGallery = () => withMedia("gallery photos", (s) => s.from("doctor_gallery").select("*").order("display_order"), "image_id");
export const getAdminResearchPapers = () =>
  withMedia("research papers", (s) => s.from("research_papers").select("*").order("display_order"), "image_id", "pdf_media_id");
export const getAdminReviews = () => withMedia("reviews", (s) => s.from("reviews").select("*").order("display_order"), "icon_media_id");
export const getAdminContactLocations = () =>
  withMedia("clinic locations", (s) => s.from("contact_locations").select("*").order("display_order"), "image_id");
export const getAdminNavigationItems = () => withMedia("navigation items", (s) => s.from("navigation_items").select("*").order("display_order"));
export const getAdminSocialLinks = () => withMedia("social links", (s) => s.from("social_links").select("*").order("display_order"));

export async function getAdminUiLabels() {
  const supabase = createClient();
  return must(await supabase.from("ui_labels").select("*").order("display_order"), "buttons & labels");
}

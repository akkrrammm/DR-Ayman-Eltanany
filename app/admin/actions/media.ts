import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/app/admin/actions/collections";
import type { MediaRow } from "@/lib/cms/media";

export interface ActionResult {
  ok: boolean;
  error?: string;
  id?: string;
}

// Uploading and replacing happen in lib/cms/clientMediaUpload.ts (browser
// straight to Supabase Storage). These run in the browser too, as the
// signed-in user, so RLS on media and storage.objects decides what they may change.

export async function updateMediaDetails(
  id: string,
  patch: Pick<Partial<MediaRow>, "alt_text_en" | "alt_text_ar" | "category">
): Promise<ActionResult> {
  const supabase = createClient();
  const { data, error } = await supabase.from("media").update(patch).eq("id", id).select("id");
  if (error) return { ok: false, error: friendlyError(error.message) };
  if (!data?.length) return { ok: false, error: "Nothing was saved — your session may have expired." };
  return { ok: true };
}

/** @deprecated use updateMediaDetails */
export function updateMediaAltText(id: string, altEn: string, altAr: string): Promise<ActionResult> {
  return updateMediaDetails(id, { alt_text_en: altEn || null, alt_text_ar: altAr || null });
}

export async function deleteMedia(id: string): Promise<ActionResult> {
  const supabase = createClient();
  const { data: row } = await supabase.from("media").select("bucket_id, storage_path").eq("id", id).maybeSingle();

  // Every reference to a media row is ON DELETE SET NULL, so cards that used
  // it fall back to the placeholder instead of breaking.
  const { data, error } = await supabase.from("media").delete().eq("id", id).select("id");
  if (error) return { ok: false, error: friendlyError(error.message) };
  if (!data?.length) return { ok: false, error: "Nothing was deleted — your session may have expired." };

  if (row?.bucket_id && row.storage_path) {
    await supabase.storage.from(row.bucket_id).remove([row.storage_path]);
  }
  return { ok: true };
}

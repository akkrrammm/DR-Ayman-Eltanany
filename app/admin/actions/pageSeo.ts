import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/app/admin/actions/collections";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

const NOT_SAVED = "Nothing was saved — your session may have expired. Sign out and in again.";

/** page_seo has one row per page (unique page_id); created on first save if missing. */
export async function updatePageSeo(pageId: string, patch: Record<string, unknown>): Promise<ActionResult> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("page_seo")
    .upsert({ ...patch, page_id: pageId } as never, { onConflict: "page_id" })
    .select("id");
  if (error) return { ok: false, error: friendlyError(error.message) };
  if (!data || data.length === 0) return { ok: false, error: NOT_SAVED };
  return { ok: true };
}

export type ItemSeoTable = "service_seo" | "condition_seo" | "article_seo";
const OWNER_KEY: Record<ItemSeoTable, "service_id" | "condition_id" | "article_id"> = {
  service_seo: "service_id",
  condition_seo: "condition_id",
  article_seo: "article_id",
};

/** One SEO row per service / condition / article; created on first save if missing. */
export async function updateItemSeo(table: ItemSeoTable, ownerId: string, patch: Record<string, unknown>): Promise<ActionResult> {
  const supabase = createClient();
  const key = OWNER_KEY[table];
  const { data, error } = await supabase
    .from(table)
    .upsert({ ...patch, [key]: ownerId } as never, { onConflict: key })
    .select("id");
  if (error) return { ok: false, error: friendlyError(error.message) };
  if (!data || data.length === 0) return { ok: false, error: NOT_SAVED };
  return { ok: true };
}

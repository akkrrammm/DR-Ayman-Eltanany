import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/app/admin/actions/collections";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

export async function updatePageSection(sectionId: string, content: Record<string, unknown>, isVisible: boolean): Promise<ActionResult> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("page_sections")
    .update({ content, is_visible: isVisible } as never)
    .eq("id", sectionId)
    .select("id");
  if (error) return { ok: false, error: friendlyError(error.message) };
  if (!data || data.length === 0) return { ok: false, error: "Nothing was saved — your session may have expired. Sign out and in again." };
  return { ok: true };
}

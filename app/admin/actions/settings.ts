import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/app/admin/actions/collections";

const SINGLETON_TABLES = [
  "site_settings",
  "navbar_settings",
  "footer_settings",
  "cta_settings",
  "contact_settings",
  "contact_form_settings",
] as const;
export type SettingsTable = (typeof SINGLETON_TABLES)[number];

export interface ActionResult {
  ok: boolean;
  error?: string;
}

/** Updates the single row of a singleton settings table (id = true). RLS decides whether the user may. */
export async function updateSettings(table: string, patch: Record<string, unknown>): Promise<ActionResult> {
  if (!(SINGLETON_TABLES as readonly string[]).includes(table)) {
    return { ok: false, error: `"${table}" is not a settings table.` };
  }
  const supabase = createClient();
  const { data, error } = await supabase
    .from(table as SettingsTable)
    .update(patch as never)
    .eq("id", true)
    .select("id");
  if (error) return { ok: false, error: friendlyError(error.message) };
  if (!data || data.length === 0) return { ok: false, error: "Nothing was saved — your session may have expired. Sign out and in again." };
  return { ok: true };
}

/** Saves fields that live in several settings tables, one table at a time. */
export async function updateSettingsMany(parts: { table: SettingsTable; patch: Record<string, unknown> }[]): Promise<ActionResult> {
  for (const part of parts) {
    const result = await updateSettings(part.table, part.patch);
    if (!result.ok) return result;
  }
  return { ok: true };
}

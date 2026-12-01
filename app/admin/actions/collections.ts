import { createClient } from "@/lib/supabase/client";

/**
 * One generic, table-agnostic set of CRUD actions backing every "Content"
 * collection screen and the Navigation / Social Links lists under Global
 * Settings. These run in the browser with the signed-in user's session.
 *
 * This is safe specifically BECAUSE authorization lives in Postgres RLS
 * (every table's "Admins can manage X" policy in supabase/migrations), not
 * in this code: the table name is never trusted as a capability, it's just
 * routing. A non-CMS session gets a database-level permission error.
 */
const ALLOWED_TABLES = [
  "services",
  "service_seo",
  "conditions",
  "condition_seo",
  "certificates",
  "career_items",
  "statistics",
  "faqs",
  "trust_points",
  "videos",
  "articles",
  "article_seo",
  "navigation_items",
  "social_links",
  "contact_locations",
  "doctor_gallery",
  "research_papers",
  "reviews",
] as const;

export type CollectionTable = (typeof ALLOWED_TABLES)[number];

function assertAllowed(table: string): asserts table is CollectionTable {
  if (!(ALLOWED_TABLES as readonly string[]).includes(table)) {
    throw new Error(`"${table}" is not an editable CMS collection.`);
  }
}

export interface ActionResult {
  ok: boolean;
  error?: string;
  id?: string;
}

const NOT_SAVED = "Nothing was saved — this item may have been deleted, or your session expired. Reload the page, or sign out and in again.";

/** Database errors in words an editor can act on. */
export function friendlyError(message: string): string {
  if (/duplicate key.*slug/i.test(message)) return "That slug is already used by another item. Slugs must be unique.";
  if (/duplicate key/i.test(message)) return "An item with the same unique value already exists.";
  if (/row-level security|permission denied|42501/i.test(message)) return "You don't have permission to change this. Your session may have expired: sign out and in again.";
  if (/violates not-null constraint.*"(\w+)"/i.test(message)) return `A required field is empty (${message.match(/"(\w+)"/)?.[1]}).`;
  if (/PGRST116|no\) rows returned|0 rows/i.test(message)) return NOT_SAVED;
  if (/Failed to fetch|NetworkError/i.test(message)) return "Couldn't reach the database. Check your internet connection and try again.";
  return message;
}

export async function upsertCollectionRow(table: string, values: Record<string, unknown>): Promise<ActionResult> {
  assertAllowed(table);
  const supabase = createClient();

  const { id, ...patch } = values as { id?: string } & Record<string, unknown>;
  // Never send read-only bookkeeping columns back.
  delete patch.created_at;
  delete patch.updated_at;

  // `table` is a runtime-dynamic union (see ALLOWED_TABLES) — Supabase's
  // per-table types can't be checked against a generic patch here. RLS and
  // NOT NULL/CHECK constraints are the real safety boundary.
  const query = id
    ? supabase.from(table).update(patch as never).eq("id", id).select("id").single()
    : supabase.from(table).insert(patch as never).select("id").single();

  const { data, error } = await query;
  if (error) return { ok: false, error: friendlyError(error.message) };
  return { ok: true, id: (data as { id?: string } | null)?.id };
}

export async function deleteCollectionRow(table: string, id: string): Promise<ActionResult> {
  assertAllowed(table);
  const supabase = createClient();
  const { data, error } = await supabase.from(table).delete().eq("id", id).select("id");
  if (error) return { ok: false, error: friendlyError(error.message) };
  if (!data || data.length === 0) return { ok: false, error: NOT_SAVED };
  return { ok: true };
}

export async function reorderCollectionRows(table: string, orderedIds: string[]): Promise<ActionResult> {
  assertAllowed(table);
  const supabase = createClient();
  const results = await Promise.all(
    orderedIds.map((id, index) => supabase.from(table).update({ display_order: index + 1 } as never).eq("id", id))
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) return { ok: false, error: friendlyError(failed.error.message) };
  return { ok: true };
}

export async function toggleCollectionField(table: string, id: string, field: string, value: boolean): Promise<ActionResult> {
  assertAllowed(table);
  const supabase = createClient();
  const { data, error } = await supabase.from(table).update({ [field]: value } as never).eq("id", id).select("id");
  if (error) return { ok: false, error: friendlyError(error.message) };
  if (!data || data.length === 0) return { ok: false, error: NOT_SAVED };
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Many-to-many links (Related Services <-> Related Conditions)
// ---------------------------------------------------------------------------

export interface RelationConfig {
  junction: "service_condition_links";
  ownKey: "service_id" | "condition_id";
  otherKey: "service_id" | "condition_id";
}

export async function getRelatedIds(relation: RelationConfig, ownId: string): Promise<string[]> {
  const supabase = createClient();
  const { data, error } = await supabase.from(relation.junction).select("service_id, condition_id").eq(relation.ownKey, ownId);
  if (error) throw new Error(friendlyError(error.message));
  return (data ?? []).map((row) => row[relation.otherKey]);
}

/** Replaces this item's links with exactly `ids`. */
export async function setRelatedIds(relation: RelationConfig, ownId: string, ids: string[]): Promise<ActionResult> {
  const supabase = createClient();
  const current = await getRelatedIds(relation, ownId).catch(() => null);
  if (current === null) return { ok: false, error: "Couldn't read the current related items." };
  const toAdd = ids.filter((id) => !current.includes(id));
  const toRemove = current.filter((id) => !ids.includes(id));
  if (toRemove.length) {
    const { error } = await supabase.from(relation.junction).delete().eq(relation.ownKey, ownId).in(relation.otherKey, toRemove);
    if (error) return { ok: false, error: friendlyError(error.message) };
  }
  if (toAdd.length) {
    const rows = toAdd.map((other) => ({ [relation.ownKey]: ownId, [relation.otherKey]: other }) as { service_id: string; condition_id: string });
    const { error } = await supabase.from(relation.junction).insert(rows);
    if (error) return { ok: false, error: friendlyError(error.message) };
  }
  return { ok: true };
}

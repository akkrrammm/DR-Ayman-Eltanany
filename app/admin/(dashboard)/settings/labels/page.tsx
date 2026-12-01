"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/app/admin/actions/collections";
import { getAdminUiLabels } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { inputClasses } from "@/components/admin/CollectionManager";
import { LIVE_SOON, useFeedback, useUnsavedChanges } from "@/components/admin/feedback";
import type { Tables } from "@/lib/supabase/types";
import { cn } from "@/lib/utils";

type LabelRow = Tables<"ui_labels">;

export default function AdminLabelsPage() {
  const rows = useAdminData(getAdminUiLabels);
  if (rows === undefined) return <AdminLoading />;
  return <LabelsEditor initial={rows} />;
}

function LabelsEditor({ initial }: { initial: LabelRow[] }) {
  const { toast } = useFeedback();
  const [rows, setRows] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);

  const changed = rows.filter((row, i) => row.value_en !== saved[i].value_en || row.value_ar !== saved[i].value_ar);
  useUnsavedChanges(changed.length > 0);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, LabelRow[]>();
    for (const row of rows) {
      if (q && ![row.value_en, row.value_ar, row.description, row.group_name].some((v) => v.toLowerCase().includes(q))) continue;
      map.set(row.group_name, [...(map.get(row.group_name) ?? []), row]);
    }
    return [...map.entries()];
  }, [rows, query]);

  function update(key: string, field: "value_en" | "value_ar", value: string) {
    setRows((prev) => prev.map((row) => (row.key === key ? { ...row, [field]: value } : row)));
  }

  async function save() {
    if (changed.some((row) => !row.value_en.trim() || !row.value_ar.trim())) {
      toast("error", "Every label needs text in both English and Arabic.");
      return;
    }
    setSaving(true);
    const supabase = createClient();
    for (const row of changed) {
      const { data, error } = await supabase.from("ui_labels").update({ value_en: row.value_en.trim(), value_ar: row.value_ar.trim() }).eq("key", row.key).select("key");
      if (error || !data?.length) {
        setSaving(false);
        toast("error", `Couldn't save “${row.description}”`, error ? friendlyError(error.message) : "Your session may have expired.");
        return;
      }
    }
    setSaving(false);
    setSaved(rows);
    toast("success", `Saved ${changed.length} label${changed.length === 1 ? "" : "s"}`, LIVE_SOON);
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <h1 className="text-xl font-bold text-brand-navy">Buttons &amp; Labels</h1>
          <p className="mt-1 text-sm text-brand-muted">
            The small shared text around the site — button and link labels, form messages, footer headings and the names
            screen readers announce. Each one is used everywhere it appears. Page-specific headings and buttons are edited
            on their own page under Pages.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {changed.length > 0 && (
            <button type="button" onClick={() => setRows(saved)} className="text-xs font-semibold text-brand-muted hover:text-brand-ink">
              Discard changes
            </button>
          )}
          <button type="button" onClick={save} disabled={saving || changed.length === 0} className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-glass disabled:opacity-50">
            {saving ? "Saving…" : changed.length ? `Save ${changed.length} change${changed.length === 1 ? "" : "s"}` : "Saved"}
          </button>
        </div>
      </div>

      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search labels…" aria-label="Search labels" className={cn(inputClasses, "mt-5 max-w-sm")} />

      <div className="mt-6 flex flex-col gap-8">
        {groups.length === 0 && <p className="glass-panel rounded-xl p-6 text-center text-sm text-brand-muted">No labels match your search.</p>}
        {groups.map(([group, items]) => (
          <section key={group}>
            <h2 className="text-sm font-bold uppercase tracking-wide text-brand-ink-soft">{group}</h2>
            <div className="mt-3 flex flex-col gap-2">
              {items.map((row) => {
                const isChanged = changed.some((c) => c.key === row.key);
                return (
                  <div key={row.key} className={cn("glass-panel grid gap-3 rounded-xl p-4 md:grid-cols-[1fr_1fr_1fr]", isChanged && "ring-1 ring-brand-accent/50")}>
                    <p className="text-xs text-brand-muted">{row.description}</p>
                    <label className="text-xs font-semibold text-brand-ink">
                      English
                      <input value={row.value_en} onChange={(e) => update(row.key, "value_en", e.target.value)} className={cn(inputClasses, "mt-1")} dir="ltr" lang="en" />
                    </label>
                    <label className="text-xs font-semibold text-brand-ink" dir="rtl">
                      العربية
                      <input value={row.value_ar} onChange={(e) => update(row.key, "value_ar", e.target.value)} className={cn(inputClasses, "mt-1")} dir="rtl" lang="ar" />
                    </label>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

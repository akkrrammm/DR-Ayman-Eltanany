"use client";

import { useState, type ReactNode } from "react";
import { updateSettings, type SettingsTable } from "@/app/admin/actions/settings";
import { FieldInput, type FieldConfig } from "@/components/admin/CollectionManager";
import { LIVE_SOON, useFeedback, useUnsavedChanges } from "@/components/admin/feedback";
import type { MediaRow } from "@/lib/cms/media";
import { cn } from "@/lib/utils";

type Values = Record<string, unknown>;

interface SettingsFormProps {
  /** The single-row table this form saves to. Ignored when `save` is given. */
  table?: SettingsTable;
  title: string;
  description?: ReactNode;
  fields: FieldConfig[];
  initialValues: Values;
  /** Custom save, for screens whose fields live in more than one table. Receives ids, not media rows. */
  save?: (payload: Values) => Promise<{ ok: boolean; error?: string }>;
  /** Extra content rendered below the form — e.g. the navigation items list on the Navbar screen. */
  children?: ReactNode;
}

function toPayload(values: Values, fields: FieldConfig[]): Values {
  const payload: Values = {};
  for (const f of fields) {
    for (const key of f.bilingual ? [`${f.key}_en`, `${f.key}_ar`] : [f.key]) {
      const value = values[key];
      payload[key] = f.type === "media" ? (value && typeof value === "object" ? (value as MediaRow).id : (value ?? null)) : value;
    }
  }
  return payload;
}

/**
 * One reusable "edit the single row" form for every Global Settings and
 * Global SEO screen. Same field types and English / Arabic tabs as the
 * content editors; only the fields listed are ever sent to the database.
 */
export function SettingsForm({ table, title, description, fields, initialValues, save, children }: SettingsFormProps) {
  const { toast } = useFeedback();
  const [values, setValues] = useState<Values>(initialValues);
  const [saved, setSaved] = useState<Values>(initialValues);
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const generalFields = fields.filter((f) => !f.bilingual);
  const bilingualFields = fields.filter((f) => f.bilingual);
  const dirty = JSON.stringify(toPayload(values, fields)) !== JSON.stringify(toPayload(saved, fields));
  useUnsavedChanges(dirty);

  function setField(key: string, v: unknown) {
    setValues((prev) => ({ ...prev, [key]: v }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  async function handleSave() {
    const found: Record<string, string> = {};
    for (const f of fields.filter((x) => x.required)) {
      for (const key of f.bilingual ? [`${f.key}_en`, `${f.key}_ar`] : [f.key]) {
        const v = values[key];
        if (v === null || v === undefined || (typeof v === "string" && !v.trim())) found[key] = "Required.";
      }
    }
    setErrors(found);
    if (Object.keys(found).length) {
      if (Object.keys(found).some((k) => k.endsWith("_en"))) setLang("en");
      else if (Object.keys(found).some((k) => k.endsWith("_ar"))) setLang("ar");
      toast("error", "Please fill in the required fields.");
      return;
    }
    setSaving(true);
    const payload = toPayload(values, fields);
    const result = save ? await save(payload) : table ? await updateSettings(table, payload) : { ok: false, error: "Nothing to save to." };
    setSaving(false);
    if (!result.ok) {
      toast("error", `Couldn't save ${title}`, result.error);
      return;
    }
    setSaved(values);
    toast("success", `Saved ${title}`, LIVE_SOON);
  }

  const langErrors = (l: "en" | "ar") => Object.keys(errors).filter((k) => k.endsWith(`_${l}`)).length;

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <h1 className="text-xl font-bold text-brand-navy">{title}</h1>
          {description && <div className="mt-1 text-sm text-brand-muted">{description}</div>}
        </div>
        <div className="flex items-center gap-3">
          {dirty && (
            <button type="button" onClick={() => setValues(saved)} className="text-xs font-semibold text-brand-muted hover:text-brand-ink">
              Discard changes
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !dirty}
            className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-glass hover:-translate-y-0.5 hover:shadow-glass-lg disabled:opacity-50"
          >
            {saving ? "Saving…" : dirty ? "Save Changes" : "Saved"}
          </button>
        </div>
      </div>

      {generalFields.length > 0 && (
        <div className="glass-panel mt-6 flex flex-col gap-4 rounded-2xl p-5">
          {generalFields.map((f) => (
            <FieldInput key={f.key} field={f} value={values[f.key]} error={errors[f.key]} onChange={(v) => setField(f.key, v)} />
          ))}
        </div>
      )}

      {bilingualFields.length > 0 && (
        <>
          <div className="mt-6 inline-flex rounded-full bg-white/60 p-1" role="tablist" aria-label="Language">
            {(["en", "ar"] as const).map((l) => (
              <button
                key={l}
                type="button"
                role="tab"
                aria-selected={lang === l}
                onClick={() => setLang(l)}
                className={cn("rounded-full px-4 py-1.5 text-xs font-bold", lang === l ? "bg-brand-navy text-white" : "text-brand-muted")}
              >
                {l === "en" ? "English" : "العربية"}
                {langErrors(l) > 0 && <span className="ms-1.5 rounded-full bg-danger px-1.5 text-[10px] text-white">{langErrors(l)}</span>}
              </button>
            ))}
          </div>
          <div className="glass-panel mt-3 flex flex-col gap-4 rounded-2xl p-5" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
            {bilingualFields.map((f) => {
              const key = `${f.key}_${lang}`;
              return <FieldInput key={key} field={{ ...f, key }} value={values[key]} error={errors[key]} dir={lang === "ar" ? "rtl" : "ltr"} onChange={(v) => setField(key, v)} />;
            })}
          </div>
        </>
      )}

      {children && <div className="mt-8 border-t border-brand-line/70 pt-8">{children}</div>}
    </div>
  );
}

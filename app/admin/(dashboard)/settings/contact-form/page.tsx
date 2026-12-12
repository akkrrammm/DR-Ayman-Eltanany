"use client";

import Link from "next/link";
import { useState } from "react";
import { getContactFormSettings } from "@/lib/cms/adminSettingsQueries";
import { updateSettings } from "@/app/admin/actions/settings";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { inputClasses } from "@/components/admin/CollectionManager";
import { LIVE_SOON, useFeedback, useUnsavedChanges } from "@/components/admin/feedback";
import { buildWhatsAppMessage } from "@/lib/cms/whatsapp";
import { cn } from "@/lib/utils";

type Lang = "en" | "ar";
type L = { en: string; ar: string };
interface FieldSetting {
  label: L;
  placeholder?: L;
  required: boolean;
}
type FieldKey = "fullName" | "phone" | "preferredClinic" | "preferredContact" | "preferredDate" | "message";

const FIELDS: { key: FieldKey; name: string; placeholder: boolean; canBeOptional: boolean }[] = [
  { key: "fullName", name: "Full name", placeholder: true, canBeOptional: true },
  { key: "phone", name: "Phone number", placeholder: true, canBeOptional: true },
  { key: "preferredClinic", name: "Preferred clinic (choice buttons, shown when there is more than one clinic)", placeholder: false, canBeOptional: true },
  { key: "preferredContact", name: "Preferred contact method (choice buttons)", placeholder: false, canBeOptional: false },
  { key: "preferredDate", name: "Preferred appointment date", placeholder: false, canBeOptional: true },
  { key: "message", name: "Message / reason for visit", placeholder: true, canBeOptional: true },
];

const DEFAULT_REQUIRED: Record<FieldKey, boolean> = { fullName: true, phone: true, preferredClinic: false, preferredContact: false, preferredDate: false, message: false };

interface FormState {
  fields: Record<FieldKey, FieldSetting>;
  success: L;
  error: L;
  template: L;
}

function asL(value: unknown): L {
  const v = value as Partial<L> | null | undefined;
  return { en: typeof v?.en === "string" ? v.en : "", ar: typeof v?.ar === "string" ? v.ar : "" };
}

function readState(row: Record<string, unknown> | null): FormState {
  const raw = (row?.field_labels ?? {}) as Record<string, Record<string, unknown>>;
  const fields = {} as Record<FieldKey, FieldSetting>;
  for (const f of FIELDS) {
    const stored = raw[f.key] ?? {};
    fields[f.key] = {
      label: asL(stored.label),
      ...(f.placeholder ? { placeholder: asL(stored.placeholder) } : {}),
      required: typeof stored.required === "boolean" ? stored.required : DEFAULT_REQUIRED[f.key],
    };
  }
  return {
    fields,
    success: { en: String(row?.success_message_en ?? ""), ar: String(row?.success_message_ar ?? "") },
    error: { en: String(row?.error_message_en ?? ""), ar: String(row?.error_message_ar ?? "") },
    template: { en: String(row?.whatsapp_template_en ?? ""), ar: String(row?.whatsapp_template_ar ?? "") },
  };
}

const PLACEHOLDERS = ["{{name}}", "{{phone}}", "{{clinic}}", "{{contactMethod}}", "{{date}}", "{{message}}"];
const SAMPLE = { en: { name: "Ahmed Hassan", phone: "+20 100 123 4567", clinic: "Madinaty Clinic", contactMethod: "WhatsApp", date: "2026-12-01", message: "Knee pain when climbing stairs." }, ar: { name: "أحمد حسن", phone: "+20 100 123 4567", clinic: "عيادة مدينتي", contactMethod: "واتساب", date: "2026-12-01", message: "ألم في الركبة عند صعود السلم." } };

export default function AdminContactFormSettingsPage() {
  const row = useAdminData(getContactFormSettings);
  if (row === undefined) return <AdminLoading />;
  return <ContactFormEditor initial={readState(row as Record<string, unknown> | null)} />;
}

function ContactFormEditor({ initial }: { initial: FormState }) {
  const { toast } = useFeedback();
  const [state, setState] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [lang, setLang] = useState<Lang>("en");
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(state) !== JSON.stringify(saved);
  useUnsavedChanges(dirty);

  const setField = (key: FieldKey, patch: Partial<FieldSetting>) => setState((prev) => ({ ...prev, fields: { ...prev.fields, [key]: { ...prev.fields[key], ...patch } } }));
  const setText = (key: "success" | "error" | "template", value: string) => setState((prev) => ({ ...prev, [key]: { ...prev[key], [lang]: value } }));

  async function save() {
    const missing = FIELDS.filter((f) => !state.fields[f.key].label.en.trim() || !state.fields[f.key].label.ar.trim());
    if (missing.length || !state.template.en.trim() || !state.template.ar.trim()) {
      toast("error", "Every field needs a label, and the WhatsApp message a template, in both languages.");
      return;
    }
    setSaving(true);
    const result = await updateSettings("contact_form_settings", {
      field_labels: state.fields,
      success_message_en: state.success.en,
      success_message_ar: state.success.ar,
      error_message_en: state.error.en,
      error_message_ar: state.error.ar,
      whatsapp_template_en: state.template.en,
      whatsapp_template_ar: state.template.ar,
    });
    setSaving(false);
    if (!result.ok) {
      toast("error", "Couldn't save the contact form", result.error);
      return;
    }
    setSaved(state);
    toast("success", "Saved the contact form", LIVE_SOON);
  }

  const dir = lang === "ar" ? "rtl" : "ltr";
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <h1 className="text-xl font-bold text-brand-navy">Contact Form</h1>
          <div className="mt-1 text-sm text-brand-muted">
            The appointment form on the Contact page. When a patient submits it, the site checks the required fields, fills
            in the WhatsApp message below and opens WhatsApp addressed to the number in{" "}
            <Link href="/admin/settings/contact" className="font-semibold text-brand-accent-strong hover:underline">Contact Information</Link>.
            Nothing is stored or sent anywhere else. The form&apos;s title and description are in{" "}
            <Link href="/admin/pages/contact" className="font-semibold text-brand-accent-strong hover:underline">Pages → Contact Us</Link>; its button and error texts in{" "}
            <Link href="/admin/settings/labels" className="font-semibold text-brand-accent-strong hover:underline">Buttons &amp; Labels</Link>.
          </div>
        </div>
        <div className="flex items-center gap-3">
          {dirty && (
            <button type="button" onClick={() => setState(saved)} className="text-xs font-semibold text-brand-muted hover:text-brand-ink">
              Discard changes
            </button>
          )}
          <button type="button" onClick={save} disabled={saving || !dirty} className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-glass disabled:opacity-50">
            {saving ? "Saving…" : dirty ? "Save Changes" : "Saved"}
          </button>
        </div>
      </div>

      <div className="mt-6 inline-flex rounded-full bg-white/60 p-1" role="tablist" aria-label="Language">
        {(["en", "ar"] as const).map((l) => (
          <button key={l} type="button" role="tab" aria-selected={lang === l} onClick={() => setLang(l)} className={cn("rounded-full px-4 py-1.5 text-xs font-bold", lang === l ? "bg-brand-navy text-white" : "text-brand-muted")}>
            {l === "en" ? "English" : "العربية"}
          </button>
        ))}
      </div>

      <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-brand-ink-soft">Fields</h2>
      <div className="mt-3 flex flex-col gap-3">
        {FIELDS.map((f) => {
          const setting = state.fields[f.key];
          return (
            <div key={f.key} className="glass-panel rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-brand-navy">{f.name}</p>
                {f.canBeOptional ? (
                  <label className="flex items-center gap-2 text-xs font-semibold text-brand-ink">
                    <input type="checkbox" checked={setting.required} onChange={(e) => setField(f.key, { required: e.target.checked })} />
                    Required
                  </label>
                ) : (
                  <span className="text-xs text-brand-muted">Always has a value</span>
                )}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2" dir={dir} lang={lang}>
                <label className="text-xs font-semibold text-brand-ink">
                  Label
                  <input value={setting.label[lang]} onChange={(e) => setField(f.key, { label: { ...setting.label, [lang]: e.target.value } })} className={cn(inputClasses, "mt-1")} />
                </label>
                {setting.placeholder && (
                  <label className="text-xs font-semibold text-brand-ink">
                    Placeholder (example text inside the box)
                    <input value={setting.placeholder[lang]} onChange={(e) => setField(f.key, { placeholder: { ...setting.placeholder!, [lang]: e.target.value } })} className={cn(inputClasses, "mt-1")} />
                  </label>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="mt-8 text-sm font-bold uppercase tracking-wide text-brand-ink-soft">Messages</h2>
      <div className="glass-panel mt-3 grid gap-4 rounded-2xl p-5 sm:grid-cols-2" dir={dir} lang={lang}>
        <label className="text-sm font-semibold text-brand-ink">
          Shown when required fields are missing
          <textarea rows={3} value={state.error[lang]} onChange={(e) => setText("error", e.target.value)} className={cn(inputClasses, "mt-1.5 resize-y")} />
        </label>
        <label className="text-sm font-semibold text-brand-ink">
          Shown after WhatsApp opens
          <textarea rows={3} value={state.success[lang]} onChange={(e) => setText("success", e.target.value)} className={cn(inputClasses, "mt-1.5 resize-y")} />
        </label>
      </div>

      <h2 className="mt-8 text-sm font-bold uppercase tracking-wide text-brand-ink-soft">WhatsApp message</h2>
      <div className="glass-panel mt-3 grid gap-4 rounded-2xl p-5 lg:grid-cols-2">
        <div dir={dir} lang={lang}>
          <label htmlFor="wa-template" className="text-sm font-semibold text-brand-ink">Template</label>
          <textarea id="wa-template" rows={10} value={state.template[lang]} onChange={(e) => setText("template", e.target.value)} className={cn(inputClasses, "mt-1.5 resize-y font-mono text-xs")} />
          <p className="mt-1 text-xs text-brand-muted" dir="ltr">
            Placeholders, replaced with the patient&apos;s answers: {PLACEHOLDERS.join(" ")}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-brand-ink">Example message</p>
          <pre dir={dir} className="mt-1.5 whitespace-pre-wrap rounded-xl bg-surface-alt p-4 font-sans text-xs leading-relaxed text-brand-ink">
            {buildWhatsAppMessage(state.template[lang], SAMPLE[lang])}
          </pre>
        </div>
      </div>
    </div>
  );
}

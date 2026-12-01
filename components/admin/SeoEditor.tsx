"use client";

import { useState } from "react";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { inputClasses } from "@/components/admin/CollectionManager";
import { LIVE_SOON, useFeedback, useUnsavedChanges } from "@/components/admin/feedback";
import type { MediaRow } from "@/lib/cms/media";
import { cn } from "@/lib/utils";

type Values = Record<string, unknown>;

export interface SeoEditorOptions {
  /** OG title/description fields (pages and articles). */
  og: boolean;
  /** Twitter/X title/description/image (pages). */
  twitter: boolean;
}

interface SeoEditorProps {
  /** What the search result would show when a field is left empty. */
  fallback: { title: { en: string; ar: string }; description: { en: string; ar: string } };
  /** The page's address, shown in the search preview, e.g. https://…/en/services/knee-surgery (per language). */
  url: { en: string; ar: string };
  initial: Values;
  options: SeoEditorOptions;
  onSave: (payload: Values) => Promise<{ ok: boolean; error?: string }>;
  heading: string;
  /** Extra information shown above the fields (status, slug, links). */
  info?: React.ReactNode;
}

const MEDIA_KEYS = ["og_image_id", "twitter_image_id"];
const TEXT_KEYS = ["seo_title", "meta_description", "og_title", "og_description", "twitter_title", "twitter_description"];

function toPayload(values: Values, options: SeoEditorOptions): Values {
  const payload: Values = {
    canonical_url: (values.canonical_url as string | null)?.trim() || null,
    is_indexed: values.is_indexed !== false,
    is_followed: values.is_followed !== false,
  };
  for (const base of TEXT_KEYS) {
    if ((base.startsWith("og_") && !options.og) || (base.startsWith("twitter_") && !options.twitter)) continue;
    for (const l of ["en", "ar"]) payload[`${base}_${l}`] = ((values[`${base}_${l}`] as string | null) ?? "").trim() || null;
  }
  for (const key of MEDIA_KEYS) {
    if (key === "twitter_image_id" && !options.twitter) continue;
    const v = values[key];
    payload[key] = v && typeof v === "object" ? (v as MediaRow).id : (v ?? null);
  }
  return payload;
}

function Counter({ value, ideal }: { value: string; ideal: [number, number] }) {
  const n = value.length;
  const tone = n === 0 ? "text-brand-muted" : n < ideal[0] || n > ideal[1] ? "text-brand-accent-strong" : "text-brand-navy";
  return (
    <span className={cn("text-[11px] font-semibold", tone)}>
      {n} / {ideal[0]}–{ideal[1]} characters
    </span>
  );
}

/**
 * Edits one page's or item's SEO: search title and description, social
 * sharing title/description/image, canonical address and robots, in both
 * languages — with a live preview of how it looks in search results.
 */
export function SeoEditor({ fallback, url, initial, options, onSave, heading, info }: SeoEditorProps) {
  const { toast } = useFeedback();
  const [values, setValues] = useState<Values>(initial);
  const [saved, setSaved] = useState<Values>(initial);
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(toPayload(values, options)) !== JSON.stringify(toPayload(saved, options));
  useUnsavedChanges(dirty);

  const set = (key: string, v: unknown) => setValues((prev) => ({ ...prev, [key]: v }));
  const text = (key: string) => (values[`${key}_${lang}`] as string | null) ?? "";

  async function save() {
    setSaving(true);
    const result = await onSave(toPayload(values, options));
    setSaving(false);
    if (!result.ok) {
      toast("error", `Couldn't save the SEO for ${heading}`, result.error);
      return;
    }
    setSaved(values);
    toast("success", `Saved the SEO for ${heading}`, LIVE_SOON);
  }

  const previewTitle = text("seo_title") || fallback.title[lang];
  const previewDescription = text("meta_description") || fallback.description[lang];
  const field = (key: string, label: string, rows: number, ideal: [number, number] | null, help?: string) => (
    <div>
      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={`seo-${key}`} className="text-sm font-semibold text-brand-ink">
          {label}
        </label>
        {ideal && <Counter value={text(key)} ideal={ideal} />}
      </div>
      <textarea id={`seo-${key}`} rows={rows} value={text(key)} onChange={(e) => set(`${key}_${lang}`, e.target.value)} className={cn(inputClasses, "resize-y")} />
      {help && <p className="mt-1 text-xs text-brand-muted">{help}</p>}
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-lg font-bold text-brand-navy">{heading}</h2>
        <div className="flex items-center gap-3">
          {dirty && (
            <button type="button" onClick={() => setValues(saved)} className="text-xs font-semibold text-brand-muted hover:text-brand-ink">
              Discard changes
            </button>
          )}
          <button type="button" onClick={save} disabled={saving || !dirty} className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-glass disabled:opacity-50">
            {saving ? "Saving…" : dirty ? "Save SEO" : "Saved"}
          </button>
        </div>
      </div>
      {info && <div className="mt-2 text-xs text-brand-muted">{info}</div>}

      <div className="mt-4 inline-flex rounded-full bg-white/60 p-1" role="tablist" aria-label="Language">
        {(["en", "ar"] as const).map((l) => (
          <button key={l} type="button" role="tab" aria-selected={lang === l} onClick={() => setLang(l)} className={cn("rounded-full px-4 py-1.5 text-xs font-bold", lang === l ? "bg-brand-navy text-white" : "text-brand-muted")}>
            {l === "en" ? "English" : "العربية"}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl bg-white p-4 shadow-glass" dir={lang === "ar" ? "rtl" : "ltr"}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-muted">Search result preview</p>
        <p className="mt-2 truncate text-xs text-brand-ink-soft" dir="ltr">{url[lang]}</p>
        <p className="mt-0.5 line-clamp-1 text-lg font-medium text-brand-navy">{previewTitle}</p>
        <p className="mt-0.5 line-clamp-2 text-sm text-brand-ink-soft">{previewDescription}</p>
      </div>

      <div className="glass-panel mt-4 flex flex-col gap-4 rounded-2xl p-5" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
        {field("seo_title", "SEO Title", 1, [30, 60], `Empty = “${fallback.title[lang]}”.`)}
        {field("meta_description", "Meta Description", 3, [70, 160], "The text under the title in search results. Empty = the default description.")}
        {options.og && field("og_title", "Social Share Title (Open Graph)", 1, null, "Facebook, WhatsApp, LinkedIn… Empty = the SEO title.")}
        {options.og && field("og_description", "Social Share Description", 2, null, "Empty = the meta description.")}
        {options.twitter && field("twitter_title", "X (Twitter) Title", 1, null, "Empty = the social share title.")}
        {options.twitter && field("twitter_description", "X (Twitter) Description", 2, null, "Empty = the social share description.")}
      </div>

      <div className="glass-panel mt-4 flex flex-col gap-5 rounded-2xl p-5">
        <MediaPicker label="Social Share Image (Open Graph)" bucket="media" category="seo" value={values.og_image_id && typeof values.og_image_id === "object" ? (values.og_image_id as MediaRow) : null} onChange={(m) => set("og_image_id", m)} />
        <p className="-mt-3 text-xs text-brand-muted">1200 × 630 px works best. Empty = the item&apos;s own image, or the default from Global SEO.</p>
        {options.twitter && (
          <>
            <MediaPicker label="X (Twitter) Image" bucket="media" category="seo" value={values.twitter_image_id && typeof values.twitter_image_id === "object" ? (values.twitter_image_id as MediaRow) : null} onChange={(m) => set("twitter_image_id", m)} />
            <p className="-mt-3 text-xs text-brand-muted">Empty = the social share image.</p>
          </>
        )}
        <div>
          <label htmlFor="seo-canonical" className="mb-1.5 block text-sm font-semibold text-brand-ink">
            Canonical URL (advanced, optional)
          </label>
          <input id="seo-canonical" dir="ltr" value={(values.canonical_url as string | null) ?? ""} onChange={(e) => set("canonical_url", e.target.value)} className={inputClasses} />
          <p className="mt-1 text-xs text-brand-muted">
            Leave empty: each language version is its own canonical page. Only set this to point search engines at a different page that holds the same content; such pages are left out of the sitemap.
          </p>
        </div>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-brand-ink">
            <input type="checkbox" checked={values.is_indexed !== false} onChange={(e) => set("is_indexed", e.target.checked)} />
            Show in search results (index)
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-brand-ink">
            <input type="checkbox" checked={values.is_followed !== false} onChange={(e) => set("is_followed", e.target.checked)} />
            Let search engines follow its links (follow)
          </label>
        </div>
      </div>
    </div>
  );
}

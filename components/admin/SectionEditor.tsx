"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { updatePageSection } from "@/app/admin/actions/pageSections";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { inputClasses } from "@/components/admin/CollectionManager";
import { LIVE_SOON, useFeedback, useUnsavedChanges } from "@/components/admin/feedback";
import {
  ALWAYS_VISIBLE,
  PAGE_SECTION_LABELS,
  SECTION_COLLECTIONS,
  SECTION_LABELS,
  SECTION_NOTES,
  SECTION_SCHEMAS,
  selectionNote,
  type SectionFieldDef,
} from "@/lib/cms/sectionSchemas";
import { getPath, setPath } from "@/lib/cms/jsonPath";
import type { MediaRow } from "@/lib/cms/media";
import { cn } from "@/lib/utils";

interface SectionEditorProps {
  id: string;
  pageSlug: string;
  sectionType: string;
  /** Position on the page (1 = top). */
  position: number;
  /** Content with every media id already swapped for its media row (see PageEditor). */
  initialContent: Record<string, unknown>;
  initialVisible: boolean;
  /** Populates every "video_ref" field's dropdown — see sectionSchemas.ts. */
  videoOptions?: { id: string; title: string }[];
  /** Extra editor rendered inside the section (e.g. the Why Choose Us points). */
  children?: ReactNode;
}

/** Media fields hold the media row while editing; the database stores its id. Blank list lines are dropped. */
function toStored(content: Record<string, unknown>, schema: SectionFieldDef[]): Record<string, unknown> {
  let next = content;
  for (const f of schema) {
    if (f.type === "media") {
      const current = getPath(next, f.path);
      next = setPath(next, f.path, current && typeof current === "object" ? (current as MediaRow).id : (current ?? null));
    }
    if (f.type === "stringArray") {
      for (const path of f.bilingual ? [`${f.path}.en`, `${f.path}.ar`] : [f.path]) {
        const lines = getPath(next, path);
        if (Array.isArray(lines)) next = setPath(next, path, (lines as string[]).map((l) => l.trim()).filter(Boolean));
      }
    }
  }
  return next;
}

export function SectionEditor({ id, pageSlug, sectionType, position, initialContent, initialVisible, videoOptions = [], children }: SectionEditorProps) {
  const { toast } = useFeedback();
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState({ content: initialContent, visible: initialVisible });
  const [content, setContent] = useState(initialContent);
  const [visible, setVisible] = useState(initialVisible);
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [saving, setSaving] = useState(false);

  const schema = SECTION_SCHEMAS[sectionType] ?? [];
  const label = PAGE_SECTION_LABELS[pageSlug]?.[sectionType] ?? SECTION_LABELS[sectionType] ?? sectionType;
  const note = SECTION_NOTES[sectionType];
  const selection = selectionNote(pageSlug, sectionType);
  const collection = SECTION_COLLECTIONS[sectionType];
  const locked = ALWAYS_VISIBLE.has(sectionType);
  const generalFields = schema.filter((f) => !f.bilingual);
  const bilingualFields = schema.filter((f) => f.bilingual);

  const dirty = JSON.stringify(toStored(content, schema)) !== JSON.stringify(toStored(saved.content, schema)) || visible !== saved.visible;
  useUnsavedChanges(dirty);

  function setField(path: string, value: unknown) {
    setContent((prev) => setPath(prev, path, value));
  }

  async function handleSave() {
    setSaving(true);
    const result = await updatePageSection(id, toStored(content, schema), locked ? true : visible);
    setSaving(false);
    if (!result.ok) {
      toast("error", `Couldn't save “${label}”`, result.error);
      return;
    }
    setSaved({ content, visible });
    toast("success", `Saved “${label}”`, LIVE_SOON);
  }

  function discard() {
    setContent(saved.content);
    setVisible(saved.visible);
  }

  const renderGroups = (list: SectionFieldDef[], suffix: "" | "en" | "ar") => {
    const groups: { name?: string; items: SectionFieldDef[] }[] = [];
    for (const f of list) {
      const last = groups[groups.length - 1];
      if (last && last.name === f.group) last.items.push(f);
      else groups.push({ name: f.group, items: [f] });
    }
    return groups.map((group, gi) => (
      <div key={`${group.name}-${gi}`} className="flex flex-col gap-4">
        {group.name && <h4 className="border-b border-brand-line/70 pb-1 text-xs font-bold uppercase tracking-wider text-brand-ink-soft">{group.name}</h4>}
        {group.items.map((f) => {
          const path = suffix ? `${f.path}.${suffix}` : f.path;
          return <SectionField key={path} field={{ ...f, path }} value={getPath(content, path)} onChange={(v) => setField(path, v)} videoOptions={videoOptions} />;
        })}
      </div>
    ));
  };

  return (
    <div id={`section-${sectionType}`} className="glass-card overflow-hidden rounded-2xl">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start">
        <span className="flex min-w-0 items-center gap-3">
          <span className="bg-brand-navy flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">{String(position).padStart(2, "0")}</span>
          <span className="truncate text-sm font-bold text-brand-ink">{label}</span>
          {!visible && !locked && <span className="chip shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase">Hidden</span>}
          {dirty && <span className="shrink-0 text-[10px] font-bold uppercase text-brand-accent-strong">Unsaved</span>}
        </span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")} aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="border-t border-brand-line/60 px-5 py-5">
          {locked ? (
            <p className="mb-4 text-xs font-semibold text-brand-navy">Always shown</p>
          ) : (
            <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-brand-ink">
              <input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} />
              Visible on the page
            </label>
          )}

          {(note || selection || collection) && (
            <div className="mb-5 rounded-xl bg-white/60 px-4 py-3 text-xs text-brand-muted">
              {selection && <p className="font-semibold text-brand-ink-soft">{selection}</p>}
              {note && <p className={selection ? "mt-1" : undefined}>{note}</p>}
              {collection && (
                <Link href={collection.href} className="mt-2 inline-block font-semibold text-brand-accent-strong hover:underline">
                  {collection.label} →
                </Link>
              )}
            </div>
          )}

          {generalFields.length > 0 && <div className="flex flex-col gap-5">{renderGroups(generalFields, "")}</div>}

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
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-5" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
                {renderGroups(bilingualFields, lang)}
              </div>
            </>
          )}

          {schema.length > 0 || !locked ? (
            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {dirty && (
                <button type="button" onClick={discard} className="me-auto text-xs font-semibold text-brand-muted hover:text-brand-ink">
                  Discard changes
                </button>
              )}
              <button
                type="button"
                onClick={handleSave}
                disabled={saving || !dirty}
                className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-glass disabled:opacity-50"
              >
                {saving ? "Saving…" : dirty ? "Save Section" : "Saved"}
              </button>
            </div>
          ) : null}

          {children && <div className="mt-8 border-t border-brand-line/70 pt-6">{children}</div>}
        </div>
      )}
    </div>
  );
}

function SectionField({
  field,
  value,
  onChange,
  videoOptions = [],
}: {
  field: SectionFieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
  videoOptions?: { id: string; title: string }[];
}) {
  const id = `section-field-${field.path}`;
  const help = field.help && <p className="mt-1 text-xs text-brand-muted">{field.help}</p>;

  if (field.type === "media") {
    return (
      <div>
        <MediaPicker
          label={field.label}
          bucket={field.mediaBucket ?? "media"}
          category={(field.mediaCategory as MediaRow["category"]) ?? "general"}
          value={value && typeof value === "object" ? (value as MediaRow) : null}
          onChange={(media) => onChange(media)}
        />
        {help}
      </div>
    );
  }

  if (field.type === "video_ref") {
    return (
      <div>
        <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-ink">
          {field.label}
        </label>
        <select id={id} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value || null)} className={inputClasses}>
          <option value="">— None —</option>
          {videoOptions.map((v) => (
            <option key={v.id} value={v.id}>
              {v.title}
            </option>
          ))}
        </select>
        {help}
      </div>
    );
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-ink">
        {field.label}
      </label>
      {field.type === "textarea" ? (
        <textarea id={id} rows={3} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} className={cn(inputClasses, "resize-y")} />
      ) : field.type === "stringArray" ? (
        <textarea
          id={id}
          rows={5}
          value={Array.isArray(value) ? (value as string[]).join("\n") : ""}
          onChange={(e) => onChange(e.target.value.split("\n"))}
          className={cn(inputClasses, "resize-y")}
        />
      ) : (
        <input
          id={id}
          type="text"
          inputMode={field.type === "url" ? "url" : undefined}
          dir={field.type === "url" ? "ltr" : undefined}
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className={inputClasses}
        />
      )}
      {help}
    </div>
  );
}

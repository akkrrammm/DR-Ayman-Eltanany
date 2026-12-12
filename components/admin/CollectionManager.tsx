"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  deleteCollectionRow,
  getRelatedIds,
  reorderCollectionRows,
  setRelatedIds,
  toggleCollectionField,
  upsertCollectionRow,
  type CollectionTable,
  type RelationConfig,
} from "@/app/admin/actions/collections";
import type { JSONContent } from "@tiptap/react";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { IconPicker } from "@/components/admin/IconPicker";
import { ArticlePreview, CarePreview, VideoPreview } from "@/components/admin/previews";
import { LIVE_SOON, UNSAVED_MESSAGE, useFeedback, useUnsavedChanges } from "@/components/admin/feedback";
import type { IconName } from "@/components/icons/Icon";
import type { MediaRow } from "@/lib/cms/media";
import { cn } from "@/lib/utils";

export type FieldType = "text" | "textarea" | "richtext" | "stringArray" | "number" | "media" | "select" | "date" | "url" | "icon" | "toggle";

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  /** If true, this field is actually two columns: `${key}_en` and `${key}_ar`. */
  bilingual?: boolean;
  required?: boolean;
  options?: { value: string; label: string }[];
  /** For type "icon": which of the site's icons to offer. */
  iconOptions?: IconName[];
  mediaBucket?: "media" | "video-covers" | "videos" | "documents";
  mediaCategory?: MediaRow["category"];
  help?: string;
  placeholder?: string;
  /** Groups fields under a small heading in the editor ("Card", "Pop-up"...). */
  group?: string;
}

export interface FilterDef {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

export interface RelationField {
  config: RelationConfig;
  label: string;
  help?: string;
  options: { id: string; label: string }[];
}

export interface CollectionManagerProps {
  table: CollectionTable;
  title: string;
  description?: ReactNode;
  fields: FieldConfig[];
  rows: Record<string, unknown>[];
  hasOrder?: boolean;
  hasActive?: boolean;
  hasFeatured?: boolean;
  titleField?: string; // defaults to "title" (bilingual) — used for the list summary + search
  emptyRow?: Record<string, unknown>;
  filters?: FilterDef[];
  preview?: "care" | "article" | "video";
  relation?: RelationField;
  /** "Edit SEO" link shown in the editor for items that have SEO of their own. */
  seoHref?: string;
  /** The item's public URL, for a "View on site" link (only for visible / published items). */
  liveHref?: (row: Record<string, unknown>) => string | null;
  /** Extra note under the list, e.g. how many the Home page shows. */
  footnote?: ReactNode;
}

type Row = Record<string, unknown>;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function summarize(row: Row, titleField: string): string {
  const en = row[`${titleField}_en`] ?? row[titleField];
  if (typeof en === "string" && en.length > 0) return en;
  const ar = row[`${titleField}_ar`];
  return typeof ar === "string" && ar.length > 0 ? ar : "(untitled)";
}

/** Media fields hold the joined media row while editing; the database stores its id. */
function toPayload(values: Row, fields: FieldConfig[]): Row {
  const payload: Row = { ...values };
  for (const f of fields) {
    if (f.type === "media") {
      const current = payload[f.key];
      payload[f.key] = current && typeof current === "object" ? (current as MediaRow).id : (current ?? null);
    }
    if (f.type === "stringArray") {
      // Blank lines are kept while typing (so Enter works) and dropped on save.
      for (const key of f.bilingual ? [`${f.key}_en`, `${f.key}_ar`] : [f.key]) {
        if (Array.isArray(payload[key])) payload[key] = (payload[key] as string[]).map((l) => l.trim()).filter(Boolean);
      }
    }
  }
  return payload;
}

const comparable = (values: Row, fields: FieldConfig[]) => JSON.stringify(toPayload(values, fields));

function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.every((v) => typeof v !== "string" || v.trim() === "");
  return false;
}

export function CollectionManager({
  table,
  title,
  description,
  fields,
  rows: initialRows,
  hasOrder = true,
  hasActive = true,
  hasFeatured = false,
  titleField = "title",
  emptyRow = {},
  filters = [],
  preview,
  relation,
  seoHref,
  liveHref,
  footnote,
}: CollectionManagerProps) {
  const { toast, confirmDiscard } = useFeedback();
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<Row | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const allFilters = useMemo(() => {
    const out = [...filters];
    if (hasActive) out.push({ key: "is_active", label: "Visibility", options: [{ value: "true", label: "Visible" }, { value: "false", label: "Hidden" }] });
    if (hasFeatured) out.push({ key: "is_featured", label: "Featured", options: [{ value: "true", label: "Featured" }, { value: "false", label: "Not featured" }] });
    return out;
  }, [filters, hasActive, hasFeatured]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      for (const [key, value] of Object.entries(filterValues)) {
        if (value && String(row[key] ?? "") !== value) return false;
      }
      if (!q) return true;
      const haystack = [row[`${titleField}_en`], row[`${titleField}_ar`], row[titleField], row.slug, row.category_en, row.category_ar]
        .filter((v) => typeof v === "string")
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [rows, query, filterValues, titleField]);

  const filteringActive = query.trim() !== "" || Object.values(filterValues).some(Boolean);
  const hiddenCount = hasActive ? rows.filter((r) => r.is_active === false).length : 0;

  function openNew() {
    if (!confirmDiscard()) return;
    setEditing({ ...emptyRow });
    setIsNew(true);
  }
  function openEdit(row: Row) {
    setEditing({ ...row });
    setIsNew(false);
  }

  async function handleSave(values: Row, relatedIds: string[] | null): Promise<boolean> {
    const result = await upsertCollectionRow(table, toPayload(values, fields));
    if (!result.ok) {
      toast("error", "Couldn't save", result.error);
      return false;
    }
    const id = (values.id as string | undefined) ?? result.id;
    if (relation && relatedIds && id) {
      const linked = await setRelatedIds(relation.config, id, relatedIds);
      if (!linked.ok) toast("error", "Saved, but the related items couldn't be updated", linked.error);
    }
    if (isNew) setRows((prev) => [...prev, { ...values, id }]);
    else setRows((prev) => prev.map((r) => (r.id === values.id ? { ...r, ...values } : r)));
    toast("success", `Saved “${summarize(values, titleField)}”`, LIVE_SOON);
    setEditing(null);
    return true;
  }

  async function handleDelete(row: Row) {
    if (!window.confirm(`Delete "${summarize(row, titleField)}"? This can't be undone. To take it off the site without losing it, hide it instead.`)) return;
    setBusyId(row.id as string);
    const result = await deleteCollectionRow(table, row.id as string);
    setBusyId(null);
    if (!result.ok) {
      toast("error", "Couldn't delete", result.error);
      return;
    }
    setRows((prev) => prev.filter((r) => r.id !== row.id));
    toast("success", `Deleted “${summarize(row, titleField)}”`, LIVE_SOON);
  }

  async function toggle(row: Row, field: "is_active" | "is_featured") {
    const next = !(row[field] === true || (field === "is_active" && row[field] !== false));
    setBusyId(row.id as string);
    const result = await toggleCollectionField(table, row.id as string, field, next);
    setBusyId(null);
    if (!result.ok) {
      toast("error", "Couldn't update", result.error);
      return;
    }
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, [field]: next } : r)));
    toast(
      "success",
      field === "is_active" ? (next ? "Shown on the site" : "Hidden from the site") : next ? "Marked as featured" : "No longer featured",
      LIVE_SOON
    );
  }

  async function move(row: Row, direction: -1 | 1) {
    const index = rows.findIndex((r) => r.id === row.id);
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const previous = rows;
    const next = [...rows];
    [next[index], next[target]] = [next[target], next[index]];
    setRows(next.map((r, i) => ({ ...r, display_order: i + 1 })));
    const result = await reorderCollectionRows(table, next.map((r) => r.id as string));
    if (!result.ok) {
      setRows(previous);
      toast("error", "Couldn't change the order", result.error);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          {title && <h1 className="text-xl font-bold text-brand-navy">{title}</h1>}
          {description && <div className="mt-1 text-sm text-brand-muted">{description}</div>}
        </div>
        <button
          type="button"
          onClick={openNew}
          className="bg-brand-accent hover:bg-brand-accent-hover shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-glass hover:-translate-y-0.5 hover:shadow-glass-lg"
        >
          + Add New
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search…"
          aria-label={`Search ${title || "items"}`}
          className="glass-panel w-full max-w-xs rounded-xl border-transparent px-4 py-2 text-sm text-brand-ink outline-none focus-visible:outline-2 focus-visible:outline-brand-accent"
        />
        {allFilters.map((filter) => (
          <select
            key={filter.key}
            value={filterValues[filter.key] ?? ""}
            onChange={(e) => setFilterValues((prev) => ({ ...prev, [filter.key]: e.target.value }))}
            aria-label={filter.label}
            className="glass-panel rounded-xl border-transparent px-3 py-2 text-sm text-brand-ink outline-none focus-visible:outline-2 focus-visible:outline-brand-accent"
          >
            <option value="">{filter.label}: all</option>
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}
        <span className="ms-auto text-xs text-brand-muted">
          {filteringActive ? `${filtered.length} of ${rows.length}` : `${rows.length} item${rows.length === 1 ? "" : "s"}`}
          {hiddenCount > 0 && ` · ${hiddenCount} hidden`}
        </span>
      </div>

      {hasOrder && filteringActive && <p className="mt-2 text-xs text-brand-muted">Clear the search and filters to change the order.</p>}

      <div className="mt-4 flex flex-col gap-2">
        {filtered.length === 0 && (
          <p className="glass-panel rounded-xl p-6 text-center text-sm text-brand-muted">
            {rows.length === 0 ? "Nothing here yet — add the first one." : "No results match your search or filters."}
          </p>
        )}
        {filtered.map((row) => {
          const active = row.is_active !== false;
          const index = rows.findIndex((r) => r.id === row.id);
          const busy = busyId === row.id;
          return (
            <div key={row.id as string} className={cn("glass-panel flex items-center gap-3 rounded-xl p-3", hasActive && !active && "opacity-70")}>
              {hasOrder && !filteringActive && (
                <div className="flex flex-col items-center">
                  <button type="button" onClick={() => move(row, -1)} disabled={index === 0} className="px-1 text-brand-muted hover:text-brand-accent-strong disabled:opacity-30" aria-label={`Move "${summarize(row, titleField)}" up`}>
                    ▲
                  </button>
                  <span className="text-[10px] font-bold text-brand-muted">{index + 1}</span>
                  <button type="button" onClick={() => move(row, 1)} disabled={index === rows.length - 1} className="px-1 text-brand-muted hover:text-brand-accent-strong disabled:opacity-30" aria-label={`Move "${summarize(row, titleField)}" down`}>
                    ▼
                  </button>
                </div>
              )}
              <button type="button" onClick={() => openEdit(row)} className="min-w-0 flex-1 text-start">
                <p className="truncate text-sm font-semibold text-brand-ink">{summarize(row, titleField)}</p>
                <div className="mt-0.5 flex flex-wrap gap-2 text-xs">
                  {hasActive && <span className={active ? "text-brand-navy" : "font-semibold text-brand-muted"}>{active ? "Visible" : "Hidden"}</span>}
                  {hasFeatured && row.is_featured === true && <span className="text-brand-accent-strong">★ Featured</span>}
                  {typeof row.status === "string" && (
                    <span className={cn("capitalize", row.status === "published" ? "text-brand-navy" : "font-semibold text-brand-muted")}>{row.status}</span>
                  )}
                  {typeof row.slug === "string" && row.slug && <span className="text-brand-muted" dir="ltr">/{row.slug}</span>}
                </div>
              </button>
              <div className="flex shrink-0 items-center gap-1">
                {hasFeatured && (
                  <button
                    type="button"
                    onClick={() => toggle(row, "is_featured")}
                    disabled={busy}
                    aria-pressed={row.is_featured === true}
                    title={row.is_featured === true ? "Remove from featured" : "Mark as featured"}
                    className={cn("rounded-lg px-2 py-1.5 text-sm", row.is_featured === true ? "text-brand-accent" : "text-brand-muted hover:text-brand-accent")}
                  >
                    ★<span className="sr-only">Featured</span>
                  </button>
                )}
                {hasActive && (
                  <button
                    type="button"
                    onClick={() => toggle(row, "is_active")}
                    disabled={busy}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-brand-muted hover:text-brand-navy disabled:opacity-50"
                  >
                    {active ? "Hide" : "Show"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(row)}
                  disabled={busy}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-brand-muted hover:text-danger disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {footnote && <div className="mt-4 text-xs text-brand-muted">{footnote}</div>}

      {editing && (
        <RowEditor
          key={(editing.id as string) ?? "new"}
          fields={fields}
          value={editing}
          isNew={isNew}
          hasActive={hasActive}
          hasFeatured={hasFeatured}
          otherSlugs={rows.filter((r) => r.id !== editing.id).map((r) => r.slug).filter((s): s is string => typeof s === "string")}
          preview={preview}
          careKind={table === "conditions" ? "condition" : "service"}
          relation={relation}
          seoHref={seoHref}
          liveHref={liveHref}
          onCancel={() => setEditing(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function RowEditor({
  fields,
  value,
  isNew,
  hasActive,
  hasFeatured,
  otherSlugs,
  preview,
  careKind,
  relation,
  seoHref,
  liveHref,
  onCancel,
  onSave,
}: {
  fields: FieldConfig[];
  value: Row;
  isNew: boolean;
  hasActive: boolean;
  hasFeatured: boolean;
  otherSlugs: string[];
  preview?: "care" | "article" | "video";
  /** For the care preview: services and conditions use different pop-up headings. */
  careKind: "service" | "condition";
  relation?: RelationField;
  seoHref?: string;
  liveHref?: (row: Row) => string | null;
  onCancel: () => void;
  onSave: (values: Row, relatedIds: string[] | null) => Promise<boolean>;
}) {
  const [values, setValues] = useState<Row>(value);
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPreview, setShowPreview] = useState(false);
  const [relatedIds, setRelatedIdsState] = useState<string[] | null>(relation && isNew ? [] : null);
  const [initialRelated, setInitialRelated] = useState<string[] | null>(relation && isNew ? [] : null);
  const { toast } = useFeedback();

  useEffect(() => {
    if (!relation || isNew || !value.id) return;
    let active = true;
    getRelatedIds(relation.config, value.id as string)
      .then((ids) => {
        if (!active) return;
        setRelatedIdsState(ids);
        setInitialRelated(ids);
      })
      .catch((error: Error) => toast("error", "Couldn't load the related items", error.message));
    return () => {
      active = false;
    };
  }, [relation, isNew, value.id, toast]);

  const dirty = comparable(values, fields) !== comparable(value, fields) || JSON.stringify(relatedIds) !== JSON.stringify(initialRelated);
  useUnsavedChanges(dirty);

  const generalFields = fields.filter((f) => !f.bilingual);
  const bilingualFields = fields.filter((f) => f.bilingual);

  function setField(key: string, v: unknown) {
    setValues((prev) => ({ ...prev, [key]: v }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validate(): Record<string, string> {
    const found: Record<string, string> = {};
    for (const f of fields) {
      const keys = f.bilingual ? [`${f.key}_en`, `${f.key}_ar`] : [f.key];
      for (const key of keys) {
        if (f.required && isEmpty(values[key])) found[key] = f.bilingual ? `Required in ${key.endsWith("_ar") ? "Arabic" : "English"}.` : "Required.";
      }
    }
    const slug = values.slug;
    if (fields.some((f) => f.key === "slug") && typeof slug === "string" && slug) {
      if (!SLUG_PATTERN.test(slug)) found.slug = "Use lowercase English letters, numbers and single hyphens only, e.g. knee-surgery.";
      else if (otherSlugs.includes(slug)) found.slug = "Another item already uses this slug.";
    }
    return found;
  }

  async function handleSubmit() {
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstAr = Object.keys(found).find((k) => k.endsWith("_ar"));
      const firstEn = Object.keys(found).find((k) => k.endsWith("_en"));
      if (firstEn) setLang("en");
      else if (firstAr) setLang("ar");
      toast("error", `Please fix ${Object.keys(found).length} field${Object.keys(found).length === 1 ? "" : "s"} before saving.`);
      return;
    }
    setSaving(true);
    const relatedChanged = JSON.stringify(relatedIds) !== JSON.stringify(initialRelated);
    await onSave(values, relatedChanged ? relatedIds : null);
    setSaving(false);
  }

  function attemptClose() {
    if (dirty && !window.confirm(UNSAVED_MESSAGE)) return;
    onCancel();
  }

  const langErrors = (l: "en" | "ar") => Object.keys(errors).filter((k) => k.endsWith(`_${l}`)).length;
  const live = !isNew && liveHref ? liveHref(value) : null;

  const renderGroups = (list: FieldConfig[], suffix: "" | "en" | "ar") => {
    const groups: { name: string | undefined; items: FieldConfig[] }[] = [];
    for (const f of list) {
      const last = groups[groups.length - 1];
      if (last && last.name === f.group) last.items.push(f);
      else groups.push({ name: f.group, items: [f] });
    }
    return groups.map((group, gi) => (
      <div key={`${group.name ?? "fields"}-${gi}`} className="flex flex-col gap-4">
        {group.name && <h3 className="border-b border-brand-line/70 pb-1 text-xs font-bold uppercase tracking-wider text-brand-ink-soft">{group.name}</h3>}
        {group.items.map((f) => {
          const key = suffix ? `${f.key}_${suffix}` : f.key;
          return (
            <FieldInput
              key={key}
              field={{ ...f, key }}
              value={values[key]}
              error={errors[key]}
              dir={suffix === "ar" ? "rtl" : "ltr"}
              onChange={(v) => setField(key, v)}
            />
          );
        })}
      </div>
    ));
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-brand-navy/60 p-3 sm:items-center sm:p-4" onClick={attemptClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isNew ? "Add new" : "Edit"}
        className="glass-card-strong my-4 max-h-none w-full max-w-2xl rounded-3xl p-5 sm:max-h-[92vh] sm:overflow-y-auto sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-brand-navy">{isNew ? "Add New" : "Edit"}</h2>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            {preview && (
              <button type="button" onClick={() => setShowPreview(true)} className="glass-panel rounded-full px-3 py-1.5 text-brand-navy hover:text-brand-accent-strong">
                Preview
              </button>
            )}
            {live && (
              <a href={live} target="_blank" rel="noreferrer" className="text-brand-accent-strong hover:underline">
                View on site ↗
              </a>
            )}
            {seoHref && !isNew && (
              <Link href={seoHref} className="text-brand-accent-strong hover:underline">
                Edit SEO →
              </Link>
            )}
            <button type="button" onClick={attemptClose} className="text-sm text-brand-muted hover:text-brand-ink">
              Close
            </button>
          </div>
        </div>

        {(hasActive || hasFeatured) && (
          <div className="mt-4 flex flex-wrap gap-4">
            {hasActive && (
              <label className="flex items-center gap-2 text-sm text-brand-ink">
                <input type="checkbox" checked={values.is_active !== false} onChange={(e) => setField("is_active", e.target.checked)} />
                Visible on the site
              </label>
            )}
            {hasFeatured && (
              <label className="flex items-center gap-2 text-sm text-brand-ink">
                <input type="checkbox" checked={values.is_featured === true} onChange={(e) => setField("is_featured", e.target.checked)} />
                Featured
              </label>
            )}
          </div>
        )}

        {generalFields.length > 0 && <div className="mt-5 flex flex-col gap-5">{renderGroups(generalFields, "")}</div>}

        {relation && (
          <fieldset className="mt-5">
            <legend className="mb-1.5 block text-sm font-semibold text-brand-ink">{relation.label}</legend>
            {relation.help && <p className="mb-2 text-xs text-brand-muted">{relation.help}</p>}
            {relatedIds === null ? (
              <p className="text-xs text-brand-muted">Loading…</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {relation.options.map((opt) => {
                  const on = relatedIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setRelatedIdsState((prev) => (prev ?? []).includes(opt.id) ? (prev ?? []).filter((id) => id !== opt.id) : [...(prev ?? []), opt.id])}
                      className={cn("rounded-full px-3 py-1.5 text-xs font-semibold", on ? "bg-brand-navy text-white" : "glass-panel text-brand-ink-soft hover:text-brand-ink")}
                    >
                      {on ? "✓ " : "+ "}
                      {opt.label}
                    </button>
                  );
                })}
                {relation.options.length === 0 && <p className="text-xs text-brand-muted">Nothing to link yet.</p>}
              </div>
            )}
          </fieldset>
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

            <div className="mt-4 flex flex-col gap-5" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
              {renderGroups(bilingualFields, lang)}
            </div>
          </>
        )}

        <div className="sticky bottom-0 -mx-5 mt-8 flex items-center justify-end gap-3 bg-gradient-to-t from-white via-white/95 to-white/0 px-5 pb-1 pt-4 sm:-mx-8 sm:px-8">
          {dirty && <span className="me-auto text-xs font-semibold text-brand-muted">Unsaved changes</span>}
          <button type="button" onClick={attemptClose} className="glass-panel rounded-full px-5 py-2.5 text-sm font-semibold text-brand-ink">
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-glass disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>

      {showPreview && preview === "care" && <CarePreview row={values} kind={careKind} onClose={() => setShowPreview(false)} />}
      {showPreview && preview === "article" && <ArticlePreview row={values} onClose={() => setShowPreview(false)} />}
      {showPreview && preview === "video" && <VideoPreview row={values} onClose={() => setShowPreview(false)} />}
    </div>
  );
}

export const inputClasses =
  "glass-panel w-full rounded-xl border-transparent px-4 py-2.5 text-sm text-brand-ink outline-none focus-visible:outline-2 focus-visible:outline-brand-accent";

export function FieldInput({
  field,
  value,
  onChange,
  error,
  dir = "ltr",
}: {
  field: FieldConfig;
  value: unknown;
  onChange: (v: unknown) => void;
  error?: string;
  dir?: "ltr" | "rtl";
}): ReactNode {
  const id = `field-${field.key}`;
  const errorClass = error && "outline outline-2 outline-danger-ring/70";
  const note = (
    <>
      {field.help && <p className="mt-1 text-xs text-brand-muted">{field.help}</p>}
      {error && (
        <p className="mt-1 text-xs font-semibold text-danger" role="alert">
          {error}
        </p>
      )}
    </>
  );

  if (field.type === "media") {
    return (
      <div>
        <MediaPicker
          label={`${field.label}${field.required ? " *" : ""}`}
          bucket={field.mediaBucket ?? "media"}
          category={field.mediaCategory ?? "general"}
          value={value && typeof value === "object" ? (value as MediaRow) : null}
          onChange={(media) => onChange(media)}
        />
        {note}
      </div>
    );
  }

  if (field.type === "icon") {
    return (
      <div>
        <IconPicker label={field.label} value={(value as string) ?? null} onChange={(icon) => onChange(icon)} options={field.iconOptions ?? []} allowNone={!field.required} />
        {note}
      </div>
    );
  }

  if (field.type === "toggle") {
    return (
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-brand-ink">
          <input type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
          {field.label}
        </label>
        {note}
      </div>
    );
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-ink">
        {field.label}
        {field.required && <span className="text-brand-accent-strong"> *</span>}
      </label>
      {field.type === "richtext" ? (
        <RichTextEditor key={id} value={(value as JSONContent) ?? null} onChange={(doc) => onChange(doc)} dir={dir} />
      ) : field.type === "textarea" ? (
        <textarea id={id} rows={4} value={(value as string) ?? ""} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} className={cn(inputClasses, "resize-y", errorClass)} />
      ) : field.type === "stringArray" ? (
        <textarea
          id={id}
          rows={4}
          value={Array.isArray(value) ? (value as string[]).join("\n") : ""}
          onChange={(e) => onChange(e.target.value.split("\n"))}
          placeholder={field.placeholder ?? "One item per line"}
          className={cn(inputClasses, "resize-y", errorClass)}
        />
      ) : field.type === "select" ? (
        <select id={id} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} className={cn(inputClasses, errorClass)}>
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : field.type === "number" ? (
        <input
          id={id}
          type="number"
          value={(value as number) ?? ""}
          onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
          className={cn(inputClasses, errorClass)}
        />
      ) : field.type === "date" ? (
        <input id={id} type="date" value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value || null)} className={cn(inputClasses, errorClass)} />
      ) : (
        <input
          id={id}
          type="text"
          inputMode={field.type === "url" ? "url" : undefined}
          dir={field.type === "url" || field.key === "slug" ? "ltr" : undefined}
          value={(value as string) ?? ""}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn(inputClasses, errorClass)}
        />
      )}
      {note}
    </div>
  );
}

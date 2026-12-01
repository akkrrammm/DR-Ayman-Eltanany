"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { deleteMedia, updateMediaDetails } from "@/app/admin/actions/media";
import { createClient } from "@/lib/supabase/client";
import { replaceMediaFile, uploadMediaFromBrowser } from "@/lib/cms/clientMediaUpload";
import { resolveMediaUrl, type MediaRow } from "@/lib/cms/media";
import type { MediaBucket } from "@/lib/cms/mediaLimits";
import type { MediaUse } from "@/lib/cms/mediaUsage";
import { inputClasses } from "@/components/admin/CollectionManager";
import { useFeedback } from "@/components/admin/feedback";
import { cn } from "@/lib/utils";

const CATEGORIES: { value: MediaRow["category"]; label: string }[] = [
  { value: "doctor", label: "Doctor" },
  { value: "services", label: "Services" },
  { value: "conditions", label: "Conditions" },
  { value: "certificates", label: "Certificates" },
  { value: "videos", label: "Videos & covers" },
  { value: "articles", label: "Articles" },
  { value: "research", label: "Research" },
  { value: "reviews", label: "Reviews" },
  { value: "seo", label: "SEO & sharing" },
  { value: "general", label: "General" },
];
const KINDS = [
  { value: "image", label: "Images" },
  { value: "video", label: "Videos" },
  { value: "document", label: "PDFs" },
] as const;

function bucketForFile(file: File, category: MediaRow["category"]): MediaBucket {
  if (file.type.startsWith("video/")) return "videos";
  if (file.type === "application/pdf") return "documents";
  return category === "videos" && file.type !== "image/svg+xml" && file.type !== "image/gif" ? "video-covers" : "media";
}

const formatSize = (bytes: number | null) => (bytes == null ? "—" : bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

/**
 * Every file the site uses, in one place (Supabase Storage + the media
 * table). Uploading here and choosing a file while editing a card use the
 * same store; replacing a file updates every page that uses it.
 */
export function MediaLibrary({ initialItems, usage }: { initialItems: MediaRow[]; usage: Map<string, MediaUse[]> }) {
  const { toast } = useFeedback();
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("");
  const [kind, setKind] = useState<string>("");
  const [uploadCategory, setUploadCategory] = useState<MediaRow["category"]>("general");
  const [selected, setSelected] = useState<MediaRow | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (!category || item.category === category) &&
        (!kind || item.kind === kind) &&
        (!q || [item.file_name, item.alt_text_en, item.alt_text_ar].some((v) => (v ?? "").toLowerCase().includes(q)))
    );
  }, [items, query, category, kind]);

  async function handleUpload(files: FileList) {
    setUploading(true);
    const supabase = createClient();
    for (const file of Array.from(files)) {
      setProgress(0);
      try {
        const result = await uploadMediaFromBrowser(supabase, { file, bucket: bucketForFile(file, uploadCategory), category: uploadCategory, onProgress: setProgress });
        if (!result.ok || !result.data) toast("error", `Couldn't upload ${file.name}`, result.error);
        else {
          setItems((prev) => [result.data!, ...prev]);
          toast("success", `Uploaded ${file.name}`);
        }
      } catch (err) {
        toast("error", `Couldn't upload ${file.name}`, err instanceof Error ? err.message : undefined);
      }
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div>
      <div className="glass-panel flex flex-wrap items-end gap-3 rounded-2xl p-4">
        <label className="text-xs font-semibold text-brand-ink">
          Upload into
          <select value={uploadCategory} onChange={(e) => setUploadCategory(e.target.value as MediaRow["category"])} className={cn(inputClasses, "mt-1 py-2")}>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif,video/mp4,video/webm,video/quicktime,application/pdf"
          className="hidden"
          onChange={(e) => e.target.files?.length && void handleUpload(e.target.files)}
        />
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-glass disabled:opacity-60"
          >
            {uploading ? `Uploading… ${Math.round(progress * 100)}%` : "+ Upload Files"}
          </button>
          {uploading && (
            <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/50">
              <div className="bg-brand-accent h-full rounded-full transition-[width] duration-200" style={{ width: `${Math.round(progress * 100)}%` }} />
            </div>
          )}
        </div>
        <p className="text-xs text-brand-muted">Images (PNG, JPG, WebP, SVG, GIF) up to 10 MB · videos (MP4, WebM, MOV) up to 500 MB · PDFs up to 20 MB.</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or alt text…" aria-label="Search media" className={cn(inputClasses, "max-w-xs py-2")} />
        <select value={kind} onChange={(e) => setKind(e.target.value)} aria-label="File type" className={cn(inputClasses, "w-auto py-2")}>
          <option value="">All types</option>
          {KINDS.map((k) => (
            <option key={k.value} value={k.value}>
              {k.label}
            </option>
          ))}
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category" className={cn(inputClasses, "w-auto py-2")}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <span className="ms-auto text-xs text-brand-muted">
          {filtered.length} of {items.length} files
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {filtered.map((item) => {
          const url = resolveMediaUrl(item);
          const uses = usage.get(item.id)?.length ?? 0;
          return (
            <button key={item.id} type="button" onClick={() => setSelected(item)} className="glass-card glass-card-hover flex flex-col overflow-hidden rounded-2xl text-start">
              <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-white/40">
                {url && item.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element -- admin thumbnail of an arbitrary uploaded file
                  <img src={url} alt={item.alt_text_en ?? ""} loading="lazy" className="h-full w-full object-cover" />
                ) : url && item.kind === "video" ? (
                  <video src={url} muted preload="metadata" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-2xl" aria-hidden="true">📄</span>
                )}
              </div>
              <div className="p-2.5">
                <p className="truncate text-xs font-semibold text-brand-ink">{item.file_name}</p>
                <p className="text-[10px] text-brand-muted">
                  {CATEGORIES.find((c) => c.value === item.category)?.label ?? item.category} · {uses ? `used ${uses}×` : "unused"}
                </p>
              </div>
            </button>
          );
        })}
        {filtered.length === 0 && <p className="col-span-full py-10 text-center text-sm text-brand-muted">{items.length ? "No files match." : "No files yet — upload the first one."}</p>}
      </div>

      {selected && (
        <MediaDetailModal
          key={selected.id}
          item={selected}
          uses={usage.get(selected.id) ?? []}
          onClose={() => setSelected(null)}
          onChanged={(next) => {
            setItems((prev) => prev.map((i) => (i.id === next.id ? next : i)));
            setSelected(next);
          }}
          onDeleted={() => {
            setItems((prev) => prev.filter((i) => i.id !== selected.id));
            setSelected(null);
          }}
        />
      )}
    </div>
  );
}

function MediaDetailModal({
  item,
  uses,
  onClose,
  onChanged,
  onDeleted,
}: {
  item: MediaRow;
  uses: MediaUse[];
  onClose: () => void;
  onChanged: (next: MediaRow) => void;
  onDeleted: () => void;
}) {
  const { toast } = useFeedback();
  const [altEn, setAltEn] = useState(item.alt_text_en ?? "");
  const [altAr, setAltAr] = useState(item.alt_text_ar ?? "");
  const [category, setCategory] = useState(item.category);
  const [saving, setSaving] = useState(false);
  const [replacing, setReplacing] = useState(false);
  const [progress, setProgress] = useState(0);
  const replaceRef = useRef<HTMLInputElement>(null);
  const url = resolveMediaUrl(item);
  const dirty = altEn !== (item.alt_text_en ?? "") || altAr !== (item.alt_text_ar ?? "") || category !== item.category;

  async function save() {
    setSaving(true);
    const result = await updateMediaDetails(item.id, { alt_text_en: altEn || null, alt_text_ar: altAr || null, category });
    setSaving(false);
    if (!result.ok) {
      toast("error", "Couldn't save", result.error);
      return;
    }
    onChanged({ ...item, alt_text_en: altEn || null, alt_text_ar: altAr || null, category });
    toast("success", "Saved file details");
  }

  async function replace(file: File) {
    setReplacing(true);
    setProgress(0);
    const result = await replaceMediaFile(createClient(), item, file, setProgress);
    setReplacing(false);
    if (!result.ok || !result.data) {
      toast("error", "Couldn't replace the file", result.error);
      return;
    }
    onChanged(result.data);
    toast("success", "File replaced", uses.length ? `Updated in ${uses.length} place${uses.length === 1 ? "" : "s"}. The live site updates in a few minutes.` : undefined);
  }

  async function remove() {
    const warning = uses.length
      ? `This file is used in ${uses.length} place${uses.length === 1 ? "" : "s"} (${uses.map((u) => u.where).join("; ")}). Those will show a placeholder instead. Delete it anyway?`
      : `Delete "${item.file_name}"? This can't be undone.`;
    if (!window.confirm(warning)) return;
    const result = await deleteMedia(item.id);
    if (!result.ok) {
      toast("error", "Couldn't delete", result.error);
      return;
    }
    toast("success", `Deleted ${item.file_name}`);
    onDeleted();
  }

  const canReplace = item.kind !== "document" || item.bucket_id === "documents";
  const accept = item.kind === "video" ? "video/mp4,video/webm,video/quicktime" : item.kind === "document" ? "application/pdf" : "image/png,image/jpeg,image/webp,image/svg+xml,image/gif";

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-brand-navy/60 p-4 sm:items-center" onClick={() => (!dirty || window.confirm("Discard your changes to this file's details?")) && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={item.file_name} className="glass-card-strong w-full max-w-2xl rounded-3xl p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <h3 className="break-all text-base font-bold text-brand-navy">{item.file_name}</h3>
          <button type="button" onClick={onClose} className="shrink-0 text-sm text-brand-muted hover:text-brand-ink">
            Close
          </button>
        </div>

        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            {url && item.kind === "image" && (
              // eslint-disable-next-line @next/next/no-img-element -- admin preview of an arbitrary uploaded file
              <img src={url} alt="" className="max-h-64 w-full rounded-xl bg-white/50 object-contain" />
            )}
            {url && item.kind === "video" && <video src={url} controls className="max-h-64 w-full rounded-xl bg-black" />}
            {url && item.kind === "document" && (
              <a href={url} target="_blank" rel="noreferrer" className="glass-panel flex h-32 items-center justify-center rounded-xl text-sm font-semibold text-brand-accent-strong">
                📄 Open PDF ↗
              </a>
            )}
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs text-brand-muted">
              <dt>Type</dt>
              <dd className="text-brand-ink">{item.mime_type}</dd>
              <dt>Size</dt>
              <dd className="text-brand-ink">{formatSize(item.file_size)}</dd>
              <dt>Uploaded</dt>
              <dd className="text-brand-ink">{new Date(item.created_at).toLocaleDateString()}</dd>
              <dt>Stored</dt>
              <dd className="text-brand-ink">{item.bucket_id ? `Supabase Storage (${item.bucket_id})` : "Bundled placeholder"}</dd>
            </dl>
            {url && (
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(url.startsWith("http") ? url : `${window.location.origin}${url}`).then(() => toast("info", "Link copied"))}
                className="mt-2 text-xs font-semibold text-brand-accent-strong hover:underline"
              >
                Copy file link
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold text-brand-ink">
              Category
              <select value={category} onChange={(e) => setCategory(e.target.value as MediaRow["category"])} className={cn(inputClasses, "mt-1 py-2")}>
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            {item.kind !== "document" && (
              <>
                <label className="text-xs font-semibold text-brand-ink">
                  Alt Text (English)
                  <input value={altEn} onChange={(e) => setAltEn(e.target.value)} className={cn(inputClasses, "mt-1 py-2")} dir="ltr" />
                </label>
                <label className="text-xs font-semibold text-brand-ink" dir="rtl">
                  النص البديل (العربية)
                  <input value={altAr} onChange={(e) => setAltAr(e.target.value)} className={cn(inputClasses, "mt-1 py-2")} dir="rtl" />
                </label>
                <p className="text-[11px] text-brand-muted">Used wherever this file appears, unless that card or section sets its own alt text.</p>
              </>
            )}
            <button type="button" onClick={save} disabled={saving || !dirty} className="bg-brand-accent hover:bg-brand-accent-hover self-start rounded-full px-5 py-2 text-xs font-semibold text-white shadow-glass disabled:opacity-50">
              {saving ? "Saving…" : dirty ? "Save details" : "Saved"}
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-white/60 p-3">
          <p className="text-xs font-bold text-brand-ink">{uses.length ? `Used in ${uses.length} place${uses.length === 1 ? "" : "s"}` : "Not used anywhere yet"}</p>
          {uses.length > 0 && (
            <ul className="mt-1 flex flex-col gap-0.5 text-xs">
              {uses.map((u, i) => (
                <li key={i}>
                  <Link href={u.href} className="text-brand-accent-strong hover:underline">
                    {u.where}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={remove} className="text-xs font-semibold text-danger hover:underline">
            Delete file
          </button>
          {canReplace && (
            <div className="flex items-center gap-3">
              <input ref={replaceRef} type="file" accept={accept} className="hidden" onChange={(e) => e.target.files?.[0] && void replace(e.target.files[0])} />
              <button type="button" disabled={replacing} onClick={() => replaceRef.current?.click()} className="glass-panel rounded-full px-4 py-2 text-xs font-semibold text-brand-navy hover:text-brand-accent-strong disabled:opacity-60">
                {replacing ? `Replacing… ${Math.round(progress * 100)}%` : "Replace file…"}
              </button>
            </div>
          )}
        </div>
        {canReplace && <p className="mt-2 text-end text-[11px] text-brand-muted">Replacing keeps this file&apos;s details and updates every place it&apos;s used.</p>}
      </div>
    </div>
  );
}

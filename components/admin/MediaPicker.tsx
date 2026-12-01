"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { resolveMediaUrl, type MediaRow } from "@/lib/cms/media";
import { uploadMediaFromBrowser } from "@/lib/cms/clientMediaUpload";
import { cn } from "@/lib/utils";

interface MediaPickerProps {
  label: string;
  bucket: "media" | "video-covers" | "videos" | "documents";
  category: MediaRow["category"];
  value: MediaRow | null;
  onChange: (media: MediaRow | null) => void;
}

function acceptFor(bucket: MediaPickerProps["bucket"]): string {
  if (bucket === "videos") return "video/*";
  if (bucket === "documents") return "application/pdf";
  return "image/*";
}

/**
 * The one media-selection control used everywhere a hero image, card
 * image, video cover, actual video file or OG image needs to be set —
 * "choose existing" and "upload new" in one place, backed by the shared
 * media library (components/admin/... reuses the same table the top-level
 * Media Library page browses).
 */
export function MediaPicker({ label, bucket, category, value, onChange }: MediaPickerProps) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<MediaRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetched from the trigger click (not a useEffect keyed on `open`) so the
  // fetch is an explicit response to user interaction rather than a
  // setState-in-effect cascade.
  async function openPicker() {
    setOpen(true);
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { data } = await supabase
      .from("media")
      .select("*")
      // Images also include the bundled placeholder images (no bucket), so an admin can switch back to one.
      .or(bucket === "media" || bucket === "video-covers" ? `bucket_id.eq.${bucket},and(bucket_id.is.null,kind.eq.image)` : `bucket_id.eq.${bucket}`)
      .order("created_at", { ascending: false });
    setItems(data ?? []);
    setLoading(false);
  }

  async function handleUpload(file: File) {
    setUploading(true);
    setProgress(0);
    setError(null);
    try {
      const supabase = createClient();
      const result = await uploadMediaFromBrowser(supabase, { file, bucket, category, onProgress: setProgress });
      if (!result.ok || !result.data) {
        setError(result.error ?? "Upload failed.");
        return;
      }
      onChange(result.data);
      setOpen(false);
    } catch (err) {
      // Belt-and-suspenders: uploadMediaFromBrowser already returns errors
      // rather than throwing, but a network failure could still reject the
      // promise — without this catch, `uploading` would stay stuck true
      // forever (the exact bug this replaced).
      setError(err instanceof Error ? err.message : "Upload failed unexpectedly.");
    } finally {
      setUploading(false);
    }
  }

  const previewUrl = resolveMediaUrl(value);

  return (
    <div>
      <span className="mb-2 block text-sm font-semibold text-brand-ink">{label}</span>
      <div className="flex items-center gap-3">
        <div className="glass-panel flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl">
          {previewUrl ? (
            bucket === "videos" ? (
              <video src={previewUrl} className="h-full w-full object-cover" muted />
            ) : bucket === "documents" ? (
              <span className="flex h-full w-full flex-col items-center justify-center gap-1 p-1 text-center text-[10px] text-brand-muted">
                <span className="text-lg">📄</span>
                <span className="line-clamp-2 break-all">{value?.file_name}</span>
              </span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- admin preview only, arbitrary external/storage URLs
              <img src={previewUrl} alt="" className="h-full w-full object-cover" />
            )
          ) : (
            <span className="text-xs text-brand-muted">None</span>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          {value?.file_name && <span className="max-w-[16rem] truncate text-xs text-brand-muted">{value.file_name}</span>}
          <button
            type="button"
            onClick={() => void openPicker()}
            className="glass-panel w-fit rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-ink hover:text-brand-accent-strong"
          >
            {value ? "Replace" : "Choose"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="w-fit text-xs font-semibold text-brand-muted hover:text-danger"
            >
              Remove
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-brand-navy/60 p-4" onClick={() => setOpen(false)}>
          <div
            className="glass-card-strong max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-brand-navy">Select {label}</h3>
              <button type="button" onClick={() => setOpen(false)} className="text-sm text-brand-muted hover:text-brand-ink">
                Close
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={acceptFor(bucket)}
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleUpload(file);
                  }}
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-4 py-2 text-xs font-semibold text-white shadow-glass disabled:opacity-60"
                >
                  {uploading ? `Uploading… ${Math.round(progress * 100)}%` : "Upload New File"}
                </button>
                {error && <span className="text-xs font-medium text-danger">{error}</span>}
              </div>
              {uploading && (
                <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/50">
                  <div
                    className="bg-brand-accent h-full rounded-full transition-[width] duration-200"
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>
              )}
            </div>

            {items.length > 6 && (
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search files…"
                aria-label="Search files"
                className="glass-panel mt-4 w-full rounded-xl border-transparent px-4 py-2 text-sm text-brand-ink outline-none"
              />
            )}
            <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {loading && <p className="col-span-full text-sm text-brand-muted">Loading…</p>}
              {!loading && items.length === 0 && (
                <p className="col-span-full text-sm text-brand-muted">No files in this bucket yet — upload one above.</p>
              )}
              {items.filter((item) => !search.trim() || item.file_name.toLowerCase().includes(search.trim().toLowerCase())).map((item) => {
                const url = resolveMediaUrl(item);
                const selected = value?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.file_name}
                    onClick={() => {
                      onChange(item);
                      setOpen(false);
                    }}
                    className={cn(
                      "glass-panel aspect-square overflow-hidden rounded-xl",
                      selected && "outline outline-2 outline-brand-accent"
                    )}
                  >
                    {url && item.kind === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={url} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-[10px] text-brand-muted">
                        {item.file_name}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

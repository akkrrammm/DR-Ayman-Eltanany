import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";
import type { MediaRow } from "@/lib/cms/media";
import { BUCKET_LIMITS, type MediaBucket } from "@/lib/cms/mediaLimits";

export interface ClientUploadResult {
  ok: boolean;
  error?: string;
  data?: MediaRow;
}

/**
 * Uploads a file straight to Supabase Storage's REST endpoint via
 * XMLHttpRequest — not the Supabase SDK's own `.storage.from().upload()`,
 * which is built on `fetch()` and (as of the installed @supabase/storage-js
 * version) has no upload-progress event at all. `xhr.upload.onprogress`
 * does, so a large video actually shows a percentage instead of an
 * indefinite spinner. The request is built to match storage-js's own POST
 * wire format exactly (form fields, headers) — see
 * node_modules/@supabase/storage-js/src/packages/StorageFileApi.ts's
 * `uploadOrUpdate` for the reference this mirrors.
 */
function uploadWithProgress(
  url: string,
  file: File,
  headers: Record<string, string>,
  onProgress?: (fraction: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url, true);
    for (const [key, value] of Object.entries(headers)) xhr.setRequestHeader(key, value);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded / event.total);
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve();
        return;
      }
      let message = `Upload failed (status ${xhr.status}).`;
      try {
        const body = JSON.parse(xhr.responseText) as { message?: string; error?: string };
        message = body.message ?? body.error ?? message;
      } catch {
        // response wasn't JSON — keep the generic message
      }
      reject(new Error(message));
    };
    xhr.onerror = () => reject(new Error("Network error during upload — check your connection and try again."));
    xhr.onabort = () => reject(new Error("Upload cancelled."));

    const body = new FormData();
    body.append("cacheControl", "3600");
    body.append("", file);
    xhr.send(body);
  });
}

/**
 * Uploads a file straight from the browser to Supabase Storage and creates
 * its `media` row — no Next.js server involved for the file bytes.
 *
 * This replaced routing uploads through a Server Action. A Server Action
 * buffers the entire request body before your code runs; Next caps that at
 * 1MB by default (raised in next.config.ts, but hosting platforms often
 * enforce their own, stricter request-size cap that next.config.ts can't
 * override), and a slow/large upload failing there THREW instead of
 * cleanly returning an error — the callers' `await` never resolved, and
 * `setUploading(false)` never ran, leaving the UI stuck on "Uploading…"
 * forever with no visible error. Storage's own RLS policies
 * (0011_storage.sql) already let any signed-in admin/editor write here
 * directly, so this is both more robust and simply faster (one hop instead
 * of two).
 */
/** File extensions accepted per MIME type — a renamed file (e.g. a .exe called photo.png) is rejected. */
const EXTENSIONS: Record<string, string[]> = {
  "image/png": ["png"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/webp": ["webp"],
  "image/svg+xml": ["svg"],
  "image/gif": ["gif"],
  "video/mp4": ["mp4", "m4v"],
  "video/webm": ["webm"],
  "video/quicktime": ["mov"],
  "application/pdf": ["pdf"],
};

/** Checks a file against a bucket's type, extension and size limits before any upload starts. */
export function validateFile(file: File, bucket: MediaBucket): string | null {
  if (!file || file.size === 0) return "No file selected.";
  const limits = BUCKET_LIMITS[bucket];
  if (!limits.mimeTypes.includes(file.type)) {
    const allowed = limits.mimeTypes.map((m) => EXTENSIONS[m]?.[0]?.toUpperCase() ?? m).join(", ");
    return `${file.type || "This file type"} can't be used here. Allowed: ${allowed}.`;
  }
  const ext = (file.name.split(".").pop() ?? "").toLowerCase();
  if (!(EXTENSIONS[file.type] ?? []).includes(ext)) return `The file name ends in ".${ext}", which doesn't match its type (${file.type}).`;
  if (file.size > limits.maxBytes) return `File is too large: ${(file.size / 1024 / 1024).toFixed(1)} MB (max ${(limits.maxBytes / 1024 / 1024).toFixed(0)} MB).`;
  return null;
}

function kindFor(bucket: MediaBucket): MediaRow["kind"] {
  return bucket === "videos" ? "video" : bucket === "documents" ? "document" : "image";
}

async function sendToStorage(
  supabase: SupabaseClient<Database>,
  file: File,
  bucket: MediaBucket,
  category: string,
  onProgress?: (fraction: number) => void
): Promise<{ ok: true; path: string; userId: string } | { ok: false; error: string }> {
  const invalid = validateFile(file, bucket);
  if (invalid) return { ok: false, error: invalid };

  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return { ok: false, error: "Your session has expired — please sign in again." };

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) return { ok: false, error: "Supabase isn't configured (missing env vars)." };

  const ext = (file.name.split(".").pop() ?? "bin").toLowerCase();
  const path = `${category}/${crypto.randomUUID()}.${ext}`;
  try {
    await uploadWithProgress(
      `${supabaseUrl}/storage/v1/object/${bucket}/${path}`,
      file,
      { apikey: anonKey, Authorization: `Bearer ${session.access_token}`, "x-upsert": "false" },
      onProgress
    );
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Upload failed." };
  }
  return { ok: true, path, userId: session.user.id };
}

export async function uploadMediaFromBrowser(
  supabase: SupabaseClient<Database>,
  options: {
    file: File;
    bucket: MediaBucket;
    category: MediaRow["category"];
    altEn?: string;
    altAr?: string;
    onProgress?: (fraction: number) => void;
  }
): Promise<ClientUploadResult> {
  const { file, bucket, category, altEn, altAr, onProgress } = options;
  const sent = await sendToStorage(supabase, file, bucket, category, onProgress);
  if (!sent.ok) return { ok: false, error: sent.error };

  const { data, error: insertError } = await supabase
    .from("media")
    .insert({
      bucket_id: bucket,
      storage_path: sent.path,
      file_name: file.name,
      mime_type: file.type,
      file_size: file.size,
      kind: kindFor(bucket),
      category,
      alt_text_en: altEn || null,
      alt_text_ar: altAr || null,
      uploaded_by: sent.userId,
    })
    .select("*")
    .single();

  if (insertError || !data) {
    // Roll back the orphaned Storage object so a failed insert never
    // leaves an unreferenced file behind.
    await supabase.storage.from(bucket).remove([sent.path]);
    return { ok: false, error: insertError?.message ?? "Could not save the uploaded file's record." };
  }

  return { ok: true, data };
}

/**
 * Replaces the FILE behind an existing media record and keeps the record
 * (its id, alt text, category). Every page, card or section that uses this
 * media updates at once, with nothing to re-link. The old file is removed
 * from Storage afterwards.
 */
export async function replaceMediaFile(
  supabase: SupabaseClient<Database>,
  media: MediaRow,
  file: File,
  onProgress?: (fraction: number) => void
): Promise<ClientUploadResult> {
  const bucket: MediaBucket = media.bucket_id ?? (media.kind === "video" ? "videos" : media.kind === "document" ? "documents" : "media");
  const sent = await sendToStorage(supabase, file, bucket, media.category, onProgress);
  if (!sent.ok) return { ok: false, error: sent.error };

  const { data, error } = await supabase
    .from("media")
    .update({ bucket_id: bucket, storage_path: sent.path, external_url: null, file_name: file.name, mime_type: file.type, file_size: file.size, uploaded_by: sent.userId })
    .eq("id", media.id)
    .select("*")
    .single();
  if (error || !data) {
    await supabase.storage.from(bucket).remove([sent.path]);
    return { ok: false, error: error?.message ?? "Could not update the file's record." };
  }
  if (media.bucket_id && media.storage_path) await supabase.storage.from(media.bucket_id).remove([media.storage_path]);
  return { ok: true, data };
}

"use client";

import { createClient } from "@/lib/supabase/client";
import { must } from "@/lib/cms/adminQueries";
import { getMediaUsage } from "@/lib/cms/mediaUsage";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { MediaLibrary } from "@/components/admin/MediaLibrary";

async function loadMedia() {
  const supabase = createClient();
  const [items, usage] = await Promise.all([
    supabase.from("media").select("*").order("created_at", { ascending: false }).then((r) => must(r, "the media library")),
    getMediaUsage(),
  ]);
  return { items, usage };
}

export default function AdminMediaPage() {
  const data = useAdminData(loadMedia);
  if (data === undefined) return <AdminLoading />;

  return (
    <div>
      <h1 className="text-xl font-bold text-brand-navy">Media Library</h1>
      <p className="mt-1 max-w-3xl text-sm text-brand-muted">
        Every image, video, video cover and PDF the site uses, stored in Supabase Storage. Files you pick while editing a
        card, hero, video or article come from here too. Replacing a file updates every place that uses it.
      </p>
      <div className="mt-6">
        <MediaLibrary initialItems={data.items} usage={data.usage} />
      </div>
    </div>
  );
}

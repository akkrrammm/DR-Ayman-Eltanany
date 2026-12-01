import { createClient } from "@/lib/supabase/client";
import { mustMaybe } from "@/lib/cms/adminQueries";
import type { MediaRow } from "@/lib/cms/media";

/**
 * Readers for the single-row settings tables. A failed read throws (the
 * screen shows its error state) — an empty form here could otherwise be
 * saved over the real settings.
 */

type Client = ReturnType<typeof createClient>;

async function getMedia(supabase: Client, id: string | null): Promise<MediaRow | null> {
  if (!id) return null;
  return mustMaybe(await supabase.from("media").select("*").eq("id", id).maybeSingle(), "a media file");
}

export async function getSiteSettings() {
  const supabase = createClient();
  const site = mustMaybe(await supabase.from("site_settings").select("*").eq("id", true).maybeSingle(), "website settings");
  if (!site) return null;
  const [logo, favicon, ogImage] = await Promise.all([
    getMedia(supabase, site.logo_media_id),
    getMedia(supabase, site.favicon_media_id),
    getMedia(supabase, site.default_og_image_id),
  ]);
  return { ...site, logo_media_id: logo, favicon_media_id: favicon, default_og_image_id: ogImage };
}

export async function getNavbarSettings() {
  const supabase = createClient();
  return mustMaybe(await supabase.from("navbar_settings").select("*").eq("id", true).maybeSingle(), "navbar settings");
}

export async function getFooterSettings() {
  const supabase = createClient();
  return mustMaybe(await supabase.from("footer_settings").select("*").eq("id", true).maybeSingle(), "footer settings");
}

export async function getCtaSettings() {
  const supabase = createClient();
  const cta = mustMaybe(await supabase.from("cta_settings").select("*").eq("id", true).maybeSingle(), "the Final CTA");
  if (!cta) return null;
  return { ...cta, background_image_id: await getMedia(supabase, cta.background_image_id) };
}

export async function getContactSettings() {
  const supabase = createClient();
  return mustMaybe(await supabase.from("contact_settings").select("*").eq("id", true).maybeSingle(), "contact information");
}

export async function getContactFormSettings() {
  const supabase = createClient();
  return mustMaybe(await supabase.from("contact_form_settings").select("*").eq("id", true).maybeSingle(), "contact form settings");
}

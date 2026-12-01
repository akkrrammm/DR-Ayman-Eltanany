"use client";

import { getCtaSettings } from "@/lib/cms/adminSettingsQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  { key: "is_visible", label: "Show the Final CTA on the site", type: "toggle" },
  { key: "primary_url", label: "Primary Button Link", type: "url", required: true, help: "A page path such as /contact, or a full URL." },
  { key: "secondary_url", label: "Secondary Button Link", type: "url", required: true },
  { key: "background_image_id", label: "Background Image (optional)", type: "media", mediaCategory: "general", help: "A photo behind the brand gradient. The gradient stays on top so the text remains readable." },
  { key: "heading", label: "Heading", type: "text", bilingual: true, required: true },
  { key: "description", label: "Description", type: "textarea", bilingual: true },
  { key: "primary_label", label: "Primary Button Label", type: "text", bilingual: true, required: true },
  { key: "secondary_label", label: "Secondary Button Label", type: "text", bilingual: true, required: true },
  { key: "background_image_alt", label: "Background Image Alt Text", type: "text", bilingual: true },
];

export default function AdminCtaSettingsPage() {
  const cta = useAdminData(getCtaSettings);
  if (cta === undefined) return <AdminLoading />;
  return (
    <SettingsForm
      table="cta_settings"
      title="Final CTA"
      description="The one closing call-to-action at the bottom of Home, About, Services, Videos and Articles. Editing it here updates every page."
      fields={fields}
      initialValues={cta ?? {}}
    />
  );
}

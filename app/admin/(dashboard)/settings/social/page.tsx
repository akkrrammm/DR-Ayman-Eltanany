"use client";

import { getAdminSocialLinks } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";

// Only platforms the site has an icon for.
const PLATFORMS = [
  { value: "phone", label: "Phone" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
];

const fields: FieldConfig[] = [
  { key: "platform", label: "Platform (sets the icon)", type: "select", options: PLATFORMS, required: true },
  { key: "value", label: "Link", type: "url", required: true, help: "The full profile address (https://facebook.com/…), tel:+20… for phone, or https://wa.me/20… for WhatsApp." },
  { key: "label", label: "Accessible Name", type: "text", bilingual: true, required: true, help: "Read out by screen readers, e.g. Facebook / فيسبوك." },
];

export default function AdminSocialSettingsPage() {
  const rows = useAdminData(getAdminSocialLinks);
  if (rows === undefined) return <AdminLoading />;
  return (
    <CollectionManager
      table="social_links"
      title="Social Media"
      description="The icons in every page's hero panel and in the footer, in this order. Hide one to remove it without deleting it."
      fields={fields}
      rows={rows}
      titleField="label"
      filters={[{ key: "platform", label: "Platform", options: PLATFORMS }]}
      emptyRow={{ platform: "facebook", value: "https://", is_active: true }}
    />
  );
}

"use client";

import Link from "next/link";
import { getContactSettings } from "@/lib/cms/adminSettingsQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  { key: "phone_display", label: "Phone (as shown)", type: "text", required: true, help: "e.g. 010 1234 5678" },
  { key: "phone_href", label: "Phone (for calling)", type: "text", required: true, help: "tel: followed by the full international number, e.g. tel:+201012345678" },
  { key: "phone_2_display", label: "Second Phone (as shown, optional)", type: "text", help: "Shown beside the first number in the hero panel, footer, Contact page and clinic cards. Leave empty if there is only one number." },
  { key: "phone_2_href", label: "Second Phone (for calling, optional)", type: "text", help: "tel: followed by the full international number, e.g. tel:+201223406728" },
  { key: "whatsapp_number", label: "WhatsApp Number", type: "text", help: "Digits only, with the country code and no + or spaces, e.g. 201012345678. The contact form, the hero panel and the footer all send to this number." },
  { key: "email", label: "Email (optional)", type: "text", help: "Hidden everywhere while empty." },
  { key: "working_hours", label: "General Booking Hours", type: "text", bilingual: true, help: "When the clinic takes bookings. Each branch's own visiting hours are set in Content → Clinic Locations." },
];

export default function AdminContactSettingsPage() {
  const contact = useAdminData(getContactSettings);
  if (contact === undefined) return <AdminLoading />;
  return (
    <SettingsForm
      table="contact_settings"
      title="Contact Information"
      description={
        <>
          Phone, WhatsApp, email and booking hours — shown in every page&apos;s hero panel, the footer and the Contact page.
          Clinic addresses, maps and photos are in{" "}
          <Link href="/admin/content/locations" className="font-semibold text-brand-accent-strong hover:underline">Content → Clinic Locations</Link>.
        </>
      }
      fields={fields}
      initialValues={contact ?? {}}
    />
  );
}

"use client";

import { getAdminContactLocations } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  { key: "map_url", label: "Map Link", type: "url", help: "Opened when the location card is clicked: a Google Maps share link." },
  { key: "image_id", label: "Location Image (optional)", type: "media", mediaCategory: "general", help: "A photo of the clinic or a map screenshot, shown on the card. Clicking it opens the map link. Without one, the card shows its drawn map pattern." },
  { key: "name", label: "Location Name", type: "text", bilingual: true, required: true, help: "e.g. Downtown Branch" },
  { key: "address", label: "Address", type: "textarea", bilingual: true, required: true },
  { key: "hours", label: "Visiting Hours", type: "text", bilingual: true, help: "The specific days/times the doctor is at this branch, e.g. \"Sat 7 PM · Mon 8 PM\"." },
  { key: "image_alt", label: "Location Image Alt Text", type: "text", bilingual: true },
];

export default function AdminContactLocationsPage() {
  const rows = useAdminData(getAdminContactLocations);
  if (rows === undefined) return <AdminLoading />;
  return (
    <CollectionManager
      table="contact_locations"
      title="Clinic Locations"
      description="Every branch shown on the Contact page and in the Footer. This is separate from Global Settings → Contact Information, which holds the phone/WhatsApp/email/general booking hours shared by every branch."
      fields={fields}
      rows={rows}
      titleField="name"
      emptyRow={{ name_en: "", name_ar: "", address_en: "", address_ar: "", is_active: true }}
    />
  );
}

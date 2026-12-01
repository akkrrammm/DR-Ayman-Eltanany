"use client";

import { getAdminCertificates } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  { key: "image_id", label: "Certificate Image", type: "media", mediaCategory: "certificates", help: "A scan or photo of the certificate, portrait 7:9." },
  { key: "year", label: "Year", type: "text", required: true },
  { key: "title", label: "Title", type: "text", bilingual: true, required: true },
  { key: "institution", label: "Institution", type: "text", bilingual: true, required: true },
  { key: "description", label: "Description (optional)", type: "textarea", bilingual: true, help: "A short line under the institution on the card. Hidden while empty." },
  { key: "image_alt", label: "Image Alt Text", type: "text", bilingual: true },
];

export default function AdminCertificatesPage() {
  const rows = useAdminData(getAdminCertificates);
  if (rows === undefined) return <AdminLoading />;
  return (
    <CollectionManager
      table="certificates"
      title="Certificates"
      description="The About page's certificate slider, in this order. Upload, replace, reorder, hide or delete certificates here."
      fields={fields}
      rows={rows}
      emptyRow={{ year: "", is_active: true }}
    />
  );
}

"use client";

import { getAdminCareerItems } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";
import { ICON_SETS } from "@/components/admin/IconPicker";

const fields: FieldConfig[] = [
  { key: "year", label: "Year / Period (English)", type: "text", required: true, help: "e.g. 2010, 1995–2000 or Today" },
  { key: "year_ar", label: "Year / Period (Arabic, optional)", type: "text", help: "e.g. اليوم. Leave empty to show the English value on the Arabic site too." },
  { key: "icon", label: "Icon", type: "icon", iconOptions: [...ICON_SETS.stats, ...ICON_SETS.trust, ...ICON_SETS.medical, ...ICON_SETS.general], required: true },
  { key: "image_id", label: "Optional Image", type: "media", mediaCategory: "doctor", help: "A small photo at the top of this milestone's card. Hidden while empty." },
  { key: "position", label: "Position / Achievement", type: "text", bilingual: true, required: true },
  { key: "institution", label: "Institution", type: "text", bilingual: true, required: true },
  { key: "description", label: "Description", type: "textarea", bilingual: true },
];

export default function AdminCareerPage() {
  const rows = useAdminData(getAdminCareerItems);
  if (rows === undefined) return <AdminLoading />;
  return (
    <CollectionManager
      table="career_items"
      title="Career Journey"
      description="Powers the About page's timeline, in this order (earliest first)."
      fields={fields}
      rows={rows}
      emptyRow={{ year: "", icon: "experience", is_active: true }}
    />
  );
}

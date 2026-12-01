"use client";

import { getAdminStatistics } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";
import { ICON_SETS } from "@/components/admin/IconPicker";

const fields: FieldConfig[] = [
  { key: "icon", label: "Icon", type: "icon", iconOptions: [...ICON_SETS.stats, ...ICON_SETS.trust, ...ICON_SETS.medical], required: true },
  { key: "value", label: "Number", type: "number", required: true, help: "0 shows a dash (—) until the real figure is known." },
  { key: "prefix", label: "Prefix (optional)", type: "text", help: "Shown before the number, e.g. ~ or >." },
  { key: "suffix", label: "Suffix", type: "text", help: "e.g. + or %" },
  { key: "label", label: "Label", type: "text", bilingual: true, required: true },
  { key: "description", label: "Description (optional)", type: "text", bilingual: true, help: "A small line under the label. Hidden while empty." },
];

export default function AdminStatisticsPage() {
  const rows = useAdminData(getAdminStatistics);
  if (rows === undefined) return <AdminLoading />;
  return (
    <CollectionManager
      table="statistics"
      title="Statistics"
      description="Shared, in this order, by both the Home page and the About page — edit once, both update."
      fields={fields}
      rows={rows}
      emptyRow={{ icon: "experience", value: 0, prefix: "", suffix: "+", is_active: true }}
    />
  );
}

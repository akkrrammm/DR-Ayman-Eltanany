"use client";

import { useCallback } from "react";
import { getAdminConditions, getAdminServices } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { SelectionNote, careEmptyRow, careFields } from "../careFields";

const fields = careFields("condition");

export default function AdminConditionsPage() {
  const loader = useCallback(() => Promise.all([getAdminConditions(), getAdminServices()]), []);
  const data = useAdminData(loader);
  if (data === undefined) return <AdminLoading />;
  const [rows, services] = data;
  return (
    <CollectionManager
      table="conditions"
      title="Conditions"
      description={<SelectionNote kind="condition" />}
      fields={fields}
      rows={rows}
      hasFeatured
      preview="care"
      seoHref="/admin/seo/conditions"
      liveHref={(row) => (row.is_active !== false && row.slug ? `/en/conditions/${row.slug}` : null)}
      relation={{
        config: { junction: "service_condition_links", ownKey: "condition_id", otherKey: "service_id" },
        label: "Related Services",
        help: "Listed at the end of this condition's pop-up and page, and this condition appears under “Related Conditions” on each service you pick.",
        options: services.map((s) => ({ id: s.id as string, label: `${s.title_en as string}${s.is_active === false ? " (hidden)" : ""}` })),
      }}
      emptyRow={careEmptyRow()}
    />
  );
}

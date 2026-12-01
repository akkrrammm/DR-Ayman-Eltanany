"use client";

import { useCallback } from "react";
import { getAdminConditions, getAdminServices } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { SelectionNote, careEmptyRow, careFields } from "../careFields";

const fields = careFields("service");

export default function AdminServicesPage() {
  const loader = useCallback(() => Promise.all([getAdminServices(), getAdminConditions()]), []);
  const data = useAdminData(loader);
  if (data === undefined) return <AdminLoading />;
  const [rows, conditions] = data;
  return (
    <CollectionManager
      table="services"
      title="Services"
      description={<SelectionNote kind="service" />}
      fields={fields}
      rows={rows}
      hasFeatured
      preview="care"
      seoHref="/admin/seo/services"
      liveHref={(row) => (row.is_active !== false && row.slug ? `/en/services/${row.slug}` : null)}
      relation={{
        config: { junction: "service_condition_links", ownKey: "service_id", otherKey: "condition_id" },
        label: "Related Conditions",
        help: "Listed at the end of this service's pop-up and page, and this service appears under “Related Services” on each condition you pick.",
        options: conditions.map((c) => ({ id: c.id as string, label: `${c.title_en as string}${c.is_active === false ? " (hidden)" : ""}` })),
      }}
      emptyRow={careEmptyRow()}
    />
  );
}

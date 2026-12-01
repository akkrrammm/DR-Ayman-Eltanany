"use client";

import Link from "next/link";
import { getAdminTrustPoints } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { trustPointFields } from "./fields";

export default function AdminTrustPointsPage() {
  const rows = useAdminData(getAdminTrustPoints);
  if (rows === undefined) return <AdminLoading />;
  return (
    <CollectionManager
      table="trust_points"
      title="Why Choose Us Points"
      description={
        <>
          The points listed in the Home page&apos;s &ldquo;Why choose&rdquo; section, in this order. The section&apos;s heading,
          description and portrait are in{" "}
          <Link href="/admin/pages/home" className="font-semibold text-brand-accent-strong hover:underline">
            Pages → Home → Why Choose
          </Link>
          .
        </>
      }
      fields={trustPointFields}
      rows={rows}
      emptyRow={{ icon: "experience", is_active: true, description_en: "", description_ar: "" }}
    />
  );
}

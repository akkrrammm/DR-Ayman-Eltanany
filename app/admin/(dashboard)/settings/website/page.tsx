"use client";

import Link from "next/link";
import { getSiteSettings } from "@/lib/cms/adminSettingsQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  { key: "logo_media_id", label: "Logo", type: "media", mediaCategory: "general", help: "Shown beside the name in the navbar, mobile menu and footer. Square works best. Leave empty for the name only." },
  { key: "org_name", label: "Doctor Name", type: "text", bilingual: true, required: true, help: "In the navbar, footer and the site's structured data." },
  { key: "doctor_credentials", label: "Professional Title", type: "text", bilingual: true, required: true, help: "Under the name, e.g. Orthopedic Surgeon." },
];

export default function AdminWebsiteSettingsPage() {
  const site = useAdminData(getSiteSettings);
  if (site === undefined) return <AdminLoading />;
  return (
    <SettingsForm
      table="site_settings"
      title="Website Settings"
      description={
        <>
          The doctor&apos;s identity, used across the whole site. The website&apos;s title, address, favicon and search
          defaults are in{" "}
          <Link href="/admin/seo/global" className="font-semibold text-brand-accent-strong hover:underline">SEO → Global SEO</Link>.
        </>
      }
      fields={fields}
      initialValues={site ?? {}}
    />
  );
}

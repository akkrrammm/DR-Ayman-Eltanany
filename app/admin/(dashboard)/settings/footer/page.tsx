"use client";

import Link from "next/link";
import { getFooterSettings, getSiteSettings } from "@/lib/cms/adminSettingsQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { FieldConfig } from "@/components/admin/CollectionManager";
import { IdentityCard } from "../IdentityCard";

const fields: FieldConfig[] = [
  { key: "description", label: "Description (under the name)", type: "textarea", bilingual: true },
  { key: "copyright", label: "Copyright Line", type: "text", bilingual: true, required: true, help: "Shown after “© <year> <name> —”." },
];

const loadFooterScreen = () => Promise.all([getFooterSettings(), getSiteSettings()]);

export default function AdminFooterSettingsPage() {
  const loaded = useAdminData(loadFooterScreen);
  if (loaded === undefined) return <AdminLoading />;
  const [footer, site] = loaded;
  return (
    <SettingsForm
      table="footer_settings"
      title="Footer"
      description={
        <>
          Shown at the bottom of every page. Its other parts are shared, so they&apos;re edited once: links in{" "}
          <Link className="font-semibold text-brand-accent-strong hover:underline" href="/admin/settings/navbar">Navbar</Link>, phone, email and hours in{" "}
          <Link className="font-semibold text-brand-accent-strong hover:underline" href="/admin/settings/contact">Contact Information</Link>, clinics in{" "}
          <Link className="font-semibold text-brand-accent-strong hover:underline" href="/admin/content/locations">Clinic Locations</Link>, icons in{" "}
          <Link className="font-semibold text-brand-accent-strong hover:underline" href="/admin/settings/social">Social Media</Link>, column headings in{" "}
          <Link className="font-semibold text-brand-accent-strong hover:underline" href="/admin/settings/labels">Buttons &amp; Labels</Link>.
        </>
      }
      fields={fields}
      initialValues={footer ?? {}}
    >
      <IdentityCard site={site} />
    </SettingsForm>
  );
}

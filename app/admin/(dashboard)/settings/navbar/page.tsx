"use client";

import { getNavbarSettings, getSiteSettings } from "@/lib/cms/adminSettingsQueries";
import { getAdminNavigationItems } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";
import { IdentityCard } from "../IdentityCard";

const navFields: FieldConfig[] = [
  { key: "appointment_url", label: "Appointment Button Link", type: "url", required: true, help: "A page path such as /contact, or a full URL (e.g. a booking site)." },
  { key: "appointment_label", label: "Appointment Button Label", type: "text", bilingual: true, required: true },
];

const navItemFields: FieldConfig[] = [
  { key: "url", label: "Link", type: "url", required: true, help: "A page path: / for Home, /about, /services, /videos, /articles, /contact." },
  { key: "label", label: "Label", type: "text", bilingual: true, required: true },
];

const loadNavbarScreen = () => Promise.all([getNavbarSettings(), getSiteSettings(), getAdminNavigationItems()]);

export default function AdminNavbarSettingsPage() {
  const loaded = useAdminData(loadNavbarScreen);
  if (loaded === undefined) return <AdminLoading />;
  const [navbar, site, navItems] = loaded;

  return (
    <SettingsForm
      table="navbar_settings"
      title="Navbar"
      description="The navigation bar at the top of every page, and the mobile menu."
      fields={navFields}
      initialValues={{
        appointment_url: navbar?.appointment_url,
        appointment_label_en: navbar?.appointment_label_en,
        appointment_label_ar: navbar?.appointment_label_ar,
      }}
    >
      <IdentityCard site={site} />
      <h2 className="mb-1 mt-8 text-base font-bold text-brand-navy">Navigation Links</h2>
      <p className="mb-4 text-sm text-brand-muted">Shown in the navbar, the mobile menu and the footer&apos;s Quick Links, in this order.</p>
      <CollectionManager table="navigation_items" title="" fields={navItemFields} rows={navItems} titleField="label" emptyRow={{ url: "/", is_active: true }} />
    </SettingsForm>
  );
}

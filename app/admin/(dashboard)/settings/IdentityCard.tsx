import Link from "next/link";
import { resolveMediaUrl, type MediaRow } from "@/lib/cms/media";

/** The doctor's name, title and logo — shown on the Navbar and Footer screens, edited once in Website Settings. */
export function IdentityCard({ site }: { site: { org_name_en: string; org_name_ar: string; doctor_credentials_en: string; logo_media_id: MediaRow | null } | null }) {
  const logo = resolveMediaUrl(site?.logo_media_id ?? null);
  return (
    <div className="glass-panel mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-brand-navy text-[10px] text-white/70">
          {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of an arbitrary uploaded logo */}
          {logo ? <img src={logo} alt="" className="h-full w-full object-cover" /> : "No logo"}
        </div>
        <div>
          <p className="text-sm font-bold text-brand-navy">{site?.org_name_en}</p>
          <p className="text-sm font-semibold text-brand-ink-soft" dir="rtl">{site?.org_name_ar}</p>
          <p className="text-xs text-brand-muted">{site?.doctor_credentials_en}</p>
        </div>
      </div>
      <Link href="/admin/settings/website" className="text-xs font-semibold text-brand-accent-strong hover:underline">
        Logo, name &amp; title are edited in Website Settings →
      </Link>
    </div>
  );
}

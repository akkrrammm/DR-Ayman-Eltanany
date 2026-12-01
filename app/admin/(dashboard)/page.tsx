"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { useFeedback } from "@/components/admin/feedback";
import { ADMIN_NAV } from "@/components/admin/Sidebar";
import { must } from "@/lib/cms/adminQueries";

type CountTable = "services" | "conditions" | "videos" | "faqs" | "certificates" | "statistics";

async function loadDashboard() {
  const supabase = createClient();
  const head = { count: "exact" as const, head: true };
  const n = async (query: PromiseLike<{ count: number | null; error: { message: string } | null }>) => {
    const { count, error } = await query;
    if (error) throw new Error(error.message);
    return count ?? 0;
  };
  const tables: CountTable[] = ["services", "conditions", "videos", "faqs", "certificates", "statistics"];
  // Every table counted here has is_active; the cast just picks one for the type checker.
  const from = (t: CountTable) => supabase.from(t as "services");
  const [totals, hidden, articles, drafts, media, rebuilds] = await Promise.all([
    Promise.all(tables.map((t) => n(from(t).select("id", head)))),
    Promise.all(tables.map((t) => n(from(t).select("id", head).eq("is_active", false)))),
    n(supabase.from("articles").select("id", head).eq("status", "published")),
    n(supabase.from("articles").select("id", head).eq("status", "draft")),
    n(supabase.from("media").select("id", head)),
    supabase.from("site_rebuild_requests").select("*").order("requested_at", { ascending: false }).limit(5).then((r) => must(r, "rebuild history")),
  ]);
  return { tables, totals, hidden, articles, drafts, media, rebuilds };
}

const LABELS: Record<CountTable, { label: string; href: string }> = {
  services: { label: "Services", href: "/admin/content/services" },
  conditions: { label: "Conditions", href: "/admin/content/conditions" },
  videos: { label: "Videos", href: "/admin/content/videos" },
  faqs: { label: "FAQs", href: "/admin/content/faqs" },
  certificates: { label: "Certificates", href: "/admin/content/certificates" },
  statistics: { label: "Statistics", href: "/admin/content/statistics" },
};

function timeAgo(iso: string): string {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return new Date(iso).toLocaleString();
}

export default function AdminDashboardPage() {
  const data = useAdminData(loadDashboard);
  const { toast } = useFeedback();
  const [publishing, setPublishing] = useState(false);
  const [lastManual, setLastManual] = useState<{ at: string; targets: string[] } | null>(null);
  if (data === undefined) return <AdminLoading />;

  const last = lastManual ?? (data.rebuilds[0] ? { at: data.rebuilds[0].requested_at, targets: data.rebuilds[0].targets } : null);
  const hookConfigured = data.rebuilds.some((r) => r.targets.length > 0) || (lastManual?.targets.length ?? 0) > 0;

  async function publishNow() {
    setPublishing(true);
    const { data: targets, error } = await createClient().rpc("request_rebuild_now");
    setPublishing(false);
    if (error) {
      toast("error", "Couldn't start the update", error.message);
      return;
    }
    setLastManual({ at: new Date().toISOString(), targets: targets ?? [] });
    if (!targets?.length) toast("error", "No deploy hook is set up yet", "The request was logged, but nothing will rebuild the live site until a hook is configured (see SETUP.md).");
    else toast("success", "Live site update started", "It usually takes 2–4 minutes.");
  }

  const pages = ADMIN_NAV.find((g) => g.label === "Pages")?.items ?? [];

  return (
    <div>
      <h1 className="text-xl font-bold text-brand-navy">Dashboard</h1>
      <p className="mt-1 max-w-3xl text-sm text-brand-muted">
        Everything here mirrors the live site. To change something on a page, open <strong>Pages</strong> and pick the
        section; shared items (services, videos, articles…) are under <strong>Content</strong>.
      </p>

      <div className="glass-card mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-brand-navy">Live site</p>
          <p className="mt-1 text-xs text-brand-muted">
            Every save automatically rebuilds the public website; changes appear a few minutes later.{" "}
            {last ? (
              <>
                Last update requested <strong className="text-brand-ink">{timeAgo(last.at)}</strong>
                {last.targets.length ? ` (${last.targets.join(" + ")})` : " — but no deploy hook is configured"}.
              </>
            ) : (
              "No updates requested yet."
            )}
          </p>
          {!hookConfigured && data.rebuilds.length > 0 && (
            <p className="mt-2 text-xs font-semibold text-danger">
              Saves are stored, but the live site won&apos;t update by itself until a deploy hook is configured (SETUP.md, “Automatic rebuild”).
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="/" target="_blank" rel="noreferrer" className="glass-panel rounded-full px-4 py-2 text-xs font-semibold text-brand-navy hover:text-brand-accent-strong">
            View live site ↗
          </a>
          <button type="button" onClick={publishNow} disabled={publishing} className="bg-brand-accent hover:bg-brand-accent-hover rounded-full px-4 py-2 text-xs font-semibold text-white shadow-glass disabled:opacity-60">
            {publishing ? "Starting…" : "Publish changes now"}
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {data.tables.map((table, i) => (
          <Link key={table} href={LABELS[table].href} className="glass-card glass-card-hover rounded-2xl p-4 text-center">
            <p className="text-2xl font-extrabold text-brand-navy">{data.totals[i]}</p>
            <p className="mt-1 text-xs font-medium text-brand-muted">{LABELS[table].label}</p>
            {data.hidden[i] > 0 && <p className="text-[10px] text-brand-muted">{data.hidden[i]} hidden</p>}
          </Link>
        ))}
        <Link href="/admin/content/articles" className="glass-card glass-card-hover rounded-2xl p-4 text-center">
          <p className="text-2xl font-extrabold text-brand-navy">{data.articles}</p>
          <p className="mt-1 text-xs font-medium text-brand-muted">Published articles</p>
          {data.drafts > 0 && <p className="text-[10px] text-brand-accent-strong">{data.drafts} draft{data.drafts === 1 ? "" : "s"}</p>}
        </Link>
        <Link href="/admin/media" className="glass-card glass-card-hover rounded-2xl p-4 text-center">
          <p className="text-2xl font-extrabold text-brand-navy">{data.media}</p>
          <p className="mt-1 text-xs font-medium text-brand-muted">Media files</p>
        </Link>
      </div>

      <h2 className="mt-10 text-sm font-bold uppercase tracking-wide text-brand-ink-soft">Pages</h2>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((p) => (
          <Link key={p.href} href={p.href} className="glass-panel flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-brand-ink hover:text-brand-accent-strong">
            {p.label}
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-sm font-bold uppercase tracking-wide text-brand-ink-soft">Shared across every page</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(ADMIN_NAV.find((g) => g.label === "Global Settings")?.items ?? []).map((p) => (
          <Link key={p.href} href={p.href} className="glass-panel rounded-xl px-4 py-3 text-sm font-semibold text-brand-ink hover:text-brand-accent-strong">
            {p.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

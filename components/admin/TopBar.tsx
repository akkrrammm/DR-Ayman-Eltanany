"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "@/app/admin/actions/auth";
import { useFeedback } from "@/components/admin/feedback";
import { breadcrumbFor } from "@/components/admin/Sidebar";

export function TopBar({ email, role, onOpenNav }: { email: string; role: string; onOpenNav: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const { confirmDiscard } = useFeedback();
  const crumbs = breadcrumbFor(pathname);

  async function handleSignOut() {
    if (!confirmDiscard()) return;
    await signOut();
    router.replace("/admin/login");
  }

  return (
    <header className="glass-panel sticky top-0 z-30 flex items-center justify-between gap-3 rounded-none border-b px-4 py-3 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenNav}
          aria-label="Open navigation"
          className="glass-panel inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-brand-navy lg:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex min-w-0 items-center gap-1.5 text-sm">
            <li className="hidden sm:block">
              <Link href="/admin" className="font-semibold text-brand-muted hover:text-brand-ink">
                CMS
              </Link>
            </li>
            {crumbs.map((crumb, index) => (
              <li key={crumb} className="flex min-w-0 items-center gap-1.5">
                <span aria-hidden="true" className={index === 0 ? "hidden text-brand-muted sm:inline" : "text-brand-muted"}>
                  ›
                </span>
                <span className={index === crumbs.length - 1 ? "truncate font-semibold text-brand-navy" : "truncate text-brand-muted"}>{crumb}</span>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <a href="/" target="_blank" rel="noreferrer" className="hidden text-sm font-semibold text-brand-accent-strong hover:underline md:inline">
          View live site ↗
        </a>
        <div className="hidden text-end sm:block">
          <p className="max-w-[12rem] truncate text-sm font-semibold text-brand-ink">{email}</p>
          <p className="text-xs capitalize text-brand-muted">{role}</p>
        </div>
        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="glass-panel rounded-full px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:text-brand-accent-strong"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}

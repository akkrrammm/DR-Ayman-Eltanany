"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface NavLeaf {
  label: string;
  href: string;
}
export interface NavGroup {
  label: string;
  items: NavLeaf[];
}

/**
 * The CMS mirrors the website: "Pages" lists the six real pages (each opens
 * its sections in on-page order), "Content" the shared records those pages
 * show, then the site-wide settings and SEO.
 */
export const ADMIN_NAV: NavGroup[] = [
  {
    label: "Pages",
    items: [
      { label: "Home", href: "/admin/pages/home" },
      { label: "About Dr. Ayman El-Tanany", href: "/admin/pages/about" },
      { label: "Services", href: "/admin/pages/services" },
      { label: "Videos", href: "/admin/pages/videos" },
      { label: "Articles", href: "/admin/pages/articles" },
      { label: "Contact Us", href: "/admin/pages/contact" },
    ],
  },
  {
    label: "Content",
    items: [
      { label: "Services", href: "/admin/content/services" },
      { label: "Conditions", href: "/admin/content/conditions" },
      { label: "Certificates", href: "/admin/content/certificates" },
      { label: "Career Journey", href: "/admin/content/career" },
      { label: "Statistics", href: "/admin/content/statistics" },
      { label: "FAQs", href: "/admin/content/faqs" },
      { label: "Videos", href: "/admin/content/videos" },
      { label: "Articles", href: "/admin/content/articles" },
      { label: "Why Choose Us Points", href: "/admin/content/trust-points" },
      { label: "Clinic Locations", href: "/admin/content/locations" },
      { label: "Doctor Photo Gallery", href: "/admin/content/doctor-gallery" },
      { label: "Research Papers", href: "/admin/content/research" },
      { label: "Patient Reviews", href: "/admin/content/reviews" },
    ],
  },
  {
    label: "Global Settings",
    items: [
      { label: "Navbar", href: "/admin/settings/navbar" },
      { label: "Footer", href: "/admin/settings/footer" },
      { label: "Final CTA", href: "/admin/settings/cta" },
      { label: "Contact Information", href: "/admin/settings/contact" },
      { label: "Contact Form", href: "/admin/settings/contact-form" },
      { label: "Social Media", href: "/admin/settings/social" },
      { label: "Buttons & Labels", href: "/admin/settings/labels" },
      { label: "Website Settings", href: "/admin/settings/website" },
    ],
  },
  {
    label: "SEO",
    items: [
      { label: "Global SEO", href: "/admin/seo/global" },
      { label: "Page SEO", href: "/admin/seo/pages" },
      { label: "Service SEO", href: "/admin/seo/services" },
      { label: "Condition SEO", href: "/admin/seo/conditions" },
      { label: "Article SEO", href: "/admin/seo/articles" },
    ],
  },
];

const TOP_LEVEL: NavLeaf[] = [
  { label: "Dashboard", href: "/admin" },
  { label: "Media Library", href: "/admin/media" },
];

/** "Group › Page" for the current screen, shown as breadcrumbs in the top bar. */
export function breadcrumbFor(pathname: string): string[] {
  const path = pathname.replace(/\/+$/, "") || "/admin";
  const top = TOP_LEVEL.find((leaf) => leaf.href === path);
  if (top) return [top.label];
  for (const group of ADMIN_NAV) {
    const leaf = group.items.find((item) => item.href === path);
    if (leaf) return [group.label, leaf.label];
  }
  return [];
}

function NavLink({ item, onNavigate }: { item: NavLeaf; onNavigate?: () => void }) {
  const pathname = usePathname().replace(/\/+$/, "") || "/admin";
  const active = pathname === item.href;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active ? "bg-brand-navy text-white shadow-glass" : "text-brand-muted hover:bg-white/60 hover:text-brand-ink"
      )}
    >
      {item.label}
    </Link>
  );
}

function Group({ group, onNavigate }: { group: NavGroup; onNavigate?: () => void }) {
  const [open, setOpen] = useState<boolean>(true);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3 py-2 text-xs font-bold uppercase tracking-wider text-brand-ink-soft"
      >
        {group.label}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={cn("h-3.5 w-3.5 transition-transform", open ? "rotate-180" : "")} aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="flex flex-col gap-0.5">
          {group.items.map((item) => (
            <NavLink key={item.href} item={item} onNavigate={onNavigate} />
          ))}
        </div>
      )}
    </div>
  );
}

function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link href="/admin" onClick={onNavigate} className="mb-4 block px-3 py-2">
        <span className="text-sm font-extrabold text-brand-navy">Dr. Ayman El-Tanany</span>
        <span className="block text-xs text-brand-muted">CMS Dashboard</span>
      </Link>
      {TOP_LEVEL.map((item) => (
        <NavLink key={item.href} item={item} onNavigate={onNavigate} />
      ))}
      <div className="my-2 border-t border-brand-line/70" />
      {ADMIN_NAV.map((group) => (
        <Group key={group.label} group={group} onNavigate={onNavigate} />
      ))}
    </>
  );
}

/** Fixed sidebar on desktop. */
export function Sidebar() {
  return (
    <aside className="glass-panel sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-1 overflow-y-auto rounded-none border-e p-4 lg:flex">
      <NavContent />
    </aside>
  );
}

/** The same navigation as a slide-in drawer on phones and tablets. */
export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="CMS navigation">
      <button type="button" aria-label="Close navigation" className="absolute inset-0 bg-brand-navy/50" onClick={onClose} />
      <nav className="glass-card-strong absolute inset-y-0 start-0 flex w-72 max-w-[85vw] flex-col gap-1 overflow-y-auto p-4 shadow-glass-lg">
        <button type="button" onClick={onClose} className="mb-2 self-end rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-muted hover:text-brand-ink">
          Close ✕
        </button>
        <NavContent onNavigate={onClose} />
      </nav>
    </div>
  );
}

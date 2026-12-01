"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MobileNav, Sidebar } from "@/components/admin/Sidebar";
import { TopBar } from "@/components/admin/TopBar";
import { FeedbackProvider } from "@/components/admin/feedback";
import { createClient } from "@/lib/supabase/client";

// Static export has no server to check the session on each request, so the
// guard runs in the browser: signed-out visitors are sent to the login page
// before any CMS UI is shown, and a signed-in account without a CMS profile
// is signed out again. This is UX only — every CMS read and write is still
// enforced by Supabase RLS, which rejects anything without a valid CMS
// session regardless of what this page renders.
interface AdminSession {
  email: string;
  role: string;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<AdminSession | null | undefined>(undefined);
  const [navOpen, setNavOpen] = useState(false);
  const [navPath, setNavPath] = useState(pathname);

  // Close the mobile drawer whenever the screen changes.
  if (navPath !== pathname) {
    setNavPath(pathname);
    setNavOpen(false);
  }

  useEffect(() => {
    const supabase = createClient();
    let active = true;
    const toLogin = (reason?: string) =>
      router.replace(`/admin/login?next=${encodeURIComponent(window.location.pathname)}${reason ? `&reason=${reason}` : ""}`);

    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        if (active) toLogin();
        return;
      }
      const { data: profile } = await supabase.from("profiles").select("email, role").eq("id", user.id).maybeSingle();
      if (!profile) {
        // Signed in, but not a CMS user: nothing here would load anyway (RLS).
        await supabase.auth.signOut();
        if (active) toLogin("no-access");
        return;
      }
      if (active) setSession({ email: profile.email ?? user.email ?? "", role: profile.role });
    })();

    // Signing out in another tab, or an expired session, returns to the login page.
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" && active) toLogin();
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [router]);

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center" aria-busy="true">
        <p className="text-sm text-brand-muted">Checking your session…</p>
      </div>
    );
  }

  return (
    <FeedbackProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <MobileNav open={navOpen} onClose={() => setNavOpen(false)} />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar email={session.email} role={session.role} onOpenNav={() => setNavOpen(true)} />
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>
        </div>
      </div>
    </FeedbackProvider>
  );
}

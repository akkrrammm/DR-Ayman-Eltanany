"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, type AuthActionState } from "@/app/admin/actions/auth";
import { createClient } from "@/lib/supabase/client";

const initialState: AuthActionState = { error: null };

export function LoginForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(async (prev: AuthActionState, formData: FormData) => {
    // The page this visitor was sent here from, e.g. /admin/login?next=/admin/media.
    formData.set("next", new URLSearchParams(window.location.search).get("next") ?? "/admin");
    const result = await signIn(prev, formData);
    if (result.redirectTo) router.replace(result.redirectTo);
    return result;
  }, initialState);

  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const reason = new URLSearchParams(window.location.search).get("reason");
    if (reason === "no-access") {
      // Read from the URL after mount (static export), so no hydration mismatch.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNotice("That account isn't a CMS user. Ask the site administrator to give it access.");
    }
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      setNotice("The CMS isn't connected to Supabase yet. See SETUP.md to connect it.");
      return;
    }
    // Signed-in CMS users don't need to see the sign-in form again.
    createClient()
      .auth.getUser()
      .then(({ data: { user } }) => {
        if (user && reason !== "no-access") router.replace("/admin");
      });
  }, [router]);

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-4">
      {notice && (
        <p role="alert" className="rounded-xl bg-white/80 px-4 py-3 text-sm font-medium text-danger">
          {notice}
        </p>
      )}

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-brand-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          dir="ltr"
          className="glass-panel w-full rounded-xl border-transparent px-4 py-2.5 text-sm text-brand-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-brand-ink">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          dir="ltr"
          className="glass-panel w-full rounded-xl border-transparent px-4 py-2.5 text-sm text-brand-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm font-medium text-danger">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-brand-accent hover:bg-brand-accent-hover mt-1 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-glass transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glass-lg disabled:pointer-events-none disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}

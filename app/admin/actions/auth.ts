import { createClient } from "@/lib/supabase/client";

export interface AuthActionState {
  error: string | null;
  /** Where to go after a successful sign-in; the form navigates there. */
  redirectTo?: string;
}

export async function signIn(_prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");

  if (!email || !password) {
    return { error: "Enter both your email and password." };
  }

  try {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return { error: /fetch|network/i.test(error.message) ? "Couldn't reach the server. Check your connection and try again." : "Incorrect email or password." };
    }
  } catch {
    return { error: "The CMS isn't connected to Supabase yet (see SETUP.md), or the server can't be reached." };
  }

  return { error: null, redirectTo: next.startsWith("/admin") ? next : "/admin" };
}

export async function signOut(): Promise<void> {
  const supabase = createClient();
  await supabase.auth.signOut();
}

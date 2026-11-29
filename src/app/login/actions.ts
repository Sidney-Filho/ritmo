"use server";

import { redirect } from "next/navigation";
import { validateCredentials } from "@/lib/account-validation";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export type LoginState = { error: string | null; email: string };

export async function signIn(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const rawEmail = formData.get("email");
  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
  const checked = validateCredentials(rawEmail, formData.get("password"));

  if (!checked.ok) return { error: checked.error, email };

  if (!getSupabaseConfig()) {
    return { error: "Login is not set up on this server yet.", email };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(checked.value);

  if (error) {
    // 4xx means the server answered and said no; anything else is a failure
    // to reach it, which the person can retry.
    const rejected = error.status !== undefined && error.status < 500;

    return {
      error: rejected
        ? "Incorrect email or password."
        : "We could not reach the login service. Try again in a moment.",
      email,
    };
  }

  // redirect() works by throwing, so it stays outside any try/catch.
  redirect("/account");
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import LoginForm from "@/app/login/login-form";
import { getCurrentUser } from "@/lib/auth";
import { getSupabaseConfig } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "Log in | Ritmo" };

async function LoginContent() {
  if (!getSupabaseConfig()) {
    return (
      <p className="mt-6 rounded-lg bg-surface-2 px-4 py-3 text-sm text-muted">
        Login is not set up on this server yet. The planner works without it.
      </p>
    );
  }

  // Already signed in: skip the form.
  if (await getCurrentUser()) redirect("/account");

  return <LoginForm />;
}

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md pt-4 sm:pt-12">
      <div className="rounded-xl border border-line bg-surface p-6 shadow-card sm:p-8">
        <h1 className="font-display text-2xl font-bold tracking-tight">
          Log in to Ritmo
        </h1>
        <p className="mt-2 text-muted">
          Optional. Log in to keep your preferences in your account. Your tasks
          stay on this device either way.
        </p>

        <Suspense
          fallback={<div className="mt-6 h-56 animate-pulse rounded-lg bg-surface-2 motion-reduce:animate-none" />}
        >
          <LoginContent />
        </Suspense>
      </div>

      <p className="mt-4 text-center text-sm text-muted">
        <Link href="/" className="font-medium text-accent-soft-ink underline underline-offset-4">
          Continue without logging in
        </Link>
      </p>
    </main>
  );
}

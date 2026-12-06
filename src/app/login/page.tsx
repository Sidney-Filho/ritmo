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
      <p className="mt-8 rounded-lg bg-surface-2 px-4 py-3 text-sm text-muted">
        Login is not set up on this server yet. The planner works without it.
      </p>
    );
  }

  // Already signed in: skip the form.
  if (await getCurrentUser()) redirect("/account");

  return <LoginForm />;
}

/*
  A sample week drawn with the same bar shape as the logo: each bar is a day,
  its height the planned time, and the dashed line the time available. One
  day goes over, which is the idea the app is built around. Decorative only.
*/
const sampleWeek = [
  { day: "M", hours: 5 },
  { day: "T", hours: 7 },
  { day: "W", hours: 4 },
  { day: "T", hours: 9.5 },
  { day: "F", hours: 6 },
  { day: "S", hours: 2 },
  { day: "S", hours: 1 },
];
const AVAILABLE_HOURS = 8;
const CHART_MAX_HOURS = 10;

function SampleWeek() {
  return (
    <div aria-hidden="true" className="relative mt-10">
      <div
        className="absolute inset-x-0 border-t-2 border-dashed border-accent-soft-ink/40"
        style={{ bottom: `calc(1.75rem + ${(AVAILABLE_HOURS / CHART_MAX_HOURS) * 8}rem)` }}
      />
      <ul className="flex items-end gap-2.5">
        {sampleWeek.map(({ day, hours }, index) => (
          <li key={index} className="flex flex-1 flex-col items-center gap-2">
            <span
              className={`w-full rounded-md ${
                hours > AVAILABLE_HOURS ? "bg-p-high-ink" : "bg-accent"
              }`}
              style={{ height: `${(hours / CHART_MAX_HOURS) * 8}rem` }}
            />
            <span className="h-5 text-xs font-medium text-accent-soft-ink">{day}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 shrink-0"
    >
      <path d="m5.5 10.5 3 3 6-7" />
    </svg>
  );
}

const benefits = [
  "Your name and daily time, on every device",
  "Your tasks stay on this device, as before",
  "Log out whenever you like",
];

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-5xl md:pt-6">
      <div className="grid overflow-hidden rounded-2xl border border-line bg-surface shadow-card md:grid-cols-[1.05fr_1fr]">
        <section className="hidden flex-col justify-between bg-accent-soft p-10 text-accent-soft-ink md:flex lg:p-12">
          <div>
            <p className="text-sm font-semibold tracking-wide uppercase">Ritmo</p>
            <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance">
              Plan around the time you actually have.
            </h2>
            <SampleWeek />
          </div>

          <ul className="mt-10 space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2.5 font-medium">
                <CheckIcon />
                {benefit}
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <h1 className="font-display text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-muted">
            Log in to keep your preferences in your account. It is optional: the planner
            works without it.
          </p>

          <Suspense
            fallback={
              <div className="mt-8 h-64 animate-pulse rounded-lg bg-surface-2 motion-reduce:animate-none" />
            }
          >
            <LoginContent />
          </Suspense>

          <p className="mt-8 border-t border-line pt-6 text-center text-sm text-muted">
            Just planning today?{" "}
            <Link
              href="/"
              className="font-medium text-accent-soft-ink underline underline-offset-4 hover:text-ink"
            >
              Continue without logging in
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

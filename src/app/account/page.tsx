import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PasswordForm, ProfileForm } from "@/app/account/account-forms";
import { signOut } from "@/app/account/actions";
import { SubmitButton } from "@/components/form-ui";
import { parseProfile } from "@/lib/account-profile";
import { getCurrentUser } from "@/lib/auth";
import { formatMinutes } from "@/lib/dates";

export const metadata: Metadata = { title: "Account | Ritmo" };

function Card({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-line bg-surface p-6 shadow-card">
      <h2 className="font-display text-lg font-semibold tracking-tight">{title}</h2>
      {description ? <p className="mt-1 text-sm text-muted">{description}</p> : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

async function AccountContent() {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  const profile = parseProfile(user.metadata, user.email);

  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
      <Card title="Your details" description="Shown in the menu. Your email is how you log in.">
        <dl className="mb-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-muted">Email</dt>
            <dd className="mt-1 break-all font-medium">{user.email}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted">Daily time</dt>
            <dd className="mt-1 font-medium tabular-nums">
              {formatMinutes(profile.dailyAvailableMinutes)}
            </dd>
          </div>
        </dl>
        <ProfileForm profile={profile} />
      </Card>

      <div className="space-y-6">
        <Card title="Password">
          <PasswordForm />
        </Card>

        <Card title="Log out" description="Your tasks stay on this device.">
          <form action={signOut}>
            <SubmitButton pendingLabel="Logging out…" variant="secondary">
              Log out
            </SubmitButton>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <main>
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">Account</h1>
        <p className="mt-1 text-base text-muted">
          View and change your preferences.
        </p>
      </header>

      <Suspense
        fallback={<div className="mt-6 h-72 animate-pulse rounded-xl bg-surface-2 motion-reduce:animate-none" />}
      >
        <AccountContent />
      </Suspense>
    </main>
  );
}

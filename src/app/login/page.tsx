import { Suspense } from "react";
import { signIn } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

async function LoginError({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  if (error !== "1") return null;

  return (
    <p role="alert" className="text-sm">
      Could not sign in. Check your email and password and try again.
    </p>
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <main className="mx-auto max-w-md rounded-xl border border-line bg-surface p-6">
      <h1 className="text-2xl font-bold">Log in to Ritmo</h1>

      <form action={signIn} className="mt-6 space-y-4">
        <label className="block">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-1 w-full rounded-lg border border-line px-3 py-2"
          />
        </label>

        <label className="block">
          <span>Password</span>
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="mt-1 w-full rounded-lg border border-line px-3 py-2"
          />
        </label>

        <Suspense fallback={null}>
            <LoginError searchParams={searchParams} />
        </Suspense>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-700 px-4 py-2 font-medium text-white"
        >
          Log in
        </button>
      </form>
    </main>
  );
}
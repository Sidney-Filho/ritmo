"use client";

import { useActionState, useState } from "react";
import { Field, FormMessage, SubmitButton, inputClass } from "@/components/form-ui";
import { signIn, type LoginState } from "@/app/login/actions";

const initialState: LoginState = { error: null, email: "" };

function EyeIcon({ hidden }: { hidden: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 10s2.75-5.25 7.5-5.25S17.5 10 17.5 10s-2.75 5.25-7.5 5.25S2.5 10 2.5 10Z" />
      <circle cx="10" cy="10" r="2.25" />
      {hidden ? <path d="m3.5 3.5 13 13" /> : null}
    </svg>
  );
}

export default function LoginForm() {
  const [state, action] = useActionState(signIn, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action} className="mt-8 space-y-5" noValidate>
      <Field
        id="email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        placeholder="you@example.com"
        defaultValue={state.email}
        required
      />

      <div>
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            className={`${inputClass} pr-12`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute top-2 right-1 flex h-11 w-11 cursor-pointer items-center justify-center rounded-md text-muted transition-colors duration-150 hover:text-ink"
          >
            <EyeIcon hidden={showPassword} />
          </button>
        </div>
      </div>

      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}

      <SubmitButton pendingLabel="Logging in…" className="w-full">
        Log in
      </SubmitButton>
    </form>
  );
}

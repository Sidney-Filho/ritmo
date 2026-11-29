"use client";

import { useActionState } from "react";
import { Field, FormMessage, SubmitButton } from "@/components/form-ui";
import { signIn, type LoginState } from "@/app/login/actions";

const initialState: LoginState = { error: null, email: "" };

export default function LoginForm() {
  const [state, action] = useActionState(signIn, initialState);

  return (
    <form action={action} className="mt-6 space-y-5" noValidate>
      <Field
        id="email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        defaultValue={state.email}
        required
      />
      <Field
        id="password"
        name="password"
        type="password"
        label="Password"
        autoComplete="current-password"
        required
      />

      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}

      <SubmitButton pendingLabel="Logging in…" className="w-full">
        Log in
      </SubmitButton>
    </form>
  );
}

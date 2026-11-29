"use client";

import { useActionState } from "react";
import { Field, FormMessage, SubmitButton } from "@/components/form-ui";
import { changePassword, updateProfile } from "@/app/account/actions";
import { idleState } from "@/app/account/form-state";
import {
  MAX_DAILY_MINUTES,
  MAX_DISPLAY_NAME_LENGTH,
  MIN_DAILY_MINUTES,
  MIN_PASSWORD_LENGTH,
} from "@/lib/account-validation";
import type { Profile } from "@/lib/account-profile";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, action] = useActionState(updateProfile, idleState);
  const errors = state.fieldErrors;

  return (
    <form action={action} className="space-y-5" noValidate>
      <Field
        id="displayName"
        name="displayName"
        label="Display name"
        autoComplete="name"
        maxLength={MAX_DISPLAY_NAME_LENGTH}
        // Remount after each save so defaultValue shows what the server kept.
        key={`name-${state.values.displayName ?? profile.displayName}`}
        defaultValue={state.values.displayName ?? profile.displayName}
        error={errors.displayName}
        required
      />
      <Field
        id="dailyMinutes"
        name="dailyMinutes"
        label="Time available per day (minutes)"
        hint={`Between ${MIN_DAILY_MINUTES} and ${MAX_DAILY_MINUTES}. 480 minutes is 8 hours.`}
        inputMode="numeric"
        key={`minutes-${state.values.dailyMinutes ?? profile.dailyAvailableMinutes}`}
        defaultValue={state.values.dailyMinutes ?? String(profile.dailyAvailableMinutes)}
        error={errors.dailyMinutes}
        required
      />

      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
        {state.message ? (
          <FormMessage tone={state.status === "success" ? "success" : "error"}>
            {state.message}
          </FormMessage>
        ) : null}
      </div>
    </form>
  );
}

export function PasswordForm() {
  const [state, action] = useActionState(changePassword, idleState);

  return (
    <form
      // Remount after success so the password fields are emptied.
      key={state.status === "success" ? "done" : "form"}
      action={action}
      className="space-y-5"
      noValidate
    >
      <Field
        id="password"
        name="password"
        type="password"
        label="New password"
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        autoComplete="new-password"
        error={state.fieldErrors.password}
        required
      />
      <Field
        id="confirmation"
        name="confirmation"
        type="password"
        label="Repeat new password"
        autoComplete="new-password"
        required
      />

      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton pendingLabel="Changing…" variant="secondary">
          Change password
        </SubmitButton>
        {state.message ? (
          <FormMessage tone={state.status === "success" ? "success" : "error"}>
            {state.message}
          </FormMessage>
        ) : null}
      </div>
    </form>
  );
}

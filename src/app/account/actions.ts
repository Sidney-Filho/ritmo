"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  validateDailyMinutes,
  validateDisplayName,
  validateNewPassword,
} from "@/lib/account-validation";
import { getCurrentUser } from "@/lib/auth";
import { idleState, type FormState } from "@/app/account/form-state";
import { createClient } from "@/lib/supabase/server";

const SESSION_EXPIRED = "Your session has expired. Log in again.";

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function updateProfile(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = {
    displayName: text(formData, "displayName"),
    dailyMinutes: text(formData, "dailyMinutes"),
  };
  const name = validateDisplayName(values.displayName);
  const minutes = validateDailyMinutes(values.dailyMinutes);

  if (!name.ok || !minutes.ok) {
    return {
      status: "error",
      message: null,
      values,
      fieldErrors: {
        ...(name.ok ? {} : { displayName: name.error }),
        ...(minutes.ok ? {} : { dailyMinutes: minutes.error }),
      },
    };
  }

  if (!(await getCurrentUser())) {
    return { ...idleState, status: "error", message: SESSION_EXPIRED, values };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    data: {
      display_name: name.value,
      daily_available_minutes: minutes.value,
    },
  });

  if (error) {
    return {
      ...idleState,
      status: "error",
      message: "Your changes could not be saved. Try again.",
      values,
    };
  }

  // The sidebar shows the name too, so refresh every page.
  revalidatePath("/", "layout");

  return { ...idleState, status: "success", message: "Changes saved.", values };
}

export async function changePassword(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const checked = validateNewPassword(
    formData.get("password"),
    formData.get("confirmation"),
  );

  if (!checked.ok) {
    return {
      ...idleState,
      status: "error",
      fieldErrors: { password: checked.error },
    };
  }

  if (!(await getCurrentUser())) {
    return { ...idleState, status: "error", message: SESSION_EXPIRED };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: checked.value });

  if (error) {
    const rejected = error.status !== undefined && error.status < 500;

    return {
      ...idleState,
      status: "error",
      message: rejected
        ? error.message
        : "Your password could not be changed. Try again.",
    };
  }

  return { ...idleState, status: "success", message: "Password changed." };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/");
}

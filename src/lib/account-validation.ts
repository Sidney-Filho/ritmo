export const MAX_DISPLAY_NAME_LENGTH = 60;
export const MIN_DAILY_MINUTES = 30;
export const MAX_DAILY_MINUTES = 1440;
export const MIN_PASSWORD_LENGTH = 8;

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function validateCredentials(
  email: unknown,
  password: unknown,
): Result<{ email: string; password: string }> {
  if (typeof email !== "string" || typeof password !== "string") {
    return { ok: false, error: "Enter your email and password." };
  }

  const trimmed = email.trim();

  if (!trimmed || !password) {
    return { ok: false, error: "Enter your email and password." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { ok: false, error: "Enter a valid email address." };
  }

  return { ok: true, value: { email: trimmed, password } };
}

export function validateDisplayName(input: unknown): Result<string> {
  if (typeof input !== "string") {
    return { ok: false, error: "Enter a name." };
  }

  const name = input.trim().replace(/\s+/g, " ");

  if (!name) return { ok: false, error: "Enter a name." };

  if (name.length > MAX_DISPLAY_NAME_LENGTH) {
    return {
      ok: false,
      error: `Use ${MAX_DISPLAY_NAME_LENGTH} characters or fewer.`,
    };
  }

  return { ok: true, value: name };
}

export function validateDailyMinutes(input: unknown): Result<number> {
  const text = typeof input === "string" ? input.trim() : "";
  const minutes = /^\d+$/.test(text) ? Number(text) : NaN;

  if (
    !Number.isInteger(minutes) ||
    minutes < MIN_DAILY_MINUTES ||
    minutes > MAX_DAILY_MINUTES
  ) {
    return {
      ok: false,
      error: `Enter a whole number of minutes from ${MIN_DAILY_MINUTES} to ${MAX_DAILY_MINUTES}.`,
    };
  }

  return { ok: true, value: minutes };
}

export function validateNewPassword(
  password: unknown,
  confirmation: unknown,
): Result<string> {
  if (typeof password !== "string" || typeof confirmation !== "string") {
    return { ok: false, error: "Enter the new password twice." };
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      error: `Use at least ${MIN_PASSWORD_LENGTH} characters.`,
    };
  }

  if (password !== confirmation) {
    return { ok: false, error: "The two passwords do not match." };
  }

  return { ok: true, value: password };
}

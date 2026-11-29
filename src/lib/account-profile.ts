import { MAX_DAILY_MINUTES, MIN_DAILY_MINUTES } from "@/lib/account-validation";

export type Profile = {
  displayName: string;
  dailyAvailableMinutes: number;
};

export const DEFAULT_DAILY_MINUTES = 480;

/**
 * Reads the preferences stored in the user's Supabase metadata. The metadata
 * is untyped JSON, so every field is checked and falls back to a default.
 */
export function parseProfile(metadata: unknown, email: string): Profile {
  const data =
    typeof metadata === "object" && metadata !== null
      ? (metadata as Record<string, unknown>)
      : {};

  const name =
    typeof data.display_name === "string" ? data.display_name.trim() : "";
  const minutes = data.daily_available_minutes;

  return {
    displayName: name || email.split("@")[0] || email,
    dailyAvailableMinutes:
      typeof minutes === "number" &&
      Number.isInteger(minutes) &&
      minutes >= MIN_DAILY_MINUTES &&
      minutes <= MAX_DAILY_MINUTES
        ? minutes
        : DEFAULT_DAILY_MINUTES,
  };
}

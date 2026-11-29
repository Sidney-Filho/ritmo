import { describe, expect, it } from "vitest";
import { DEFAULT_DAILY_MINUTES, parseProfile } from "@/lib/account-profile";

describe("parseProfile", () => {
  it("reads saved preferences", () => {
    expect(
      parseProfile(
        { display_name: " Ana ", daily_available_minutes: 360 },
        "ana@example.com",
      ),
    ).toEqual({ displayName: "Ana", dailyAvailableMinutes: 360 });
  });

  it("falls back to the email name and the default time", () => {
    expect(parseProfile({}, "ana@example.com")).toEqual({
      displayName: "ana",
      dailyAvailableMinutes: DEFAULT_DAILY_MINUTES,
    });
  });

  it("ignores malformed metadata", () => {
    for (const metadata of [null, "text", 5, [], { daily_available_minutes: "480" }, { daily_available_minutes: 5 }]) {
      expect(parseProfile(metadata, "a@b.co").dailyAvailableMinutes).toBe(
        DEFAULT_DAILY_MINUTES,
      );
    }
  });
});

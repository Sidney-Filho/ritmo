import { describe, expect, it } from "vitest";
import {
  validateCredentials,
  validateDailyMinutes,
  validateDisplayName,
  validateNewPassword,
} from "@/lib/account-validation";

describe("validateCredentials", () => {
  it("trims the email and keeps the password untouched", () => {
    expect(validateCredentials("  a@b.co ", " pw ")).toEqual({
      ok: true,
      value: { email: "a@b.co", password: " pw " },
    });
  });

  it.each([
    [null, "x"],
    ["a@b.co", undefined],
    ["", "x"],
    ["a@b.co", ""],
  ])("asks for both fields (%s, %s)", (email, password) => {
    expect(validateCredentials(email, password).ok).toBe(false);
  });

  it("rejects an email without a domain", () => {
    expect(validateCredentials("nobody@", "pw")).toEqual({
      ok: false,
      error: "Enter a valid email address.",
    });
  });
});

describe("validateDisplayName", () => {
  it("collapses extra spaces", () => {
    expect(validateDisplayName("  Ana   Silva ")).toEqual({
      ok: true,
      value: "Ana Silva",
    });
  });

  it("rejects empty and too long names", () => {
    expect(validateDisplayName("   ").ok).toBe(false);
    expect(validateDisplayName("x".repeat(61)).ok).toBe(false);
    expect(validateDisplayName(42).ok).toBe(false);
  });
});

describe("validateDailyMinutes", () => {
  it("accepts whole minutes inside the range", () => {
    expect(validateDailyMinutes("480")).toEqual({ ok: true, value: 480 });
    expect(validateDailyMinutes("30").ok).toBe(true);
    expect(validateDailyMinutes("1440").ok).toBe(true);
  });

  it.each(["29", "1441", "1.5", "-60", "abc", "", "1e3"])(
    "rejects %j",
    (value) => {
      expect(validateDailyMinutes(value).ok).toBe(false);
    },
  );
});

describe("validateNewPassword", () => {
  it("requires length and a matching confirmation", () => {
    expect(validateNewPassword("short", "short").ok).toBe(false);
    expect(validateNewPassword("long-enough", "different").ok).toBe(false);
    expect(validateNewPassword("long-enough", "long-enough")).toEqual({
      ok: true,
      value: "long-enough",
    });
  });
});

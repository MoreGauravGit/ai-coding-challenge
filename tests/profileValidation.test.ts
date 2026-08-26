import { describe, expect, it } from "vitest";
import {
  BIO_MAX_LENGTH,
  isProfileValid,
  validateBio,
  validateDisplayName,
  validatePhone,
  validateWebsite,
} from "../src/profile/profileValidation";

describe("validateDisplayName", () => {
  it("accepts a valid display name", () => {
    expect(validateDisplayName("Ada Lovelace")).toBeUndefined();
  });

  it("rejects an empty display name", () => {
    expect(validateDisplayName("")).toBe("Enter a display name.");
  });

  it("rejects a whitespace-only display name", () => {
    expect(validateDisplayName("   ")).toBe("Enter a display name.");
  });
});

describe("validatePhone", () => {
  it("treats an empty phone as valid", () => {
    expect(validatePhone("")).toBeUndefined();
    expect(validatePhone("  ")).toBeUndefined();
  });

  it("accepts a valid E.164-style phone", () => {
    expect(validatePhone("+14155552671")).toBeUndefined();
  });

  it("rejects a phone without a country code", () => {
    expect(validatePhone("4155552671")).toMatch(/country code/);
  });

  it("rejects a phone that is too short", () => {
    expect(validatePhone("+12")).toMatch(/country code/);
  });
});

describe("validateWebsite", () => {
  it("treats an empty website as valid", () => {
    expect(validateWebsite("")).toBeUndefined();
    expect(validateWebsite("  ")).toBeUndefined();
  });

  it("accepts an http URL", () => {
    expect(validateWebsite("http://example.com")).toBeUndefined();
  });

  it("accepts an https URL", () => {
    expect(validateWebsite("https://example.com/path")).toBeUndefined();
  });

  it("rejects example.com without a scheme", () => {
    expect(validateWebsite("example.com")).toBe(
      "Enter a valid URL including http/https",
    );
  });

  it("rejects a non-http(s) URL", () => {
    expect(validateWebsite("ftp://example.com")).toBe(
      "Enter a valid URL including http/https",
    );
  });
});

describe("validateBio", () => {
  it("accepts a bio within the length limit", () => {
    expect(validateBio("Short bio")).toBeUndefined();
    expect(validateBio("a".repeat(BIO_MAX_LENGTH))).toBeUndefined();
  });

  it("rejects a bio over the length limit", () => {
    expect(validateBio("a".repeat(BIO_MAX_LENGTH + 1))).toMatch(
      String(BIO_MAX_LENGTH),
    );
  });
});

describe("isProfileValid", () => {
  it("is valid with only a display name", () => {
    expect(
      isProfileValid({
        displayName: "Ada",
        phone: "",
        website: "",
        bio: "",
      }),
    ).toBe(true);
  });

  it("is invalid without a display name", () => {
    expect(
      isProfileValid({
        displayName: "",
        phone: "",
        website: "",
        bio: "",
      }),
    ).toBe(false);
  });
});

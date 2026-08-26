import type { ProfileFieldErrors, ProfileFormValues } from "./types";

/** Maximum bio length. Chosen as a typical profile bio cap; the spec requires a limit, not a specific number. */
export const BIO_MAX_LENGTH = 160;

/**
 * E.164-style: + then country code (first digit 1–9) and subscriber number.
 * Total 8–15 digits after +. Empty is handled by the caller (phone is optional).
 *//**
 * E.164-style: + followed by 7–15 digits.
 * The first digit must be 1–9.
 */
export const PHONE_PATTERN = /^\+[1-9]\d{6,14}$/;

export function validateDisplayName(value: string): string | undefined {
  if (value.trim().length === 0) {
    return "Enter a display name.";
  }
  return undefined;
}

export function validatePhone(value: string): string | undefined {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return undefined;
  }
  if (!PHONE_PATTERN.test(trimmed)) {
    return "Enter a phone number with a country code, like +14155552671.";
  }
  return undefined;
}

export function validateWebsite(value: string): string | undefined {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return undefined;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return "Enter a valid URL including http/https";
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return "Enter a valid URL including http/https";
  }

  return undefined;
}

export function validateBio(value: string): string | undefined {
  if (value.length > BIO_MAX_LENGTH) {
    return `Bio must be ${BIO_MAX_LENGTH} characters or fewer.`;
  }
  return undefined;
}

export function validateProfile(values: ProfileFormValues): ProfileFieldErrors {
  const errors: ProfileFieldErrors = {};
  const displayName = validateDisplayName(values.displayName);
  const phone = validatePhone(values.phone);
  const website = validateWebsite(values.website);
  const bio = validateBio(values.bio);

  if (displayName) errors.displayName = displayName;
  if (phone) errors.phone = phone;
  if (website) errors.website = website;
  if (bio) errors.bio = bio;

  return errors;
}

export function isProfileValid(values: ProfileFormValues): boolean {
  return Object.keys(validateProfile(values)).length === 0;
}

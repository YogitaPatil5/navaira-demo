/**
 * Shared validation helpers for every form on the site (Contact, Enroll,
 * course Enquiry, newsletter). Keeping these in one place means the rules
 * stay consistent and a fix applies everywhere at once.
 *
 * Each validator returns an error string, or null when the value is valid.
 */

// Deliberately permissive but catches the real mistakes: missing @, missing
// domain, missing TLD, stray spaces. Overly strict email regexes reject
// valid addresses, so this errs toward accepting.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export function validateRequired(value: string, label: string): string | null {
  if (!value || !value.trim()) return `${label} is required.`;
  return null;
}

export function validateName(value: string): string | null {
  const v = value.trim();
  if (!v) return "Full name is required.";
  if (v.length < 2) return "Please enter your full name.";
  if (v.length > 100) return "Name is too long.";
  // Must contain at least one letter — blocks "123" or "..." as a name.
  if (!/[a-zA-Z\u00C0-\u024F]/.test(v)) return "Please enter a valid name.";
  return null;
}

export function validateEmail(value: string): string | null {
  const v = value.trim();
  if (!v) return "Email is required.";
  if (v.length > 254) return "Email is too long.";
  if (!EMAIL_RE.test(v)) return "Please enter a valid email address.";
  return null;
}

/**
 * Phone validation kept intentionally lenient for international numbers:
 * strips spaces, dashes, brackets and a leading +, then requires 7-15 digits
 * (the ITU E.164 range).
 */
export function validatePhone(value: string, required = true): string | null {
  const v = value.trim();
  if (!v) return required ? "Phone number is required." : null;
  const digits = v.replace(/[\s\-()+.]/g, "");
  if (!/^\d+$/.test(digits)) return "Phone number can only contain digits.";
  if (digits.length < 7) return "Phone number is too short.";
  if (digits.length > 15) return "Phone number is too long.";
  return null;
}

export function validateMessage(
  value: string,
  { required = false, min = 0, max = 2000 } = {}
): string | null {
  const v = value.trim();
  if (!v) return required ? "Message is required." : null;
  if (min && v.length < min) return `Please write at least ${min} characters.`;
  if (v.length > max) return `Message is too long (max ${max} characters).`;
  return null;
}

export function validateSubject(value: string): string | null {
  const v = value.trim();
  if (!v) return "Subject is required.";
  if (v.length < 3) return "Please enter a longer subject.";
  if (v.length > 150) return "Subject is too long.";
  return null;
}

/** True when every value in the errors object is null/undefined. */
export function isClean(errors: Record<string, string | null>): boolean {
  return Object.values(errors).every((e) => !e);
}

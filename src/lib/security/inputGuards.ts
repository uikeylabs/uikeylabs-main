/**
 * Shared client/server validation guards against dummy names, fake phones, and fake UTRs.
 */

const BLOCKED_NAME_TOKENS = new Set([
  "test",
  "testing",
  "asdf",
  "asdfgh",
  "qwerty",
  "abcd",
  "abcde",
  "1234",
  "12345",
  "dummy",
  "admin",
  "administrator",
  "null",
  "undefined",
  "none",
  "fake",
  "demo",
  "xyz",
  "aaa",
  "aaaa",
]);

export function isValidRealName(raw: string): boolean {
  const cleaned = raw.trim().replace(/\s+/g, " ");
  const alphaCount = (cleaned.match(/[a-zA-Z]/g) || []).length;
  if (alphaCount < 3) return false;

  const lower = cleaned.toLowerCase();
  if (BLOCKED_NAME_TOKENS.has(lower)) return false;

  const firstWord = lower.split(" ")[0] || "";
  if (BLOCKED_NAME_TOKENS.has(firstWord) && cleaned.split(" ").length === 1) {
    return false;
  }

  // Reject single repeated character like "aaaaaa"
  if (/^(.)\1+$/i.test(lower.replace(/\s+/g, ""))) return false;
  return true;
}

const BLOCKED_PHONES = new Set([
  "0000000000",
  "1111111111",
  "2222222222",
  "3333333333",
  "4444444444",
  "5555555555",
  "6666666666",
  "7777777777",
  "8888888888",
  "9999999999",
  "1234567890",
  "0123456789",
  "9876543210",
  "9999988888",
]);

export function normalizePhone(raw: string): string {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");
  return hasPlus ? `+${digits}` : digits;
}

export function isValidRealPhone(raw: string): boolean {
  const normalized = normalizePhone(raw);
  const digits = normalized.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return false;

  const last10 = digits.slice(-10);
  if (BLOCKED_PHONES.has(last10)) return false;
  if (/^(\d)\1{9}$/.test(last10)) return false;

  // 10-digit Indian mobile starting with 6-9, or +91 followed by 6-9xxxxxxxxx
  if (digits.length === 10 || (digits.length === 12 && digits.startsWith("91"))) {
    return /^[6-9]\d{9}$/.test(last10);
  }

  // Valid E.164 international format
  return /^\+[1-9]\d{7,14}$/.test(normalized);
}

const BLOCKED_UTRS = new Set([
  "123456789012",
  "012345678901",
  "987654321098",
  "000000000000",
  "111111111111",
  "999999999999",
]);

export function isValidUtr(raw: string): boolean {
  const clean = raw.trim().replace(/\s+/g, "").toUpperCase();
  if (!/^[A-Z0-9]{12}$/.test(clean)) return false;
  if (BLOCKED_UTRS.has(clean)) return false;
  // Reject all identical characters (e.g. AAAAAAAAAAAA, 222222222222)
  if (/^(.)\1{11}$/.test(clean)) return false;
  return true;
}

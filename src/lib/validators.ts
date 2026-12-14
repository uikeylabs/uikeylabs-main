import { z } from "zod";
import { sanitizeString } from "./security";
import {
  DISPOSABLE_EMAIL_ERROR,
  isDisposableEmail,
  normalizeEmail,
} from "./security/emailValidator";
import {
  isValidRealName,
  isValidRealPhone,
  isValidUtr,
  normalizePhone,
} from "./security/inputGuards";

const sanitizedText = (min: number, max: number) =>
  z
    .string()
    .transform((v) => sanitizeString(v, max))
    .refine((v) => v.length >= min, {
      message: `Must be at least ${min} characters`,
    });

export const inquirySchema = z.object({
  fullName: sanitizedText(3, 100).refine(isValidRealName, {
    message: "Please enter your real full name (at least 3 letters).",
  }),
  email: z
    .string()
    .transform(normalizeEmail)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), {
      message: "Valid email is required",
    })
    .refine((v) => v === "" || !isDisposableEmail(v), {
      message: DISPOSABLE_EMAIL_ERROR,
    })
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .transform((v) => normalizePhone(sanitizeString(v, 25)))
    .refine(isValidRealPhone, {
      message: "Enter a valid 10-digit Indian mobile (starting 6–9) or E.164 international number.",
    }),
  businessName: z
    .string()
    .transform((v) => sanitizeString(v, 120))
    .optional(),
  city: z
    .string()
    .transform((v) => sanitizeString(v, 80))
    .optional(),
  industry: z
    .string()
    .transform((v) => sanitizeString(v, 80))
    .optional(),
  packageInterest: z
    .enum(["starter", "growth", "pro", "kit", "custom"])
    .optional()
    .default("growth"),
  message: z
    .string()
    .transform((v) => sanitizeString(v, 1000))
    .optional(),
  // Hidden honeypot field — must remain empty
  companyWebsite: z.string().max(0, "Spam detected").optional().default(""),
  formStartedAt: z.number().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export const bookingSchema = z.object({
  clientName: sanitizedText(3, 100).refine(isValidRealName, {
    message: "Please enter a valid full name (at least 3 letters).",
  }),
  businessName: sanitizedText(2, 120),
  contactPhone: z
    .string()
    .transform((v) => normalizePhone(sanitizeString(v, 25)))
    .refine(isValidRealPhone, {
      message: "Enter a valid 10-digit Indian mobile (starting 6–9) or E.164 international number.",
    }),
  contactEmail: z
    .string()
    .transform(normalizeEmail)
    .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), {
      message: "Valid email is required",
    })
    .refine((v) => !isDisposableEmail(v), {
      message: DISPOSABLE_EMAIL_ERROR,
    }),
  packageTier: z.enum(["starter", "growth", "pro", "kit", "custom"]),
  milestone: z.enum(["advance_50", "final_50", "full", "kit"]),
  amountInr: z.number().int().min(499).max(500000),
  utrReference: z
    .string()
    .transform((v) => sanitizeString(v, 20).replace(/\s+/g, "").toUpperCase())
    .refine(isValidUtr, {
      message: "Enter a valid 12-character non-repeating UTR / Transaction ID (no spaces).",
    }),
  notes: z
    .string()
    .transform((v) => sanitizeString(v, 500))
    .optional(),
  companyWebsite: z.string().max(0, "Spam detected").optional().default(""),
  formStartedAt: z.number().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export const authSchema = z.object({
  mode: z.enum(["login", "register"]).default("login"),
  email: z
    .string()
    .transform(normalizeEmail)
    .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), {
      message: "Valid email required",
    })
    .refine((v) => !isDisposableEmail(v), {
      message: DISPOSABLE_EMAIL_ERROR,
    }),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
  fullName: z
    .string()
    .transform((v) => sanitizeString(v, 100))
    .optional(),
  businessName: z
    .string()
    .transform((v) => sanitizeString(v, 120))
    .optional(),
  phone: z
    .string()
    .transform((v) => sanitizeString(v, 20))
    .optional(),
  companyWebsite: z.string().max(0, "Spam detected").optional().default(""),
});

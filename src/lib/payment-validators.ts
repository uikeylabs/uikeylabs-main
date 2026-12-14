import { z } from "zod";
import { sanitizeString } from "@/lib/security";
import {
  DISPOSABLE_EMAIL_ERROR,
  isDisposableEmail,
  normalizeEmail,
} from "@/lib/security/emailValidator";
import {
  isValidRealName,
  isValidRealPhone,
  normalizePhone,
} from "@/lib/security/inputGuards";

export const checkoutCustomerSchema = z.object({
  name: z
    .string()
    .transform((v) => sanitizeString(v, 100))
    .refine(isValidRealName, "Please enter your real full name (at least 3 letters)."),
  email: z
    .string()
    .transform(normalizeEmail)
    .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), "Please enter a valid email address.")
    .refine((v) => !isDisposableEmail(v), DISPOSABLE_EMAIL_ERROR),
  phone: z
    .string()
    .transform((v) => normalizePhone(sanitizeString(v, 25)))
    .refine(
      isValidRealPhone,
      "Please enter a valid 10-digit Indian mobile (starting 6–9) or E.164 international number."
    ),
  businessName: z
    .string()
    .transform((v) => sanitizeString(v, 120))
    .refine((v) => v.length >= 2, "Business name is required (min 2 characters)."),
  tier: z.enum(["starter", "growth", "pro", "kit", "sub-starter", "sub-pro", "sub-business"]),
  note: z
    .string()
    .optional()
    .default("")
    .transform((v) => sanitizeString(v, 500)),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the Terms, Privacy Policy, and Refund Policy to continue.",
    }),
  }),
  companyWebsite: z.string().max(0, "Spam detected").optional().default(""),
  formStartedAt: z.number().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export const razorpayVerifySchema = z.object({
  razorpay_order_id: z.string().trim().min(6).max(80),
  razorpay_payment_id: z.string().trim().min(6).max(80),
  razorpay_signature: z.string().trim().min(16).max(200),
});

export const paypalCaptureSchema = z.object({
  paypalOrderId: z.string().trim().min(6).max(80),
});

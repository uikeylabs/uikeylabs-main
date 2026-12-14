import { z } from "zod";
import { sanitizeString } from "./security";

const sanitizedText = (min: number, max: number) =>
  z
    .string()
    .transform((v) => sanitizeString(v, max))
    .refine((v) => v.length >= min, {
      message: `Must be at least ${min} characters`,
    });

export const inquirySchema = z.object({
  fullName: sanitizedText(2, 100),
  email: z
    .string()
    .trim()
    .email("Valid email is required")
    .max(120)
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .transform((v) => sanitizeString(v, 20).replace(/\s+/g, ""))
    .refine((v) => /^[+]?[0-9]{10,15}$/.test(v), {
      message: "Enter a valid 10-digit mobile number",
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
});

export const bookingSchema = z.object({
  clientName: sanitizedText(2, 100),
  businessName: sanitizedText(2, 120),
  contactPhone: z
    .string()
    .transform((v) => sanitizeString(v, 20).replace(/\s+/g, ""))
    .refine((v) => /^[+]?[0-9]{10,15}$/.test(v), {
      message: "Enter a valid 10-digit mobile number",
    }),
  contactEmail: z.string().trim().email("Valid email is required").max(120),
  packageTier: z.enum(["starter", "growth", "pro", "kit", "custom"]),
  milestone: z.enum(["advance_50", "final_50", "full", "kit"]),
  amountInr: z.number().int().min(499).max(500000),
  utrReference: z
    .string()
    .transform((v) => sanitizeString(v, 20).replace(/\s+/g, "").toUpperCase())
    .refine((v) => /^[A-Z0-9]{12}$/.test(v), {
      message: "Enter a valid 12-character UTR / Transaction ID (no spaces).",
    }),
  notes: z
    .string()
    .transform((v) => sanitizeString(v, 500))
    .optional(),
  companyWebsite: z.string().max(0, "Spam detected").optional().default(""),
});

export const authSchema = z.object({
  mode: z.enum(["login", "register"]).default("login"),
  email: z.string().trim().email("Valid email required").max(120),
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

import { z } from "zod";
import { sanitizeString } from "@/lib/security";

export const checkoutCustomerSchema = z.object({
  name: z
    .string()
    .transform((v) => sanitizeString(v, 100))
    .refine((v) => v.length >= 2, "Full name is required (min 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  phone: z
    .string()
    .transform((v) => sanitizeString(v, 25))
    .refine((v) => /^[+\d\s()-]{8,20}$/.test(v), "Please enter a valid phone / WhatsApp number."),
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
});

export const razorpayVerifySchema = z.object({
  razorpay_order_id: z.string().trim().min(6).max(80),
  razorpay_payment_id: z.string().trim().min(6).max(80),
  razorpay_signature: z.string().trim().min(16).max(200),
});

export const paypalCaptureSchema = z.object({
  paypalOrderId: z.string().trim().min(6).max(80),
});

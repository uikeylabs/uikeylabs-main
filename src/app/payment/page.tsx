"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { useApp } from "@/context/AppContext";
import { SHOW_STARTER_KIT } from "@/config/plans";
import { BUSINESS_INFO } from "@/lib/business-info";
import { validateBusinessOrPersonalEmail } from "@/lib/security/emailValidator";
import { isValidRealName, isValidRealPhone, isValidUtr } from "@/lib/security/inputGuards";
import { startGoogleOAuth } from "@/lib/supabase-browser";
import {
  getPayableAmount,
  PaymentCurrency,
  PaymentTierId,
  PRICING_CONFIG,
  resolveCurrency,
  resolveTier,
} from "@/lib/pricing-config";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
    };
    paypal?: {
      Buttons: (options: Record<string, unknown>) => {
        render: (container: HTMLElement) => Promise<void>;
      };
    };
  }
}

function loadScript(src: string, id: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById(id)) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function PaymentCheckoutInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, setUser, currency: appCurrency, setCurrency: setAppCurrency } = useApp();

  const [tier, setTier] = useState<PaymentTierId>("growth");
  const [currency, setCurrency] = useState<PaymentCurrency>(appCurrency === "usd" ? "USD" : "INR");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [formStartedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [gatewayConfig, setGatewayConfig] = useState<{
    razorpayConfigured: boolean;
    paypalConfigured: boolean;
    paypalClientId: string | null;
    paypalEnv: string;
  } | null>(null);

  // Optional Direct UPI fallback state
  const [showUpiFallback, setShowUpiFallback] = useState(false);
  const [utrReference, setUtrReference] = useState("");
  const [upiStatus, setUpiStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const paypalContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const rawTier = searchParams.get("tier") || searchParams.get("plan");
    const rawCurrency = searchParams.get("currency");
    const authErr = searchParams.get("auth_error");
    if (rawTier) setTier(resolveTier(rawTier));
    if (rawCurrency) {
      const resolved = resolveCurrency(rawCurrency);
      setCurrency(resolved);
      setAppCurrency(resolved === "USD" ? "usd" : "inr");
    } else {
      setCurrency(appCurrency === "usd" ? "USD" : "INR");
    }
    if (authErr) setErrorMsg(authErr);
  }, [searchParams, appCurrency, setAppCurrency]);

  // Autofill name and email when signed in (guest checkout remains available)
  useEffect(() => {
    if (user) {
      setName((prev) => prev || user.name || "");
      setEmail((prev) => prev || user.email || "");
    }
  }, [user]);

  useEffect(() => {
    fetch("/api/payments/paypal/config")
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok) {
          setGatewayConfig({
            razorpayConfigured: Boolean(data.razorpay?.configured),
            paypalConfigured: Boolean(data.paypal?.configured),
            paypalClientId: data.paypal?.clientId || null,
            paypalEnv: data.paypal?.env || "sandbox",
          });
        }
      })
      .catch(() => {});
  }, []);

  const tierInfo = PRICING_CONFIG[tier];
  const payable = useMemo(() => getPayableAmount(tier, currency), [tier, currency]);

  const isFormValid = useMemo(() => {
    const emailCheck = validateBusinessOrPersonalEmail(email);
    return (
      isValidRealName(name) &&
      emailCheck.valid &&
      isValidRealPhone(phone) &&
      businessName.trim().length >= 2 &&
      consent
    );
  }, [name, email, phone, businessName, consent]);

  // Render PayPal JS SDK Buttons when USD is selected & clientId is available
  useEffect(() => {
    if (currency !== "USD" || !gatewayConfig?.paypalConfigured || !gatewayConfig.paypalClientId) {
      return;
    }
    if (!isFormValid || !paypalContainerRef.current) {
      if (paypalContainerRef.current) paypalContainerRef.current.innerHTML = "";
      return;
    }

    let cancelled = false;
    const container = paypalContainerRef.current;
    container.innerHTML = "";

    loadScript(
      `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
        gatewayConfig.paypalClientId
      )}&currency=USD&intent=capture`,
      "paypal-js-sdk"
    ).then((loaded) => {
      if (cancelled || !loaded || !window.paypal || !container) return;
      window.paypal
        .Buttons({
          style: { layout: "vertical", color: "blue", shape: "rect", label: "paypal" },
          createOrder: async () => {
            setErrorMsg(null);
            const res = await fetch("/api/payments/paypal/create-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                name,
                email,
                phone,
                businessName,
                tier,
                note,
                consent,
                companyWebsite: honeypot,
              }),
            });
            const data = await res.json();
            if (!res.ok || !data.paypalOrderId) {
              throw new Error(data.error || "Unable to create PayPal order.");
            }
            return data.paypalOrderId;
          },
          onApprove: async (data: { orderID: string }) => {
            setLoading(true);
            try {
              const res = await fetch("/api/payments/paypal/capture", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ paypalOrderId: data.orderID }),
              });
              const result = await res.json();
              if (res.ok && result.redirectUrl) {
                router.push(result.redirectUrl);
              } else {
                router.push(
                  `/payment/failed?tier=${tier}&currency=usd&reason=${encodeURIComponent(
                    result.error || "PayPal capture failed"
                  )}`
                );
              }
            } catch {
              router.push(`/payment/failed?tier=${tier}&currency=usd&reason=Network+error`);
            } finally {
              setLoading(false);
            }
          },
          onError: () => {
            router.push(
              `/payment/failed?tier=${tier}&currency=usd&reason=${encodeURIComponent(
                "PayPal checkout encountered an error."
              )}`
            );
          },
          onCancel: () => {
            setErrorMsg("PayPal payment was cancelled. You can retry anytime.");
          },
        })
        .render(container)
        .catch(() => {});
    });

    return () => {
      cancelled = true;
    };
  }, [
    currency,
    gatewayConfig,
    isFormValid,
    name,
    email,
    phone,
    businessName,
    tier,
    note,
    consent,
    honeypot,
    router,
  ]);

  async function handleRazorpayPay() {
    if (!isFormValid) {
      setErrorMsg("Please complete all required fields and accept the policies.");
      return;
    }
    setLoading(true);
    setErrorMsg(null);

    try {
      const createRes = await fetch("/api/payments/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          businessName,
          tier,
          note,
          consent,
          companyWebsite: honeypot,
        }),
      });
      const createData = await createRes.json();

      if (!createRes.ok) {
        if (createData.code === "GATEWAY_NOT_CONFIGURED") {
          setShowUpiFallback(true);
          setErrorMsg(
            "Online card/UPI gateway checkout is currently undergoing final activation. Please use the Direct UPI QR option below or email support@uikeylabs.com for an instant payment link."
          );
        } else {
          setErrorMsg(createData.error || "Unable to start Razorpay checkout.");
        }
        setLoading(false);
        return;
      }

      const sdkLoaded = await loadScript(
        "https://checkout.razorpay.com/v1/checkout.js",
        "razorpay-checkout-js"
      );
      if (!sdkLoaded || !window.Razorpay) {
        setErrorMsg("Unable to load Razorpay Checkout. Please check your connection and retry.");
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: createData.keyId,
        amount: createData.amountPaise,
        currency: "INR",
        name: BUSINESS_INFO.legalName,
        description: createData.description,
        order_id: createData.orderId,
        prefill: {
          name: name.trim(),
          email: email.trim(),
          contact: phone.trim(),
        },
        notes: {
          order_code: createData.orderCode,
          business_name: businessName.trim(),
        },
        theme: { color: "#2563EB" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          setLoading(true);
          try {
            const verifyRes = await fetch("/api/payments/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.redirectUrl) {
              router.push(verifyData.redirectUrl);
            } else {
              router.push(
                `/payment/failed?tier=${tier}&currency=inr&reason=${encodeURIComponent(
                  verifyData.error || "Signature verification failed"
                )}`
              );
            }
          } catch {
            router.push(`/payment/failed?tier=${tier}&currency=inr&reason=Verification+network+error`);
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setErrorMsg("Razorpay checkout was closed before completion. You can retry anytime.");
          },
        },
      });

      rzp.on("payment.failed", (resp) => {
        setLoading(false);
        const reason = resp?.error?.description || "Payment failed at gateway";
        router.push(
          `/payment/failed?tier=${tier}&currency=inr&reason=${encodeURIComponent(reason)}`
        );
      });

      rzp.open();
    } catch {
      setErrorMsg("Network error starting Razorpay payment. Please try again.");
      setLoading(false);
    }
  }

  async function handlePayPalFallbackPay() {
    if (!isFormValid) {
      setErrorMsg("Please complete all required fields and accept the policies.");
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/payments/paypal/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          businessName,
          tier,
          note,
          consent,
          companyWebsite: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to initiate PayPal checkout.");
      }
    } catch {
      setErrorMsg("Network error starting PayPal payment. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpiFallbackSubmit(e: React.FormEvent) {
    e.preventDefault();
    const resolvedName =
      name.trim() || user?.name?.trim() || (email.trim() ? email.trim().split("@")[0] : "");
    if (!isValidRealName(resolvedName)) {
      setUpiStatus({ ok: false, text: "Please enter your real Full Name (at least 3 letters) above before submitting UTR." });
      return;
    }
    const emailCheck = validateBusinessOrPersonalEmail(email);
    if (!emailCheck.valid) {
      setUpiStatus({ ok: false, text: emailCheck.error || "Please enter a valid Email Address above before submitting UTR." });
      return;
    }
    if (!isValidRealPhone(phone)) {
      setUpiStatus({ ok: false, text: "Please enter a valid 10-digit Indian mobile (starting 6–9) or international number above." });
      return;
    }
    if (businessName.trim().length < 2) {
      setUpiStatus({ ok: false, text: "Please enter your Business Name above before submitting UTR." });
      return;
    }
    const cleanUtr = utrReference.trim().toUpperCase();
    if (!isValidUtr(cleanUtr)) {
      setUpiStatus({
        ok: false,
        text: "Please enter a valid 12-character non-repeating UTR / Transaction ID (no spaces).",
      });
      return;
    }

    setLoading(true);
    setUpiStatus(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: resolvedName,
          clientName: resolvedName,
          email: email.trim(),
          contactEmail: email.trim(),
          phone: phone.trim(),
          contactPhone: phone.trim(),
          businessName: businessName.trim() || "Individual",
          projectNote: note.trim(),
          notes: note.trim(),
          packageName: PRICING_CONFIG[tier].name,
          tier,
          currency: "INR",
          amount: PRICING_CONFIG[tier].advanceInr,
          packageTier: tier.startsWith("sub-") ? "custom" : tier,
          milestone: tier.startsWith("sub-") ? "full" : tier === "kit" ? "kit" : "advance_50",
          amountInr: PRICING_CONFIG[tier].advanceInr,
          utr: utrReference,
          utrReference,
          companyWebsite: honeypot,
          formStartedAt,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setUpiStatus({ ok: false, text: data.error || "Unable to submit UTR." });
      } else {
        setUpiStatus({
          ok: true,
          text: `${data.message} Order Code: ${data.orderCode}`,
        });
        setUtrReference("");
      }
    } catch {
      setUpiStatus({ ok: false, text: "Network error. Please retry." });
    } finally {
      setLoading(false);
    }
  }

  const upiUri = `upi://pay?pa=${encodeURIComponent(BUSINESS_INFO.upiId)}&pn=${encodeURIComponent(
    BUSINESS_INFO.legalName
  )}&am=${PRICING_CONFIG[tier].advanceInr.toFixed(2)}&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
    upiUri
  )}`;

  return (
    <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
            <Lock className="h-3.5 w-3.5 text-emerald-500" />
            {BUSINESS_INFO.legalName} • {BUSINESS_INFO.udyamNumber}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Secure Checkout
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {currency === "INR"
              ? "Pay securely in INR (₹) via Razorpay or UPI. Amounts are verified server-side."
              : "Pay securely in USD ($) via PayPal. Amounts are verified server-side."}
          </p>
        </div>

        {/* Currency Toggle */}
        <div
          className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          role="group"
          aria-label="Select Checkout Currency"
        >
          <button
            type="button"
            onClick={() => {
              setCurrency("INR");
              setAppCurrency("inr");
              setErrorMsg(null);
              router.replace(`/payment?tier=${tier}&currency=inr`, { scroll: false });
            }}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              currency === "INR"
                ? "bg-[var(--accent-primary)] text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            India (INR ₹) • Razorpay
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrency("USD");
              setAppCurrency("usd");
              setErrorMsg(null);
              router.replace(`/payment?tier=${tier}&currency=usd`, { scroll: false });
            }}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              currency === "USD"
                ? "bg-[var(--accent-primary)] text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            International (USD $) • PayPal
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Left: Customer & Package Form */}
        <section className="corporate-card rounded-2xl p-6 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              1. Billing &amp; Project Details
            </h2>
            {user ? (
              <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                <span className="font-medium">Signed in: {user.email}</span>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch("/api/auth/logout", { method: "POST" });
                    setUser(null);
                  }}
                  className="rounded border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={async () => {
                  const err = await startGoogleOAuth(
                    `/payment?tier=${tier}&currency=${currency.toLowerCase()}`
                  );
                  if (err) setErrorMsg(err);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
                </svg>
                Continue with Google
              </button>
            )}
          </div>
          {!user && (
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              Optional: Sign in with Google to auto-fill details &amp; track orders in Portal, or continue as guest below.
            </p>
          )}

          <div className="mt-4 space-y-4">
            <input
              type="text"
              name="companyWebsite"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
              aria-hidden="true"
              tabIndex={-1}
              autoComplete="off"
            />
            <TurnstileWidget onToken={setTurnstileToken} />

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Select Package / Plan *
              </label>
              <select
                value={tier}
                onChange={(e) => {
                  const nextTier = resolveTier(e.target.value);
                  setTier(nextTier);
                  router.replace(`/payment?tier=${nextTier}&currency=${currency.toLowerCase()}`, {
                    scroll: false,
                  });
                }}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
              >
                {Object.values(PRICING_CONFIG)
                  .filter((item) => item.category === "website" || (item.id === "kit" && SHOW_STARTER_KIT))
                  .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} —{" "}
                    {currency === "USD"
                      ? `$${item.advanceUsd} USD`
                      : `₹${item.advanceInr.toLocaleString("en-IN")} INR`}
                    {item.billingType === "advance_50" ? " (50% Advance)" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rahul Sharma"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., Apex Dental Clinic"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Email Address (for Invoice &amp; Portal) *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Optional Project Note
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any specific requirements, domain name, or preferred launch date..."
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            {/* Mandatory Legal Consent Checkbox */}
            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-xs text-[var(--text-muted)]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[var(--border-subtle)] accent-[var(--accent-primary)]"
              />
              <span>
                I agree to the{" "}
                <Link href="/terms" className="font-semibold text-[var(--accent-primary)] hover:underline">
                  Terms &amp; Conditions
                </Link>
                ,{" "}
                <Link href="/privacy" className="font-semibold text-[var(--accent-primary)] hover:underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/refund-policy"
                  className="font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Refund &amp; Cancellation Policy
                </Link>
                .
              </span>
            </label>

            {errorMsg && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs text-red-500">
                {errorMsg}
              </div>
            )}
          </div>
        </section>

        {/* Right: Order Summary & Gateway Buttons */}
        <section className="corporate-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-2">
          <div>
            <h2 className="text-base font-bold text-[var(--text-primary)]">2. Order Summary</h2>

            <div className="mt-4 space-y-2.5 border-b border-[var(--border-subtle)] pb-4 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">Package</span>
                <span className="text-right font-semibold text-[var(--text-primary)]">
                  {tierInfo.name}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">Full Price</span>
                <span className="font-medium text-[var(--text-primary)]">
                  {currency === "USD"
                    ? `$${payable.totalAmount} USD`
                    : `₹${payable.totalAmount.toLocaleString("en-IN")} INR`}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">Advance Due Now</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {currency === "USD"
                    ? `$${payable.amount} USD`
                    : `₹${payable.amount.toLocaleString("en-IN")} INR`}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">Remaining Before Handover</span>
                <span className="font-medium text-[var(--text-primary)]">
                  {currency === "USD"
                    ? `$${Math.max(0, payable.totalAmount - payable.amount)} USD`
                    : `₹${Math.max(0, payable.totalAmount - payable.amount).toLocaleString("en-IN")} INR`}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">Delivery Timeline</span>
                <span className="font-medium text-[var(--text-primary)]">
                  {tierInfo.deliveryTimeline}
                </span>
              </div>
            </div>

            <div className="mt-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                What is Included
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-muted)]">
                {tierInfo.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-sm font-bold text-[var(--text-primary)]">Payable Now</span>
              <span className="text-2xl font-extrabold text-[var(--accent-primary)]">
                {currency === "USD"
                  ? `$${payable.amount} USD`
                  : `₹${payable.amount.toLocaleString("en-IN")}`}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              Service: {payable.description}
            </p>

            {/* Primary Gateway Action */}
            <div className="mt-6 space-y-3">
              {currency === "INR" ? (
                <button
                  type="button"
                  disabled={!isFormValid || loading}
                  onClick={handleRazorpayPay}
                  className="w-full rounded-xl bg-[var(--accent-primary)] px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {loading
                    ? "Opening Razorpay..."
                    : `Pay ₹${payable.amount.toLocaleString("en-IN")} via Razorpay`}
                </button>
              ) : (
                <div className="space-y-3">
                  {gatewayConfig?.paypalConfigured ? (
                    <>
                      {!isFormValid && (
                        <div className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-center text-xs text-[var(--text-muted)]">
                          Fill in your billing details and tick the consent checkbox to unlock PayPal buttons.
                        </div>
                      )}
                      <div ref={paypalContainerRef} className={isFormValid ? "min-h-[48px]" : "hidden"} />
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={!isFormValid || loading}
                      onClick={handlePayPalFallbackPay}
                      className="w-full rounded-xl bg-[#0070BA] px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {loading ? "Connecting PayPal..." : `Pay $${payable.amount} USD via PayPal`}
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {currency === "INR" ? (
                  <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[11px] font-bold text-[#072654] dark:text-sky-400">
                    Razorpay / UPI (INR ₹)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[11px] font-bold text-[#003087] dark:text-blue-400">
                    PayPal (USD $)
                  </span>
                )}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[var(--text-muted)]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span>
                  {currency === "INR"
                    ? "Payments are processed securely by Razorpay. We never store your card details."
                    : "Payments are processed securely by PayPal. We never store your card details."}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Optional Direct UPI QR Fallback */}
      {currency === "INR" && (
        <section className="corporate-card mt-8 rounded-2xl p-6">
          <button
            type="button"
            onClick={() => setShowUpiFallback(!showUpiFallback)}
            className="flex w-full items-center justify-between text-left text-sm font-bold text-[var(--text-primary)]"
          >
            <span>Alternative: Direct UPI QR &amp; UTR Verification Desk</span>
            <span className="text-xs font-semibold text-[var(--accent-primary)]">
              {showUpiFallback ? "Hide ▲" : "Show UPI QR ▼"}
            </span>
          </button>

          {showUpiFallback && (
            <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-5 md:grid-cols-2">
              <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrUrl}
                  alt={`UPI QR for ${BUSINESS_INFO.legalName}`}
                  width={180}
                  height={180}
                  className="rounded-lg border border-[var(--border-subtle)] bg-white p-2"
                />
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  UPI ID: <strong className="text-[var(--text-primary)]">{BUSINESS_INFO.upiId}</strong>
                </p>
                <a
                  href={upiUri}
                  className="mt-2 inline-flex items-center rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)]"
                >
                  Open UPI App
                </a>
              </div>

              <form onSubmit={handleUpiFallbackSubmit} className="space-y-3">
                <p className="text-xs text-[var(--text-muted)]">
                  Already paid ₹{PRICING_CONFIG[tier].advanceInr.toLocaleString("en-IN")} via UPI? Submit your 12-digit UTR reference below:
                </p>
                <input
                  type="text"
                  required
                  minLength={12}
                  maxLength={12}
                  value={utrReference}
                  onChange={(e) => setUtrReference(e.target.value.replace(/\s+/g, "").toUpperCase())}
                  placeholder="12-digit UTR / Transaction ID"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 font-mono text-sm text-[var(--text-primary)]"
                />
                <button
                  type="submit"
                  disabled={loading || !businessName || !phone}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Submit UTR for Verification
                </button>
                {upiStatus && (
                  <div
                    className={`rounded-lg p-2.5 text-xs ${
                      upiStatus.ok
                        ? "bg-emerald-500/10 text-emerald-500"
                        : "bg-red-500/10 text-red-500"
                    }`}
                  >
                    {upiStatus.text}
                  </div>
                )}
              </form>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-[var(--text-muted)]">
          Loading secure checkout...
        </div>
      }
    >
      <PaymentCheckoutInner />
    </Suspense>
  );
}

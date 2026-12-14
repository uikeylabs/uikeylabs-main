import crypto from "crypto";
import { BUSINESS_INFO } from "@/lib/business-info";
import { PaymentCurrency, PaymentTierId, PRICING_CONFIG } from "@/lib/pricing-config";
import { encryptMetadata } from "@/lib/security";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { sendTelegramAlert } from "@/lib/telegram";

export type OrderGateway = "razorpay" | "paypal" | "upi";
export type OrderStatus = "created" | "paid" | "failed" | "refunded";

export interface OrderRecord {
  id: string;
  order_code: string;
  user_id?: string | null;
  tier: string;
  currency: PaymentCurrency;
  amount: number;
  gateway: OrderGateway;
  gateway_order_id: string | null;
  gateway_payment_id: string | null;
  status: OrderStatus;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  business_name: string;
  service_description: string;
  note?: string | null;
  created_at: string;
  updated_at: string;
  paid_at: string | null;
}

// Local in-memory fallback when Supabase is not configured in dev/test
const globalForOrders = globalThis as unknown as {
  __uikeyOrders?: Map<string, OrderRecord>;
  __uikeyWebhookEvents?: Set<string>;
};
const localOrders = (globalForOrders.__uikeyOrders ??= new Map<string, OrderRecord>());
const localWebhookEvents = (globalForOrders.__uikeyWebhookEvents ??= new Set<string>());

export function generateOrderCode(): string {
  return `UL-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function createOrderRecord(input: {
  orderCode: string;
  userId?: string | null;
  tier: PaymentTierId;
  currency: PaymentCurrency;
  amount: number;
  gateway: OrderGateway;
  gatewayOrderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  businessName: string;
  serviceDescription: string;
  note?: string;
}): Promise<OrderRecord> {
  const now = new Date().toISOString();
  const encryptedMeta = encryptMetadata({
    customerEmail: input.customerEmail,
    customerPhone: input.customerPhone,
    businessName: input.businessName,
    createdAt: now,
  });

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("labs_orders")
      .insert({
        order_code: input.orderCode,
        user_id: input.userId || null,
        tier: input.tier,
        currency: input.currency,
        amount: input.amount,
        gateway: input.gateway,
        gateway_order_id: input.gatewayOrderId,
        status: "created",
        customer_name: input.customerName,
        customer_email: input.customerEmail.toLowerCase(),
        customer_phone: input.customerPhone,
        business_name: input.businessName,
        service_description: input.serviceDescription,
        note: input.note || null,
        encrypted_metadata: encryptedMeta,
      })
      .select(
        "id, order_code, tier, currency, amount, gateway, gateway_order_id, gateway_payment_id, status, customer_name, customer_email, customer_phone, business_name, service_description, note, created_at, updated_at, paid_at"
      )
      .single();

    if (!error && data) {
      const record = {
        ...data,
        amount: Number(data.amount),
      } as OrderRecord;
      localOrders.set(record.order_code, record);
      return record;
    }
    console.error("[orders] Supabase insert error:", error?.message);
  }

  const fallback: OrderRecord = {
    id: crypto.randomUUID(),
    order_code: input.orderCode,
    user_id: input.userId || null,
    tier: input.tier,
    currency: input.currency,
    amount: input.amount,
    gateway: input.gateway,
    gateway_order_id: input.gatewayOrderId,
    gateway_payment_id: null,
    status: "created",
    customer_name: input.customerName,
    customer_email: input.customerEmail.toLowerCase(),
    customer_phone: input.customerPhone,
    business_name: input.businessName,
    service_description: input.serviceDescription,
    note: input.note || null,
    created_at: now,
    updated_at: now,
    paid_at: null,
  };
  localOrders.set(fallback.order_code, fallback);
  return fallback;
}

export async function getOrderByCode(orderCode: string): Promise<OrderRecord | null> {
  const clean = orderCode.trim().toUpperCase();
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data } = await supabase
      .from("labs_orders")
      .select(
        "id, order_code, tier, currency, amount, gateway, gateway_order_id, gateway_payment_id, status, customer_name, customer_email, customer_phone, business_name, service_description, created_at, updated_at, paid_at"
      )
      .eq("order_code", clean)
      .maybeSingle();

    if (data) {
      return { ...data, amount: Number(data.amount) } as OrderRecord;
    }
  }
  return localOrders.get(clean) || null;
}

export async function getOrderByGatewayOrderId(
  gatewayOrderId: string
): Promise<OrderRecord | null> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data } = await supabase
      .from("labs_orders")
      .select(
        "id, order_code, tier, currency, amount, gateway, gateway_order_id, gateway_payment_id, status, customer_name, customer_email, customer_phone, business_name, service_description, created_at, updated_at, paid_at"
      )
      .eq("gateway_order_id", gatewayOrderId)
      .maybeSingle();

    if (data) {
      return { ...data, amount: Number(data.amount) } as OrderRecord;
    }
  }

  for (const order of localOrders.values()) {
    if (order.gateway_order_id === gatewayOrderId) {
      return order;
    }
  }
  return null;
}

export async function getOrdersForEmail(email: string, userId?: string | null): Promise<OrderRecord[]> {
  const normalized = email.trim().toLowerCase();
  const isUuid = Boolean(
    userId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)
  );
  const supabase = getSupabaseAdmin();
  if (supabase) {
    let query = supabase
      .from("labs_orders")
      .select(
        "id, order_code, user_id, tier, currency, amount, gateway, gateway_order_id, gateway_payment_id, status, customer_name, customer_email, customer_phone, business_name, service_description, note, created_at, updated_at, paid_at"
      );

    if (isUuid && userId) {
      query = query.or(`user_id.eq.${userId},customer_email.eq.${normalized}`);
    } else {
      query = query.eq("customer_email", normalized);
    }

    const { data } = await query.order("created_at", { ascending: false }).limit(50);

    if (data) {
      return data.map((row) => ({ ...row, amount: Number(row.amount) })) as OrderRecord[];
    }
  }

  return Array.from(localOrders.values())
    .filter((o) => o.customer_email === normalized || (isUuid && o.user_id === userId))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/**
 * Records a webhook event idempotently. Returns true if NEW, false if DUPLICATE.
 */
export async function recordWebhookEventIfNew(input: {
  gateway: "razorpay" | "paypal";
  eventId: string;
  eventType: string;
  gatewayOrderId?: string;
  gatewayPaymentId?: string;
}): Promise<boolean> {
  const key = `${input.gateway}:${input.eventId}`;
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("labs_webhook_events").insert({
      gateway: input.gateway,
      event_id: input.eventId,
      event_type: input.eventType,
      gateway_order_id: input.gatewayOrderId || null,
      gateway_payment_id: input.gatewayPaymentId || null,
    });
    if (error) {
      // Unique constraint violation (23505) means duplicate event
      if (error.code === "23505") {
        return false;
      }
      console.error("[webhook-idempotency] Supabase error:", error.message);
    } else {
      localWebhookEvents.add(key);
      return true;
    }
  }

  if (localWebhookEvents.has(key)) return false;
  localWebhookEvents.add(key);
  return true;
}

export async function markOrderStatus(input: {
  gatewayOrderId: string;
  status: OrderStatus;
  gatewayPaymentId?: string;
}): Promise<{ order: OrderRecord | null; transitionedToPaid: boolean }> {
  const existing = await getOrderByGatewayOrderId(input.gatewayOrderId);
  if (!existing) {
    return { order: null, transitionedToPaid: false };
  }

  // Idempotency guard: if already paid, do not re-trigger emails/alerts
  if (existing.status === "paid" && input.status === "paid") {
    return { order: existing, transitionedToPaid: false };
  }
  if (existing.status === input.status) {
    return { order: existing, transitionedToPaid: false };
  }

  const now = new Date().toISOString();
  const paidAt = input.status === "paid" ? existing.paid_at || now : existing.paid_at;
  const paymentId = input.gatewayPaymentId || existing.gateway_payment_id;

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("labs_orders")
      .update({
        status: input.status,
        gateway_payment_id: paymentId,
        updated_at: now,
        paid_at: paidAt,
      })
      .eq("id", existing.id)
      .select(
        "id, order_code, tier, currency, amount, gateway, gateway_order_id, gateway_payment_id, status, customer_name, customer_email, customer_phone, business_name, service_description, created_at, updated_at, paid_at"
      )
      .single();

    if (!error && data) {
      const updated = { ...data, amount: Number(data.amount) } as OrderRecord;
      localOrders.set(updated.order_code, updated);
      const transitionedToPaid = existing.status !== "paid" && updated.status === "paid";
      if (transitionedToPaid) {
        await sendOrderPaidNotifications(updated);
      }
      return { order: updated, transitionedToPaid };
    }
  }

  const updatedLocal: OrderRecord = {
    ...existing,
    status: input.status,
    gateway_payment_id: paymentId,
    updated_at: now,
    paid_at: paidAt,
  };
  localOrders.set(updatedLocal.order_code, updatedLocal);
  const transitionedToPaid = existing.status !== "paid" && updatedLocal.status === "paid";
  if (transitionedToPaid) {
    await sendOrderPaidNotifications(updatedLocal);
  }
  return { order: updatedLocal, transitionedToPaid };
}

export async function sendOrderPaidNotifications(order: OrderRecord): Promise<void> {
  const symbol = order.currency === "USD" ? "$" : "₹";
  const tierInfo = PRICING_CONFIG[order.tier as PaymentTierId];
  const invoiceUrl = `${BUSINESS_INFO.domain}/payment/invoice/${order.order_code}`;

  await sendTelegramAlert(
    [
      `<b>Payment Confirmed (${order.gateway.toUpperCase()}) — UIKEY LABS</b>`,
      `• <b>Order:</b> ${order.order_code}`,
      `• <b>Business:</b> ${order.business_name}`,
      `• <b>Customer:</b> ${order.customer_name} (${order.customer_phone})`,
      `• <b>Email:</b> ${order.customer_email}`,
      `• <b>Service:</b> ${order.service_description}`,
      `• <b>Amount:</b> ${symbol}${order.amount} ${order.currency}`,
      `• <b>Payment ID:</b> <code>${order.gateway_payment_id || "—"}</code>`,
      `• <b>Invoice:</b> ${invoiceUrl}`,
    ].join("\n")
  );

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) {
    console.info(
      `[orders] Payment confirmed for ${order.order_code} (${order.customer_email}). RESEND_API_KEY not set — skipped email.`
    );
    return;
  }

  const supportEmail = process.env.NOTIFY_EMAIL?.trim() || BUSINESS_INFO.email;
  const fromAddress = process.env.RESEND_FROM?.trim() || "UIKEY LABS <onboarding@resend.dev>";

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
      <h2 style="margin:0 0 8px;color:#0f172a;">Payment Confirmed — ${BUSINESS_INFO.legalName}</h2>
      <p style="margin:0 0 16px;color:#475569;font-size:14px;">Thank you, ${order.customer_name}. Your payment has been received.</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;color:#0f172a;">
        <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">Order Code</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:700;">${order.order_code}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">Service</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">${order.service_description}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">Business Name</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">${order.business_name}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">Amount Paid</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:700;">${symbol}${order.amount} ${order.currency}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">Gateway</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;text-transform:uppercase;">${order.gateway}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">Payment ID</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">${order.gateway_payment_id || "—"}</td></tr>
        <tr><td style="padding:8px 0;">Estimated Delivery</td><td style="padding:8px 0;">${tierInfo?.deliveryTimeline || "As scheduled"}</td></tr>
      </table>
      <p style="margin:20px 0 0;">
        <a href="${invoiceUrl}" style="display:inline-block;background:#2563eb;color:#ffffff;padding:10px 18px;border-radius:8px;text-decoration:none;font-size:13px;font-weight:600;">View / Download Invoice PDF</a>
      </p>
      <p style="margin:20px 0 0;color:#64748b;font-size:11px;">
        ${BUSINESS_INFO.legalName} (${BUSINESS_INFO.udyamNumber}) • ${BUSINESS_INFO.addressFooter} • ${BUSINESS_INFO.email}
      </p>
    </div>
  `;

  try {
    await Promise.allSettled([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [order.customer_email],
          reply_to: supportEmail,
          subject: `[${order.order_code}] Payment Receipt — ${BUSINESS_INFO.legalName}`,
          html: htmlBody,
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [supportEmail],
          reply_to: order.customer_email,
          subject: `[NEW PAID ORDER ${order.order_code}] ${symbol}${order.amount} ${order.currency} (${order.gateway})`,
          html: htmlBody,
        }),
      }),
    ]);
  } catch (err) {
    console.error("[orders] Resend notification failed:", err);
  }
}

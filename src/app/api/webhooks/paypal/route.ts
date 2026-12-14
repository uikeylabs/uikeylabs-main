import crypto from "crypto";
import { NextResponse } from "next/server";
import { markOrderStatus, recordWebhookEventIfNew } from "@/lib/orders";
import { verifyPayPalWebhookSignature } from "@/lib/paypal";

export async function POST(req: Request) {
  let rawBody = "";
  try {
    rawBody = await req.text();
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to read webhook body" }, { status: 400 });
  }

  let eventBody: {
    id?: string;
    event_type?: string;
    resource?: {
      id?: string;
      supplementary_data?: {
        related_ids?: {
          order_id?: string;
        };
      };
    };
  };

  try {
    eventBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const verified = await verifyPayPalWebhookSignature(req.headers, eventBody);
  if (!verified) {
    console.warn("[webhooks/paypal] Rejected invalid webhook signature.");
    return NextResponse.json({ ok: false, error: "Invalid PayPal webhook signature" }, { status: 401 });
  }

  const eventType = eventBody.event_type || "unknown";
  const captureId = eventBody.resource?.id || "";
  const gatewayOrderId =
    eventBody.resource?.supplementary_data?.related_ids?.order_id || "";

  const eventId =
    eventBody.id ||
    crypto.createHash("sha256").update(`${eventType}:${gatewayOrderId}:${captureId}`).digest("hex");

  const isNew = await recordWebhookEventIfNew({
    gateway: "paypal",
    eventId,
    eventType,
    gatewayOrderId,
    gatewayPaymentId: captureId,
  });

  if (!isNew) {
    return NextResponse.json({ ok: true, duplicate: true });
  }

  if (gatewayOrderId) {
    if (eventType === "PAYMENT.CAPTURE.COMPLETED") {
      await markOrderStatus({
        gatewayOrderId,
        status: "paid",
        gatewayPaymentId: captureId,
      });
    } else if (eventType === "PAYMENT.CAPTURE.DENIED") {
      await markOrderStatus({
        gatewayOrderId,
        status: "failed",
        gatewayPaymentId: captureId,
      });
    } else if (eventType === "PAYMENT.CAPTURE.REFUNDED") {
      await markOrderStatus({
        gatewayOrderId,
        status: "refunded",
        gatewayPaymentId: captureId,
      });
    }
  }

  return NextResponse.json({ ok: true, eventType });
}

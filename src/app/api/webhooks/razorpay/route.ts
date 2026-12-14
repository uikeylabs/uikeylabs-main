import crypto from "crypto";
import { NextResponse } from "next/server";
import { markOrderStatus, recordWebhookEventIfNew } from "@/lib/orders";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";

export async function POST(req: Request) {
  let rawBody = "";
  try {
    rawBody = await req.text();
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to read webhook body" }, { status: 400 });
  }

  const signature = req.headers.get("x-razorpay-signature");
  if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
    console.warn("[webhooks/razorpay] Rejected invalid webhook signature.");
    return NextResponse.json({ ok: false, error: "Invalid webhook signature" }, { status: 401 });
  }

  let payload: {
    event?: string;
    payload?: {
      payment?: {
        entity?: {
          id?: string;
          order_id?: string;
          status?: string;
        };
      };
    };
  };

  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const eventType = payload.event || "unknown";
  const paymentEntity = payload.payload?.payment?.entity;
  const gatewayOrderId = paymentEntity?.order_id || "";
  const gatewayPaymentId = paymentEntity?.id || "";

  const eventIdHeader = req.headers.get("x-razorpay-event-id");
  const eventId =
    eventIdHeader ||
    crypto.createHash("sha256").update(`${eventType}:${gatewayOrderId}:${gatewayPaymentId}`).digest("hex");

  const isNew = await recordWebhookEventIfNew({
    gateway: "razorpay",
    eventId,
    eventType,
    gatewayOrderId,
    gatewayPaymentId,
  });

  if (!isNew) {
    return NextResponse.json({ ok: true, duplicate: true });
  }

  if (gatewayOrderId) {
    if (eventType === "payment.captured" || eventType === "order.paid") {
      await markOrderStatus({
        gatewayOrderId,
        status: "paid",
        gatewayPaymentId,
      });
    } else if (eventType === "payment.failed") {
      await markOrderStatus({
        gatewayOrderId,
        status: "failed",
        gatewayPaymentId,
      });
    } else if (eventType === "refund.processed") {
      await markOrderStatus({
        gatewayOrderId,
        status: "refunded",
        gatewayPaymentId,
      });
    }
  }

  return NextResponse.json({ ok: true, eventType });
}

import { NextResponse } from "next/server";
import { getPayPalConfig } from "@/lib/paypal";
import { getRazorpayConfig } from "@/lib/razorpay";

export async function GET() {
  const paypal = getPayPalConfig();
  const razorpay = getRazorpayConfig();

  return NextResponse.json({
    ok: true,
    razorpay: {
      configured: razorpay.configured,
      mode: razorpay.isTestMode ? "test" : "live",
    },
    paypal: {
      configured: paypal.configured,
      clientId: paypal.configured ? paypal.clientId : null,
      env: paypal.env,
    },
  });
}

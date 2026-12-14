if (typeof window !== "undefined") {
  throw new Error("SECURITY VIOLATION: paypal server helper must NEVER run on the client.");
}

export function getPayPalConfig() {
  const clientId = process.env.PAYPAL_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET?.trim() || "";
  const webhookId = process.env.PAYPAL_WEBHOOK_ID?.trim() || "";
  const env = process.env.PAYPAL_ENV?.trim().toLowerCase() === "live" ? "live" : "sandbox";
  const baseUrl =
    env === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";

  return {
    clientId,
    clientSecret,
    webhookId,
    env,
    baseUrl,
    configured: Boolean(clientId && clientSecret),
  };
}

export async function getPayPalAccessToken(): Promise<string> {
  const { clientId, clientSecret, baseUrl, configured } = getPayPalConfig();
  if (!configured) {
    throw new Error("PayPal API keys (PAYPAL_CLIENT_ID / PAYPAL_CLIENT_SECRET) are not configured.");
  }

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await res.json();
  if (!res.ok || !data?.access_token) {
    throw new Error(data?.error_description || "Failed to authenticate with PayPal.");
  }

  return data.access_token as string;
}

export async function createPayPalOrder(params: {
  amountUsd: number;
  orderCode: string;
  description: string;
  customerEmail: string;
}): Promise<{ id: string; status: string }> {
  const { baseUrl } = getPayPalConfig();
  const accessToken = await getPayPalAccessToken();

  const res = await fetch(`${baseUrl}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: params.orderCode,
          custom_id: params.orderCode,
          description: params.description.slice(0, 127),
          amount: {
            currency_code: "USD",
            value: params.amountUsd.toFixed(2),
          },
        },
      ],
      application_context: {
        brand_name: "UIKEY LABS",
        shipping_preference: "NO_SHIPPING",
        user_action: "PAY_NOW",
      },
    }),
  });

  const data = await res.json();
  if (!res.ok || !data?.id) {
    throw new Error(data?.message || "Failed to create PayPal order.");
  }

  return { id: data.id as string, status: data.status as string };
}

export async function capturePayPalOrder(paypalOrderId: string): Promise<{
  id: string;
  status: string;
  captureId: string | null;
}> {
  const { baseUrl } = getPayPalConfig();
  const accessToken = await getPayPalAccessToken();

  const res = await fetch(`${baseUrl}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}/capture`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.message || "Failed to capture PayPal payment.");
  }

  const captureId =
    data?.purchase_units?.[0]?.payments?.captures?.[0]?.id || null;

  return {
    id: data.id as string,
    status: data.status as string,
    captureId,
  };
}

export async function verifyPayPalWebhookSignature(
  headers: Headers,
  webhookEventBody: unknown
): Promise<boolean> {
  const { baseUrl, webhookId, configured } = getPayPalConfig();
  if (!configured || !webhookId) return false;

  const transmissionId = headers.get("paypal-transmission-id");
  const transmissionTime = headers.get("paypal-transmission-time");
  const certUrl = headers.get("paypal-cert-url");
  const authAlgo = headers.get("paypal-auth-algo");
  const transmissionSig = headers.get("paypal-transmission-sig");

  if (!transmissionId || !transmissionTime || !certUrl || !authAlgo || !transmissionSig) {
    return false;
  }

  try {
    const accessToken = await getPayPalAccessToken();
    const res = await fetch(`${baseUrl}/v1/notifications/verify-webhook-signature`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        auth_algo: authAlgo,
        cert_url: certUrl,
        transmission_id: transmissionId,
        transmission_sig: transmissionSig,
        transmission_time: transmissionTime,
        webhook_id: webhookId,
        webhook_event: webhookEventBody,
      }),
    });

    const data = await res.json();
    return res.ok && data?.verification_status === "SUCCESS";
  } catch (err) {
    console.error("[paypal-webhook] Signature verification error:", err);
    return false;
  }
}

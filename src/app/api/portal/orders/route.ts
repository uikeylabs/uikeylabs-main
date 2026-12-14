import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getOrdersForEmail } from "@/lib/orders";
import { verifySessionToken } from "@/lib/security";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("uikey_session")?.value;
  const session = verifySessionToken(token);

  if (!session) {
    return NextResponse.json({ ok: false, error: "Authentication required" }, { status: 401 });
  }

  const gatewayOrders = await getOrdersForEmail(session.email, session.sub);
  const normalizedEmail = session.email.trim().toLowerCase();

  const supabase = getSupabaseAdmin();
  const utrOrders: typeof gatewayOrders = [];

  if (supabase) {
    const { data: projectRows } = await supabase
      .from("labs_project_orders")
      .select("*")
      .or(`contact_email.eq.${normalizedEmail},client_email.eq.${normalizedEmail}`)
      .order("created_at", { ascending: false })
      .limit(25);

    if (Array.isArray(projectRows)) {
      for (const row of projectRows) {
        const payStatus = String(row.payment_status || row.status || "pending").toLowerCase();
        const isPaid = payStatus === "paid" || payStatus === "verified";
        utrOrders.push({
          id: String(row.id),
          order_code: String(row.order_code || "UTR-ORDER"),
          tier: String(row.package_tier || row.tier || "growth"),
          currency: "INR",
          amount: Number(row.advance_inr ?? row.advance_amount_inr ?? row.amount ?? 0),
          gateway: "upi",
          gateway_order_id: null,
          gateway_payment_id: row.utr_number ? String(row.utr_number) : null,
          status: isPaid ? "paid" : "created",
          customer_name: String(row.client_name || session.name || "Client"),
          customer_email: normalizedEmail,
          customer_phone: String(row.client_phone || row.contact_phone || ""),
          business_name: String(row.business_name || ""),
          service_description: String(
            row.package_name || `Website Package (${row.package_tier || "growth"}) — UPI UTR`
          ),
          created_at: String(row.created_at || new Date().toISOString()),
          updated_at: String(row.updated_at || row.created_at || new Date().toISOString()),
          paid_at: isPaid ? String(row.updated_at || row.created_at) : null,
        });
      }
    }
  }

  const combined = [...gatewayOrders, ...utrOrders].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );

  return NextResponse.json({ ok: true, orders: combined });
}

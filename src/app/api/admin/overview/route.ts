import { NextResponse } from "next/server";
import { verifyAdminSecret } from "@/lib/security";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function GET(req: Request) {
  const secret = req.headers.get("x-admin-secret");
  if (!verifyAdminSecret(secret)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Supabase admin client not configured" },
      { status: 503 }
    );
  }

  const [inquiries, orders, payments] = await Promise.all([
    supabase
      .from("labs_inquiries")
      .select("id, full_name, phone, email, message, business_name, industry, package_interest, status, created_at")
      .order("created_at", { ascending: false })
      .limit(25),
    supabase
      .from("labs_project_orders")
      .select("id, order_code, business_name, package_tier, total_inr, advance_inr, status, created_at")
      .order("created_at", { ascending: false })
      .limit(25),
    supabase
      .from("labs_payments")
      .select("id, order_id, amount_inr, milestone, utr_reference, verification_status, created_at")
      .order("created_at", { ascending: false })
      .limit(25),
  ]);

  return NextResponse.json({
    ok: true,
    inquiries: inquiries.data ?? [],
    orders: orders.data ?? [],
    payments: payments.data ?? [],
  });
}

import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getOrdersForEmail } from "@/lib/orders";
import { verifySessionToken } from "@/lib/security";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("uikey_session")?.value;
  const session = verifySessionToken(token);

  if (!session) {
    return NextResponse.json({ ok: false, error: "Authentication required" }, { status: 401 });
  }

  const orders = await getOrdersForEmail(session.email, session.sub);
  return NextResponse.json({ ok: true, orders });
}

import { NextResponse } from "next/server";
import { verifyAdminSecret } from "@/lib/security";
import { buildTodayOffersMessage, sendTelegramAlert } from "@/lib/telegram";

function isAuthorized(req: Request): boolean {
  const adminHeader = req.headers.get("x-admin-secret");
  if (verifyAdminSecret(adminHeader)) return true;

  const cronSecret = process.env.CRON_SECRET?.trim();
  const authHeader = req.headers.get("authorization");
  if (cronSecret && authHeader === `Bearer ${cronSecret}`) return true;

  return false;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const result = await sendTelegramAlert(buildTodayOffersMessage());
  return NextResponse.json({ ok: result.sent, ...result }, { status: result.sent ? 200 : 500 });
}

export async function POST(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const result = await sendTelegramAlert(buildTodayOffersMessage());
  return NextResponse.json({ ok: result.sent, ...result }, { status: result.sent ? 200 : 500 });
}

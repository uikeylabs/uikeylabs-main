import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete("uikey_session");
  return NextResponse.json({ ok: true });
}

export async function GET(req: Request) {
  const cookieStore = await cookies();
  cookieStore.delete("uikey_session");
  const url = new URL(req.url);
  return NextResponse.redirect(new URL("/portal", url.origin));
}

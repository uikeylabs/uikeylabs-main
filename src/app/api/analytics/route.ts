import { NextResponse } from "next/server";
import { z } from "zod";
import { sanitizeString } from "@/lib/security";

const eventSchema = z.object({
  event: z.string().transform((v) => sanitizeString(v, 64)).refine((v) => v.length >= 2),
  path: z.string().transform((v) => sanitizeString(v, 120)).optional().default("/"),
  label: z.string().transform((v) => sanitizeString(v, 100)).optional().default(""),
});

const counters = new Map<string, number>();

export async function GET() {
  return NextResponse.json({
    ok: true,
    privacy: "cookie-free-zero-pii",
    events: Object.fromEntries(counters.entries()),
  });
}

export async function POST(req: Request) {
  try {
    const raw = await req.json();
    const parsed = eventSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    const key = `${parsed.data.event}:${parsed.data.path}`;
    counters.set(key, (counters.get(key) ?? 0) + 1);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

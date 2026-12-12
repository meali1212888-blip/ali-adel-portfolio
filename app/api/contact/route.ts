import { NextResponse, type NextRequest } from "next/server";
import { validateBrief } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/**
 * POST /api/contact
 * بيستقبل الرسالة، بيتحقق منها، وبيرجّع رقم مرجعي.
 * مفيش قاعدة بيانات ومفيش خدمة مدفوعة: الرسالة بتتسجل في لوج السيرفر (من غير
 * محتوى الرسالة) والطريق الأساسي للتواصل يفضل واتساب.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LIMIT = Number(process.env.CONTACT_RATE_LIMIT || 6);
const WINDOW_MS = 10 * 60 * 1000; // 10 دقايق

function makeId() {
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `brief_${stamp}_${rand}`;
}

export async function POST(request: NextRequest) {
  const ip = clientIp(request.headers);
  const rl = rateLimit(`contact:${ip}`, Number.isFinite(LIMIT) && LIMIT > 0 ? LIMIT : 6, WINDOW_MS);

  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", message: "بعتنالنا كتير في وقت قصير. جرّب تاني بعد شوية." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter), "Cache-Control": "no-store" } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "bad_json", message: "الطلب مش JSON صحيح." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const result = validateBrief(payload);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: "invalid", errors: result.errors },
      { status: 422, headers: { "Cache-Control": "no-store" } },
    );
  }

  const id = makeId();
  // من غير بيانات شخصية في اللوج: الطول بس.
  console.info("[contact] accepted", {
    id,
    messageChars: result.data.message.length,
    hasEmail: Boolean(result.data.email),
  });

  return NextResponse.json(
    {
      ok: true,
      id,
      receivedAt: new Date().toISOString(),
      remaining: rl.remaining,
    },
    { status: 202, headers: { "Cache-Control": "no-store" } },
  );
}

export function GET() {
  return NextResponse.json(
    { ok: false, error: "method_not_allowed", message: "استخدم POST." },
    { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } },
  );
}

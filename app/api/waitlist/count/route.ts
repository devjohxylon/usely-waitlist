import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const CACHE_NO_STORE = { "Cache-Control": "no-store" };
const RATE_LIMIT_PER_MIN = 60;

export async function GET(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(`count:${ip}`, RATE_LIMIT_PER_MIN)) {
      return NextResponse.json({ count: 0 }, { status: 429, headers: CACHE_NO_STORE });
    }

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ count: 0 }, { status: 200, headers: CACHE_NO_STORE });
    }
    const supabase = getSupabase();
    const { data, error } = await supabase.from("waitlist").select("id");

    if (error) {
      return NextResponse.json({ count: 0 }, { status: 200, headers: CACHE_NO_STORE });
    }

    const count = Array.isArray(data) ? data.length : 0;
    return NextResponse.json({ count }, { status: 200, headers: CACHE_NO_STORE });
  } catch {
    return NextResponse.json({ count: 0 }, { status: 200, headers: CACHE_NO_STORE });
  }
}

import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

const MAX_EMAIL_LEN = 320;
const MAX_BODY = 1024;
const RATE_LIMIT = 2;

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com", "guerrillamail.com", "10minutemail.com", "tempmail.com",
  "throwaway.email", "fakeinbox.com", "trashmail.com", "yopmail.com", "getnada.com",
]);

function parseBody(raw: string): Record<string, unknown> | null {
  try {
    const out = JSON.parse(raw);
    return out && typeof out === "object" && !Array.isArray(out) ? out : null;
  } catch {
    return null;
  }
}

function isDisposable(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase();
  return domain ? DISPOSABLE_DOMAINS.has(domain) : true;
}

export async function POST(request: Request) {
  try {
    if (request.headers.get("X-Requested-With") !== "XMLHttpRequest") {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
    }

    const ip = getClientIp(request);
    if (isRateLimited(`waitlist:${ip}`, RATE_LIMIT)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const ct = request.headers.get("content-type") ?? "";
    if (!ct.includes("application/json")) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const cl = request.headers.get("content-length");
    if (cl && parseInt(cl, 10) > MAX_BODY) {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY) {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }

    const body = parseBody(raw);
    if (!body) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const { email, website: honeypot } = body as { email?: unknown; website?: unknown };
    if (honeypot != null && String(honeypot).trim() !== "") {
      return NextResponse.json({ ok: true });
    }

    if (typeof email !== "string" || !email.trim()) {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    const trimmed = email.trim();
    if (trimmed.length > MAX_EMAIL_LEN || !EMAIL_REGEX.test(trimmed)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const normalized = trimmed.toLowerCase();
    if (isDisposable(normalized)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const supabase = getSupabase();
    const { data: existing } = await supabase
      .from("waitlist")
      .select("id")
      .eq("email", normalized)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ ok: true, duplicate: true });
    }

    const { error } = await supabase.from("waitlist").insert({ email: normalized });
    if (error) {
      return NextResponse.json({ error: "Failed to join waitlist" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { checkLimit, hashIdentity, type RateLimitResult } from "@/modules/ratelimit";
import {
  createWaitlistEntry,
  parseWaitlistInput,
  sendWaitlistNotification,
} from "@/modules/waitlist";
import { apiError } from "../_lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError(400, "invalid_request", "Invalid JSON body.");
  }

  const parsed = parseWaitlistInput(body);
  if (!parsed.ok) {
    return apiError(400, "invalid_request", parsed.message);
  }

  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const firstHop = forwarded.split(",")[0].trim() || "unknown";
  const identity = hashIdentity(firstHop);

  let limit: RateLimitResult;
  try {
    limit = await checkLimit("waitlist", identity);
  } catch {
    return apiError(
      503,
      "database_unavailable",
      "The rate limiter is not reachable.",
    );
  }

  if (!limit.allowed) {
    const response = apiError(
      429,
      "rate_limited",
      "Rate limit exceeded for waitlist signups.",
    );
    response.headers.set("Retry-After", String(limit.retryAfterSeconds));
    return response;
  }

  let entry;
  try {
    entry = await createWaitlistEntry(parsed.value);
  } catch {
    return apiError(
      503,
      "database_unavailable",
      "The waitlist store is temporarily unavailable.",
    );
  }

  await sendWaitlistNotification(entry);

  return NextResponse.json(
    { ok: true },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}

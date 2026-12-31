import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin-auth";

/**
 * GET /api/admin/session — returns whether the current request has a
 * valid admin session. Accepts the token from the `Authorization: Bearer`
 * header (primary, iframe-safe) or the `alpha_admin_session` cookie.
 */
export async function GET(request: NextRequest) {
  const session = getSessionFromRequest(request);
  if (session) {
    const res = NextResponse.json({ authenticated: true, email: session.email });
    res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
    return res;
  }
  const res = NextResponse.json({ authenticated: false }, { status: 401 });
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  return res;
}

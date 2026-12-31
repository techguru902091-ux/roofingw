import { NextResponse } from "next/server";
import { clearCookie } from "@/lib/admin-auth";

/**
 * POST /api/admin/logout — clears the admin session cookie.
 */
export async function POST() {
  const res = NextResponse.json({ success: true });
  res.headers.set("Set-Cookie", clearCookie());
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  return res;
}

import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { verifyPassword, signToken, sessionCookie } from "@/lib/admin-auth";

/**
 * POST /api/admin/login
 * Verifies admin credentials against the `admins` table and issues a session.
 * Returns the token in the JSON body (client stores in localStorage) AND
 * sets it as a cookie (fallback for non-iframe environments).
 */
export async function POST(request: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured on the server." },
      { status: 500 }
    );
  }

  const { email, password } = await request.json().catch(() => ({}));

  if (!email?.trim() || !password) {
    return NextResponse.json(
      { error: "Email and password are required." },
      { status: 422 }
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const { data, error } = await supabase
    .from("admins")
    .select("email, password_hash")
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { error: "Could not verify credentials: " + error.message },
      { status: 500 }
    );
  }
  if (!data) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  if (!verifyPassword(password, data.password_hash)) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  const token = signToken(data.email);
  const res = NextResponse.json(
    { success: true, email: data.email, token },
    { status: 200 }
  );
  // Cookie fallback (primary is localStorage + Authorization header).
  res.headers.set("Set-Cookie", sessionCookie(token));
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  return res;
}

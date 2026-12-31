import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { getSessionFromRequest } from "@/lib/admin-auth";

/**
 * GET /api/admin/bookings
 *
 * Returns ALL bookings from the Supabase `bookings` table.
 * Protected — only accessible with a valid admin session (Bearer token
 * or cookie).
 */
export async function GET(request: NextRequest) {
  // 1. Auth gate — reject unauthenticated requests.
  const session = getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  // 2. Fetch bookings from Supabase, newest first.
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured on the server." },
      { status: 500 }
    );
  }

  const { data, error } = await supabase
    .from("bookings")
    .select("id, full_name, email, phone, service, date, time, address, city, details, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "Could not load bookings: " + error.message },
      { status: 500 }
    );
  }

  const res = NextResponse.json({ bookings: data ?? [] }, { status: 200 });
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  return res;
}

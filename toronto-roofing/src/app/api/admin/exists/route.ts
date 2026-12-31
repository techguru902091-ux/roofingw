import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

/**
 * GET /api/admin/exists
 * Returns whether an admin account already exists in the Supabase
 * `admins` table. Used by the login page to decide whether to show the
 * signup form (no admin yet) or the login form (admin already created).
 */
export async function GET(_request: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured on the server." },
      { status: 500 }
    );
  }

  const { count, error } = await supabase
    .from("admins")
    .select("id", { count: "exact", head: true });

  if (error) {
    return NextResponse.json(
      { error: "Could not check admin slot: " + error.message },
      { status: 500 }
    );
  }

  const res = NextResponse.json({ adminExists: (count ?? 0) > 0 }, { status: 200 });
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  return res;
}

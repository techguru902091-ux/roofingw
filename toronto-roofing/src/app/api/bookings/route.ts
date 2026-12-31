import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { getSupabase } from "@/lib/supabase";

interface BookingPayload {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  address: string;
  city: string;
  details?: string;
  preferredContact?: string;
}

const BOOKINGS_FILE = path.join(process.cwd(), "data", "bookings.json");

/**
 * Save a booking to Supabase. Returns the inserted row (with its id) or throws.
 */
async function saveToSupabase(payload: BookingPayload) {
  const supabase = getSupabase();
  if (!supabase) {
    throw new Error("supabase-not-configured");
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      full_name: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      service: payload.service,
      date: payload.date,
      time: payload.time,
      address: payload.address,
      city: payload.city,
      details: payload.details ?? null,
    })
    .select("id, created_at")
    .single();

  if (error) {
    throw new Error(error.message || "supabase-insert-failed");
  }
  return data;
}

/**
 * Local JSON fallback — used only if Supabase is unreachable or unconfigured.
 */
async function saveLocally(payload: BookingPayload) {
  if (!existsSync(path.join(process.cwd(), "data"))) {
    await mkdir(path.join(process.cwd(), "data"), { recursive: true });
  }
  const row = {
    id: `TN-${Date.now().toString(36).toUpperCase()}`,
    receivedAt: new Date().toISOString(),
    ...payload,
  };
  await appendFile(BOOKINGS_FILE, `${JSON.stringify(row)}\n`, "utf8");
  return row;
}

export async function POST(request: NextRequest) {
  let payload: BookingPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { fullName, email, phone, service, date, time, address, city } =
    payload ?? {};

  // Server-side validation — the form validates too, this is the backstop.
  if (
    !fullName?.trim() ||
    !email?.trim() ||
    !phone?.trim() ||
    !service?.trim() ||
    !date?.trim() ||
    !time?.trim() ||
    !address?.trim() ||
    !city?.trim()
  ) {
    return NextResponse.json(
      { error: "All core fields are required." },
      { status: 422 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 422 });
  }

  // 1) Try Supabase first — this is the primary store.
  try {
    const row = await saveToSupabase(payload);
    return NextResponse.json(
      { success: true, booking: row, source: "supabase" },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown-error";

    // If Supabase is configured but the insert failed (e.g. table missing,
    // RLS block), do NOT silently succeed — surface a clear error so the
    // problem is visible rather than bookings being lost.
    const supabaseConfigured = getSupabase() !== null;
    if (supabaseConfigured) {
      return NextResponse.json(
        {
          error: `Failed to save booking to Supabase (${message}).`,
          hint: "Check the bookings table exists and RLS allows inserts.",
        },
        { status: 500 }
      );
    }

    // 2) Not configured → local fallback so nothing is lost.
    const local = await saveLocally(payload);
    return NextResponse.json(
      { success: true, booking: local, source: "local", warning: "supabase-not-configured" },
      { status: 201 }
    );
  }
}

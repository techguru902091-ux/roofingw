import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import {
  hashPassword,
  signToken,
  sessionCookie,
} from "@/lib/admin-auth";

/**
 * POST /api/admin/signup
 *
 * Creates the ONE admin account. This is a single-slot signup: once any
 * admin exists in the `admins` table, signup is permanently locked and
 * no further admin accounts can be created.
 *
 * Returns the token in the JSON body (client stores in localStorage) AND
 * sets it as a cookie (fallback).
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
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 422 });
  }
  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters." },
      { status: 422 }
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Lock check: count existing admins. If any exist, signup is closed.
  const { count, error: countError } = await supabase
    .from("admins")
    .select("id", { count: "exact", head: true });

  if (countError) {
    return NextResponse.json(
      { error: "Could not verify admin slot: " + countError.message },
      { status: 500 }
    );
  }

  if ((count ?? 0) > 0) {
    return NextResponse.json(
      {
        error:
          "An admin account already exists. The admin signup slot is now closed — only one admin account can be created.",
      },
      { status: 403 }
    );
  }

  // Also guard against a duplicate email just in case (defensive).
  const { data: existing, error: existingError } = await supabase
    .from("admins")
    .select("id")
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (existingError) {
    return NextResponse.json(
      { error: "Could not verify admin slot: " + existingError.message },
      { status: 500 }
    );
  }
  if (existing) {
    return NextResponse.json(
      { error: "An admin account already exists for this email." },
      { status: 403 }
    );
  }

  const { data, error } = await supabase
    .from("admins")
    .insert({
      email: normalizedEmail,
      password_hash: hashPassword(password),
    })
    .select("email")
    .single();

  if (error) {
    return NextResponse.json(
      { error: "Failed to create admin account: " + error.message },
      { status: 500 }
    );
  }

  const token = signToken(data.email);
  const res = NextResponse.json(
    {
      success: true,
      email: data.email,
      token,
      message: "Admin account created. You're signed in.",
    },
    { status: 201 }
  );
  res.headers.set("Set-Cookie", sessionCookie(token));
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  return res;
}

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client used by the /api/bookings route.
 *
 * Uses the publishable key (safe for data operations via the REST API,
 * subject to Row-Level Security). The key lives only on the server, so it
 * is never shipped to the browser bundle.
 */

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

/**
 * Returns a Supabase client, or null when env vars are missing so the
 * booking route can gracefully fall back to local persistence.
 */
export function getSupabase(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseKey) {
    return null;
  }
  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

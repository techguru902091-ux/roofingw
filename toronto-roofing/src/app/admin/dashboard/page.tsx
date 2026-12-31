import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/admin-auth";
import { getSupabase } from "@/lib/supabase";
import AdminDashboardView from "@/components/admin/AdminDashboardView";

export const dynamic = "force-dynamic";

/**
 * /admin/dashboard — server component.
 * Reads the token from the URL query parameter (?token=...), verifies it
 * server-side, fetches all bookings from Supabase, and renders the
 * dashboard. If the token is missing or invalid, redirects to login.
 *
 * As a server component that uses searchParams, this page is dynamically
 * rendered on every request — never prerendered or cached. All auth and
 * data fetching happens server-side, with zero client-side JS required
 * for the initial render. This avoids hydration issues in sandboxed
 * iframe previews entirely.
 */
export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;

  // 1. Verify the token from the URL.
  const token = params.token;
  const session = verifyToken(token);

  if (!session) {
    redirect("/admin/login");
  }

  // 2. Fetch all bookings server-side from Supabase.
  const supabase = getSupabase();
  let bookings: Array<Record<string, unknown>> = [];

  if (supabase) {
    const { data, error } = await supabase.from("bookings").select("*");
    if (!error && data) {
      bookings = data as Array<Record<string, unknown>>;
    }
  }

  // 3. Shape the bookings for the client view.
  const formattedBookings = bookings.map((b) => ({
    id: (b.id as string) ?? "",
    full_name: (b.full_name as string) ?? "",
    email: (b.email as string) ?? "",
    phone: (b.phone as string) ?? "",
    service: (b.service as string) ?? "",
    date: (b.date as string) ?? "",
    time: (b.time as string) ?? "",
    address: (b.address as string) ?? "",
    city: (b.city as string) ?? "",
    details: (b.details as string | null) ?? null,
    created_at: (b.created_at as string) ?? "",
  }));

  // 4. Render the dashboard view with the token and bookings.
  return (
    <AdminDashboardView
      email={session.email}
      bookings={formattedBookings}
      token={token ?? ""}
    />
  );
}

import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

/**
 * /admin — server-side redirect.
 * Reads the token from the URL query parameter (?token=...), verifies it
 * server-side, and routes to the dashboard (logged in) or login page
 * (not logged in).
 *
 * As a server component that uses searchParams (a Promise in Next 16),
 * this page is dynamically rendered on every request — never prerendered
 * or cached. No client-side JS is needed for the auth check, which
 * avoids hydration issues in sandboxed iframe previews.
 */
export default async function AdminRootPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;
  const token = params.token;
  const session = verifyToken(token);

  if (session) {
    // Pass the token through to the dashboard.
    const dest = token
      ? `/admin/dashboard?token=${encodeURIComponent(token)}`
      : "/admin/dashboard";
    redirect(dest);
  }

  redirect("/admin/login");
}

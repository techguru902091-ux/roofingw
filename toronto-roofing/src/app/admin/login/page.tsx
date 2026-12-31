import { redirect } from "next/navigation";
import { verifyToken, getAdminExists } from "@/lib/admin-auth";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

/**
 * /admin/login — server component.
 * Reads the token from the URL query parameter (if present from a
 * previous redirect) and verifies it server-side. If already
 * authenticated, redirects to the dashboard. Otherwise renders the
 * login/signup form.
 *
 * As a server component that uses searchParams, this page is dynamically
 * rendered — never prerendered or cached. No client-side JS is needed
 * for the auth check.
 */
export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;

  // If a token is in the URL (passed through from a previous redirect),
  // verify it server-side. If valid, skip the login form entirely.
  if (params.token) {
    const session = verifyToken(params.token);
    if (session) {
      redirect(`/admin/dashboard?token=${encodeURIComponent(params.token)}`);
    }
  }

  // Determine whether an admin account exists → signup vs login mode.
  const adminExists = await getAdminExists();

  return <AdminLoginForm adminExists={adminExists} />;
}

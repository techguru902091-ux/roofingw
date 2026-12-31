/**
 * Auth utilities — safe stub.
 *
 * This project uses Supabase + server-side token auth for the admin panel.
 * This file provides a `getUser` function for compatibility with the app.
 * Since there is no user session system on the public site, `getUser`
 * always returns null — no auth is required for public pages.
 */

export type User = {
  id: string;
  email: string;
  name?: string;
} | null;

/**
 * Returns the current user if logged in, or null for anonymous visitors.
 * Public pages don't require authentication, so this always returns null.
 */
export async function getUser(): Promise<User> {
  return null;
}

export default getUser;

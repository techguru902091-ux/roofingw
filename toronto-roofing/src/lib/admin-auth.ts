import {
  scryptSync,
  randomBytes,
  timingSafeEqual,
  createHmac,
} from "crypto";
import { getSupabase } from "./supabase";

/**
 * Admin authentication helpers.
 *
 * - Passwords are hashed with scrypt (Node built-in, no dependency).
 * - Sessions are stateless HMAC-SHA256 signed tokens.
 * - Tokens are returned in the API JSON body and stored client-side in
 *   localStorage. Each request sends them via the `Authorization: Bearer`
 *   header. This avoids httpOnly-cookie issues in cross-origin iframes
 *   (sandboxed previews) where cookies are not reliably stored/sent.
 *
 * All admin/bookings access happens server-side via API routes, so the
 * Supabase publishable key never reaches the browser.
 */

const SECRET = process.env.ADMIN_SESSION_SECRET || "fallback-dev-secret";

export const COOKIE_NAME = "alpha_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

/* ───────────────────────── Password hashing ───────────────────────── */

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const hashBuf = Buffer.from(hash, "hex");
  const testBuf = scryptSync(password, salt, 64);
  if (hashBuf.length !== testBuf.length) return false;
  return timingSafeEqual(hashBuf, testBuf);
}

/* ───────────────────────── HMAC session tokens ───────────────────────── */

interface SessionPayload {
  email: string;
  exp: number;
}

export function signToken(email: string, maxAgeSec = SESSION_MAX_AGE): string {
  const body = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + maxAgeSec * 1000 })
  ).toString("base64url");
  const sig = createHmac("sha256", SECRET).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifyToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;

  const expectedSig = createHmac("sha256", SECRET)
    .update(body)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString()
    ) as SessionPayload;
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

/* ───────────────────────── Token extraction ───────────────────────── */

/**
 * Extract the admin token from an incoming request. Checks the
 * `Authorization: Bearer <token>` header first (primary mechanism for
 * iframe-safe localStorage-based sessions), then falls back to the
 * `alpha_admin_session` cookie (for non-iframe environments).
 */
export function getTokenFromRequest(
  authHeader: string | null,
  cookieHeader: string | null
): string | undefined {
  // 1. Authorization: Bearer <token>
  if (authHeader) {
    const match = authHeader.match(/^Bearer\s+(.+)$/);
    if (match) return match[1];
  }

  // 2. Cookie fallback
  if (cookieHeader) {
    const cookies = cookieHeader.split(";").map((c) => c.trim());
    for (const c of cookies) {
      const [name, ...rest] = c.split("=");
      if (name === COOKIE_NAME) {
        return rest.join("=");
      }
    }
  }

  return undefined;
}

/**
 * Get the session from an incoming request. Checks the Authorization
 * Bearer header first, then the cookie.
 */
export function getSession(
  authHeader: string | null,
  cookieHeader: string | null
): SessionPayload | null {
  return verifyToken(getTokenFromRequest(authHeader, cookieHeader));
}

/**
 * Get the session from a Next.js Request object's headers.
 * Used by API routes.
 */
export function getSessionFromRequest(request: {
  headers: { get(name: string): string | null };
}): SessionPayload | null {
  return getSession(
    request.headers.get("authorization"),
    request.headers.get("cookie")
  );
}

/* ───────────────────────── Cookie helpers (fallback) ───────────────────────── */

export function sessionCookie(token: string): string {
  return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=${SESSION_MAX_AGE}`;
}

export function clearCookie(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=0`;
}

/* ───────────────────────── Server-side helper for page components ───────────────────────── */

/**
 * Read + verify the session from a single cookie value (used by server
 * components where `cookies().get()` returns just the value, not the
 * full `name=value; ...` header string).
 */
export function getSessionFromValue(value: string | undefined): SessionPayload | null {
  return value ? verifyToken(value) : null;
}

/* ───────────────────────── Admin existence check ───────────────────────── */

/**
 * Check whether an admin account already exists in the `admins` table.
 * Used by the login page (server-side) to decide signup vs login mode.
 */
export async function getAdminExists(): Promise<boolean> {
  const supabase = getSupabase();
  if (!supabase) return true; // if unconfigured, assume admin exists (login mode)
  const { count, error } = await supabase
    .from("admins")
    .select("id", { count: "exact", head: true });
  if (error) return true;
  return (count ?? 0) > 0;
}

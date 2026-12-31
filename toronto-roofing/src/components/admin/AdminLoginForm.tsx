"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Loader2,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const TOKEN_KEY = "alpha_admin_token";

interface Props {
  adminExists: boolean;
}

export default function AdminLoginForm({ adminExists }: Props) {
  const [mode, setMode] = useState<"login" | "signup">(
    adminExists ? "login" : "signup"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = mode === "signup" ? "/api/admin/signup" : "/api/admin/login";
      const res = await fetch(endpoint, {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.error) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      // Store the token in localStorage (best-effort — works within the
      // same page session) AND pass it via URL query parameter (reliable
      // across full page navigations in sandboxed iframes, where each
      // navigation gets a new opaque origin and localStorage is reset).
      if (data.token) {
        localStorage.setItem(TOKEN_KEY, data.token);
        window.location.href = `/admin/dashboard?token=${encodeURIComponent(data.token)}`;
      } else {
        window.location.href = "/admin/dashboard";
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-950 noise">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-gold-700/10 blur-[120px]" />
      <div className="absolute inset-0 dot-grid opacity-40" />

      <div className="relative flex min-h-screen flex-col items-center justify-center px-5 py-12">
        <Link href="/" className="mb-8 flex items-center gap-2.5">
          <Logo className="h-9 w-9" />
          <span className="font-display text-xl font-semibold tracking-tight">
            Alpha<span className="text-gold-gradient">Roofing</span>
          </span>
        </Link>

        <div className="w-full max-w-md rounded-3xl border border-ink-800 bg-ink-900/70 p-8 backdrop-blur-xl sm:p-10">
          <div className="mb-7 flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-500/50 bg-gold-500/10 text-gold-400">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-cream-50">
              {mode === "signup" ? "Create Admin Account" : "Admin Login"}
            </h1>
            <p className="mt-2 text-sm text-cream-100/60">
              {mode === "signup"
                ? "This is a one-time signup. After you create the admin account, this signup slot closes permanently."
                : "Sign in to view and manage all bookings."}
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-sm font-medium text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-cream-100/85">
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-ink-700 bg-ink-850 py-3 pl-11 pr-4 text-sm text-cream-50 outline-none transition-colors placeholder:text-cream-100/40 focus:border-gold-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-cream-100/85">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400" />
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  className="w-full rounded-xl border border-ink-700 bg-ink-850 py-3 pl-11 pr-11 text-sm text-cream-50 outline-none transition-colors placeholder:text-cream-100/40 focus:border-gold-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-cream-100/50 transition-colors hover:text-gold-400"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-base font-semibold text-ink-950 shadow-lg shadow-gold-500/25 transition-all hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  {mode === "signup" ? "Creating account…" : "Signing in…"}
                </>
              ) : mode === "signup" ? (
                <>
                  <UserPlus className="h-5 w-5" />
                  Create Admin Account
                </>
              ) : (
                <>
                  <LogIn className="h-5 w-5" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-cream-100/45">
            {mode === "signup"
              ? "After creation, only login will be available."
              : "Access is restricted to the admin account holder."}
          </p>

          {mode === "signup" && (
            <p className="mt-4 text-center text-sm text-cream-100/50">
              Already created your admin account?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-semibold text-gold-400 underline-offset-4 transition-colors hover:underline"
              >
                Go to Admin Login
              </button>
            </p>
          )}
          {mode === "login" && (
            <p className="mt-4 text-center text-sm text-cream-100/50">
              Need to create the admin account?{" "}
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="font-semibold text-gold-400 underline-offset-4 transition-colors hover:underline"
              >
                Create Admin Account
              </button>
            </p>
          )}
        </div>

        <Link
          href="/"
          className="mt-6 text-sm text-cream-100/50 transition-colors hover:text-gold-400"
        >
          ← Back to website
        </Link>
      </div>
    </div>
  );
}

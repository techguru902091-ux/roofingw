"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Search,
  CalendarClock,
  Mail,
  Phone,
  MapPin,
  Building2,
  Inbox,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const TOKEN_KEY = "alpha_admin_token";

interface Booking {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  address: string;
  city: string;
  details: string | null;
  created_at: string;
}

interface Props {
  email: string;
  bookings: Booking[];
  token: string;
}

export default function AdminDashboardView({ email, bookings, token }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Store the token in localStorage for any future client-side navigations.
  useEffect(() => {
    localStorage.setItem(TOKEN_KEY, token);
  }, [token]);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` },
      });
      localStorage.removeItem(TOKEN_KEY);
      router.replace("/admin/login");
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      router.replace("/admin/login");
    }
  };

  // Client-side search/filter across the booking fields.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter((b) =>
      [b.full_name, b.email, b.phone, b.service, b.address, b.city]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(q))
    );
  }, [bookings, query]);

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString("en-CA", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <div className="min-h-screen bg-ink-950 noise">
      {/* Header bar */}
      <header className="sticky top-0 z-30 border-b border-ink-800 bg-ink-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Logo className="h-8 w-8" />
            <div>
              <p className="font-display text-sm font-semibold text-cream-50">
                Alpha Roofing Canada
              </p>
              <p className="text-xs text-cream-100/50">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-cream-100/60 sm:inline">
              {email}
            </span>
            <button
              onClick={handleLogout}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-4 py-2 text-sm font-medium text-cream-100 transition-colors hover:border-red-500 hover:text-red-400"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogOut className="h-4 w-4" />
              )}
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Stats summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <p className="text-sm text-cream-100/50">Total Bookings</p>
            <p className="mt-1 font-display text-3xl font-semibold text-gold-gradient">
              {bookings.length}
            </p>
          </div>
          <div className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <p className="text-sm text-cream-100/50">Filtered Results</p>
            <p className="mt-1 font-display text-3xl font-semibold text-cream-50">
              {filtered.length}
            </p>
          </div>
          <div className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5">
            <p className="text-sm text-cream-100/50">Latest Submission</p>
            <p className="mt-1 truncate font-display text-base font-semibold text-cream-50">
              {bookings[0]?.full_name || "—"}
            </p>
          </div>
        </div>

        {/* Search + error */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="font-display text-2xl font-semibold text-cream-50">
            All Bookings
          </h1>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cream-100/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, phone…"
              className="w-full rounded-xl border border-ink-700 bg-ink-900/60 py-2.5 pl-11 pr-4 text-sm text-cream-50 outline-none transition-colors placeholder:text-cream-100/40 focus:border-gold-500"
            />
          </div>
        </div>

        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-500/10 px-5 py-4 text-sm text-red-400">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Bookings list */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-ink-800 bg-ink-900/40 py-20 text-center">
            <Inbox className="mb-4 h-12 w-12 text-cream-100/30" />
            <p className="font-display text-lg font-medium text-cream-100/70">
              {bookings.length === 0
                ? "No bookings yet"
                : "No bookings match your search"}
            </p>
            <p className="mt-1 text-sm text-cream-100/45">
              {bookings.length === 0
                ? "Bookings submitted on the website will appear here."
                : "Try a different search term."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-2xl border border-ink-800 md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-ink-800 bg-ink-900/60 text-xs uppercase tracking-wider text-cream-100/50">
                  <tr>
                    <th className="px-5 py-4 font-medium">Customer</th>
                    <th className="px-5 py-4 font-medium">Contact</th>
                    <th className="px-5 py-4 font-medium">Service</th>
                    <th className="px-5 py-4 font-medium">Appointment</th>
                    <th className="px-5 py-4 font-medium">Location</th>
                    <th className="px-5 py-4 font-medium">Received</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b) => (
                    <tr
                      key={b.id}
                      className="border-b border-ink-800/60 transition-colors hover:bg-ink-900/40"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-cream-50">
                          {b.full_name}
                        </p>
                        {b.details && (
                          <p className="mt-1 line-clamp-2 text-xs text-cream-100/45">
                            {b.details}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <p className="flex items-center gap-2 text-cream-100/80">
                          <Mail className="h-3.5 w-3.5 text-gold-400/70" />
                          {b.email}
                        </p>
                        <p className="mt-1 flex items-center gap-2 text-cream-100/60">
                          <Phone className="h-3.5 w-3.5 text-gold-400/70" />
                          {b.phone}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-ink-700 bg-ink-850 px-2.5 py-1 text-xs font-medium text-gold-400">
                          <Building2 className="h-3 w-3" />
                          {b.service}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-cream-50">{b.date}</p>
                        <p className="text-xs text-cream-100/50">{b.time}</p>
                      </td>
                      <td className="px-5 py-4 text-cream-100/70">
                        <p className="flex items-start gap-2">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400/70" />
                          {b.address}, {b.city}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-xs text-cream-100/50">
                        {formatDate(b.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="space-y-4 md:hidden">
              {filtered.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display font-semibold text-cream-50">
                        {b.full_name}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 rounded-lg border border-ink-700 bg-ink-850 px-2 py-0.5 text-xs text-gold-400">
                        <Building2 className="h-3 w-3" />
                        {b.service}
                      </span>
                    </div>
                    <span className="text-xs text-cream-100/40">
                      {formatDate(b.created_at)}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2 text-sm text-cream-100/70">
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gold-400/70" /> {b.email}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gold-400/70" /> {b.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <CalendarClock className="h-4 w-4 text-gold-400/70" />
                      {b.date} · {b.time}
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400/70" />
                      {b.address}, {b.city}
                    </p>
                    {b.details && (
                      <p className="pt-1 text-xs text-cream-100/50">
                        {b.details}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

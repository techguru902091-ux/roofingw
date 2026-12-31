"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarClock,
  Clock,
  MapPin,
  Mail,
  Phone,
  User,
  Loader2,
  PartyPopper,
  ShieldCheck,
} from "lucide-react";
import { SERVICES, formatPrice } from "@/data/services";
import BlurText from "./ui/BlurText";
import ScrollReveal from "./ui/ScrollReveal";

const TIME_SLOTS = [
  "08:00 AM",
  "09:30 AM",
  "11:00 AM",
  "01:00 PM",
  "02:30 PM",
  "04:00 PM",
];

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
  address?: string;
}

interface ConfirmedBooking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  address: string;
  city: string;
  details: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

// Fixed offsets from build time — stable values, safe for prerendering.
function offsetDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
const TODAY = offsetDate(1);
const MAX_DATE = offsetDate(90);

function formatLongDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BookingForm() {
  const [step, setStep] = useState<"form" | "done">("form");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    address: "",
    city: "Markham",
    details: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});

  const today = TODAY;
  const maxDate = MAX_DATE;

  const selectedService = SERVICES.find((s) => s.id === values.service);

  const set = (key: keyof typeof values, v: string) => {
    setValues((prev) => ({ ...prev, [key]: v }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: FieldErrors = {};
    if (!values.fullName.trim()) next.fullName = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "Enter a valid email address.";
    const phoneDigits = values.phone.replace(/[^\d]/g, "");
    if (!values.phone.trim()) next.phone = "Please enter your phone number.";
    else if (phoneDigits.length < 10)
      next.phone = "Enter a valid 10-digit phone number.";
    if (!values.service) next.service = "Select a service.";
    if (!values.date) next.date = "Pick a preferred date.";
    if (!values.time) next.time = "Pick a preferred time.";
    if (!values.address.trim()) next.address = "Where is the roof?";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const [submitError, setSubmitError] = useState<string>("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      // Surface server-side errors (e.g. Supabase not ready) instead of
      // falsely confirming.
      if (!res.ok || data?.error) {
        throw new Error(
          data?.hint
            ? `${data.error} ${data.hint}`
            : data?.error || "Something went wrong. Please try again."
        );
      }

      const bookingId =
        data?.booking?.id ?? `AR-${Date.now().toString(36).toUpperCase()}`;
      setConfirmed({
        id: bookingId,
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        service: selectedService?.name ?? values.service,
        date: values.date,
        time: values.time,
        address: values.address,
        city: values.city,
        details: values.details,
      });
      setStep("done");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep("form");
    setConfirmed(null);
    setSubmitError("");
    setValues({
      fullName: "",
      email: "",
      phone: "",
      service: "",
      date: "",
      time: "",
      address: "",
      city: "Markham",
      details: "",
    });
    setErrors({});
  };

  return (
    <section
      id="book"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900/40 to-ink-950" />
        <div className="absolute inset-0 dot-grid opacity-40" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Book Your Appointment
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-cream-50 sm:text-5xl">
            <BlurText text="Book your free roof inspection." />
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream-100/70">
            Pick a service, choose a time that suits you, and leave the rest to
            us. We&apos;ll confirm by email within a few hours — same-day for
            emergency requests.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-3xl border border-ink-800 bg-ink-900/60 p-7 backdrop-blur sm:p-9">
            <AnimatePresence mode="wait">
              {step === "form" ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.4, ease }}
                  className="space-y-8"
                >
                  {/* Service */}
                  <Field
                    icon={CalendarClock}
                    label="1. Which service do you need?"
                    error={errors.service}
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      {SERVICES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => set("service", s.id)}
                          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                            values.service === s.id
                              ? "border-gold-500/70 bg-gold-500/[0.07]"
                              : "border-ink-700 bg-ink-850 hover:border-ink-500"
                          }`}
                        >
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                              values.service === s.id
                                ? "border-gold-500 bg-gold-500/10 text-gold-400"
                                : "border-ink-700 bg-ink-900 text-cream-100/70"
                            }`}
                          >
                            <s.icon className="h-5 w-5" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-cream-50">
                              {s.name}
                            </span>
                            <span className="block text-xs text-cream-100/55">
                              From {formatPrice(s.priceFrom)}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </Field>

                  {/* Date & time */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field icon={CalendarClock} label="2. Preferred date" error={errors.date}>
                      <input
                        type="date"
                        value={values.date}
                        min={today || undefined}
                        max={maxDate || undefined}
                        onChange={(e) => set("date", e.target.value)}
                        className={inputClass(errors.date)}
                      />
                    </Field>
                    <Field icon={Clock} label="3. Preferred time" error={errors.time}>
                      <div className="grid grid-cols-3 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => set("time", slot)}
                            className={`rounded-xl border py-2.5 text-sm font-medium transition-all ${
                              values.time === slot
                                ? "border-gold-500/70 bg-gold-500/10 text-gold-400"
                                : "border-ink-700 bg-ink-850 text-cream-100/70 hover:border-ink-500"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </Field>
                  </div>

                  {/* Contact details */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field icon={User} label="Full name" error={errors.fullName}>
                      <input
                        type="text"
                        value={values.fullName}
                        onChange={(e) => set("fullName", e.target.value)}
                        placeholder="e.g. Alan Vincent"
                        autoComplete="name"
                        className={inputClass(errors.fullName)}
                      />
                    </Field>
                    <Field icon={Phone} label="Phone number" error={errors.phone}>
                      <input
                        type="tel"
                        value={values.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        placeholder="e.g. (905) 555-0199"
                        autoComplete="tel"
                        className={inputClass(errors.phone)}
                      />
                    </Field>
                    <Field icon={Mail} label="Email address" error={errors.email}>
                      <input
                        type="email"
                        value={values.email}
                        onChange={(e) => set("email", e.target.value)}
                        placeholder="e.g. you@email.com"
                        autoComplete="email"
                        className={inputClass(errors.email)}
                      />
                    </Field>
                    <Field icon={MapPin} label="Roof location (address)" error={errors.address}>
                      <input
                        type="text"
                        value={values.address}
                        onChange={(e) => set("address", e.target.value)}
                        placeholder="Full home address in Markham / GTA"
                        className={inputClass(errors.address)}
                      />
                    </Field>
                  </div>

                  {/* Details */}
                  <Field icon={ShieldCheck} label="Anything else we should know?">
                    <textarea
                      value={values.details}
                      onChange={(e) => set("details", e.target.value)}
                      placeholder="Roof age, leak location, photos available, insurance claim, budget…"
                      rows={3}
                      className={`${inputClass()} resize-none`}
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-base font-semibold text-ink-950 shadow-xl shadow-gold-500/25 transition-all hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Booking appointment…
                      </>
                    ) : (
                      <>Confirm Appointment</>
                    )}
                  </button>
                  {submitError && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-sm font-medium text-red-400"
                      role="alert"
                    >
                      {submitError}
                    </motion.p>
                  )}
                  <p className="text-center text-xs text-cream-100/45">
                    Free inspection · No obligation · Your details stay private
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease }}
                  className="flex min-h-[32rem] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: "spring", stiffness: 160, damping: 12 }}
                    className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-gold-500/50 bg-gold-500/10"
                  >
                    <PartyPopper className="h-10 w-10 text-gold-400" />
                  </motion.div>
                  <h3 className="font-display text-3xl font-semibold text-cream-50">
                    Appointment Confirmed!
                  </h3>
                  <p className="mt-3 max-w-md text-cream-100/70">
                    Thanks, {confirmed?.fullName.split(" ")[0]} — your request
                    is in. A confirmation is on its way to{" "}
                    <span className="font-semibold text-gold-400">
                      {confirmed?.email}
                    </span>
                    .
                  </p>

                  {confirmed && (
                    <div className="mt-8 w-full max-w-sm space-y-3 rounded-2xl border border-ink-700 bg-ink-850 p-6 text-left">
                      <Row label="Booking ID" value={confirmed.id} />
                      <Row
                        label="Service"
                        value={confirmed.service}
                      />
                      <Row
                        label="When"
                        value={`${formatLongDate(confirmed.date)} · ${confirmed.time}`}
                      />
                      <Row
                        label="Location"
                        value={`${confirmed.address}, ${confirmed.city}`}
                      />
                      <Row
                        label="Contact"
                        value={`${confirmed.phone} · ${confirmed.email}`}
                      />
                    </div>
                  )}

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="tel:+18772713445"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-700 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:border-gold-500 hover:text-gold-400"
                    >
                      <Phone className="h-4 w-4" />
                      Call 1-877-271-3445
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-800 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-ink-700"
                    >
                      Book another
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary panel */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-ink-800 bg-ink-900/60">
              <div className="h-40 bg-cover bg-center bg-gradient-to-br from-gold-700/30 to-ink-950 p-6">
                <div className="flex h-full flex-col justify-end">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                    Your summary
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-cream-50">
                    {selectedService ? selectedService.name : "Not selected yet"}
                  </p>
                </div>
              </div>
              <div className="space-y-4 p-7">
                <SummaryRow
                  label="Pricing"
                  value={
                    selectedService
                      ? `From ${formatPrice(selectedService.priceFrom)} · ${selectedService.priceNote}`
                      : "Transparent fixed quotes"
                  }
                />
                <SummaryRow label="Inspection" value="Free · drone-assisted" />
                <SummaryRow
                  label="Quote delivered"
                  value="Within 24 hours"
                />
                <SummaryRow
                  label="Emergency"
                  value="24/7 · fast priority response"
                />
                <div className="rounded-2xl border border-gold-500/30 bg-gold-500/[0.06] p-4">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-cream-100/80">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    No pressure, no obligation. Your booking is confirmed for
                    the date and time you pick — we handle all permits and
                    paperwork, fully WSIB compliant.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-xl border bg-ink-850 px-4 py-3 text-sm text-cream-50 outline-none transition-colors placeholder:text-cream-100/40 ${
    error
      ? "border-red-500/60 focus:border-red-500"
      : "border-ink-700 focus:border-gold-500"
  }`;
}

function Field({
  icon: Icon,
  label,
  error,
  children,
}: {
  icon: React.ElementType;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2.5 flex items-center gap-2 text-sm font-medium text-cream-100/85">
        <Icon className="h-4 w-4 text-gold-400" />
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-2 text-xs font-medium text-red-400">{error}</p>
      )}
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-ink-800 pb-3 last:border-b-0">
      <span className="text-sm text-cream-100/55">{label}</span>
      <span className="text-right text-sm font-medium text-cream-100/90">
        {value}
      </span>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="shrink-0 text-sm text-cream-100/55">{label}</span>
      <span className="text-right text-sm font-medium text-cream-100/90">
        {value}
      </span>
    </div>
  );
}

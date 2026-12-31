import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Star,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "./ui/Logo";

const SERVICE_LINKS = [
  "Metal Roofing",
  "Shingle Roofing",
  "Flat Roof",
  "Roof Replacement",
  "Roof Repair",
  "Siding & Cladding",
  "Free Inspection",
  "Emergency Repair",
];

const AREAS = [
  "Markham",
  "Toronto",
  "Scarborough",
  "North York",
  "Vaughan",
  "Brampton",
  "Ajax",
  "Pickering",
];

const InstagramIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
  </svg>
);

const LinkedinIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm6.5 1.7h.01c.6-1 2-1.7 3.3-1.7s2.7.7 3.3 1.7h.01v.01c-.7-1.2-2-2.1-3.5-2.1s-2.9 1-3.5 2.1v-.01zM17 9h3.5v1.7h.05c.5-1 1.7-1.9 3.2-1.9 2.9 0 3.9 1.9 3.9 4.3V21H17V9z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink-800 bg-ink-950 pt-20">
      <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Logo className="h-9 w-9" />
              <span className="font-display text-xl font-semibold tracking-tight">
                Alpha<span className="text-gold-gradient">Roofing</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-100/60">
              Alpha Roofing Canada — Markham&apos;s trusted metal &amp; shingle
              roofers since 2000. Proudly Canadian, fully WSIB compliant, and
              committed to doing it once, doing it right.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-gold-400 text-gold-400"
                  />
                ))}
              </div>
              <span className="text-sm text-cream-100/70">
                4.6 · 154 reviews
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cream-100/90">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s}>
                  <Link
                    href="/#services"
                    className="text-sm text-cream-100/60 transition-colors hover:text-gold-400"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cream-100/90">
              Service Areas
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {AREAS.map((area) => (
                <li key={area}>
                  <Link
                    href="/#book"
                    className="text-sm text-cream-100/60 transition-colors hover:text-gold-400"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cream-100/90">
              Get In Touch
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href="tel:+18772713445"
                  className="flex items-center gap-3 text-sm text-cream-100/70 transition-colors hover:text-gold-400"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink-700 bg-ink-900">
                    <Phone className="h-4 w-4 text-gold-400" />
                  </span>
                  1-877-271-3445
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@alpharoofingcanada.com"
                  className="flex items-center gap-3 text-sm text-cream-100/70 transition-colors hover:text-gold-400"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink-700 bg-ink-900">
                    <Mail className="h-4 w-4 text-gold-400" />
                  </span>
                  info@alpharoofingcanada.com
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 text-sm text-cream-100/70">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ink-700 bg-ink-900">
                    <MapPin className="h-4 w-4 text-gold-400" />
                  </span>
                  400 Bentley St, Unit 10<br />
                  Markham, ON L3R 8H6
                </span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-ink-800 bg-ink-900/60 px-4 py-3 text-xs text-cream-100/60">
              <ShieldCheck className="h-4 w-4 text-gold-400" />
              Fully WSIB compliant · Fully insured · Lifetime workmanship warranty
            </div>

            <div className="mt-5 flex gap-3">
              {[InstagramIcon, FacebookIcon, LinkedinIcon].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Follow Alpha Roofing Canada on social media"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink-700 bg-ink-900 text-cream-100/70 transition-colors hover:border-gold-500 hover:text-gold-400"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-8 text-xs text-cream-100/45 sm:flex-row">
          <p>© 2026 Alpha Roofing Canada. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Markham, ON · Serving the Greater Toronto Area · Licensed roofing contractor</p>
            <a
              href="/admin"
              className="font-medium text-cream-100/60 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

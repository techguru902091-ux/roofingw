"use client";

import Link from "next/link";
import { ArrowUpRight, Phone, Siren } from "lucide-react";
import ScrollReveal from "./ui/ScrollReveal";

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-b border-ink-800 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-700/25 via-gold-500/8 to-ink-950" />
        <div className="absolute inset-0 dot-grid opacity-50" />
      </div>
      <ScrollReveal className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-cream-50 sm:text-5xl">
          Your roof deserves a
          <span className="text-gold-gradient"> job done right.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream-100/75">
          Get a free, no-obligation drone inspection and fixed quote within 24
          hours. We&apos;ll show you exactly what your roof needs — and what it
          doesn&apos;t.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/#book"
            className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-base font-semibold text-ink-950 shadow-xl shadow-gold-500/25 transition-all hover:bg-gold-400"
          >
            Book Your Free Quote
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href="tel:+18772713445"
            className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-950/60 px-8 py-4 text-base font-semibold text-cream-50 backdrop-blur transition-colors hover:border-gold-500 hover:text-gold-400"
          >
            <Phone className="h-5 w-5" />
            1-877-271-3445
          </a>
        </div>
        <p className="mt-6 inline-flex items-center gap-2 text-sm text-cream-100/60">
          <Siren className="h-4 w-4 text-gold-400" />
          24/7 emergency service · Same-day inspections · Fixed quotes
        </p>
      </ScrollReveal>
    </section>
  );
}

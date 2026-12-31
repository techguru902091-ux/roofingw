"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Check, Star } from "lucide-react";
import { SERVICES, formatPrice } from "@/data/services";
import TiltCard from "./ui/TiltCard";
import BlurText from "./ui/BlurText";
import ScrollReveal from "./ui/ScrollReveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-b border-ink-800 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-gold-500/8 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            What We Do
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-cream-50 sm:text-5xl">
            <BlurText text="Full-service roofing, done right." />
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream-100/70">
            From same-week leak repairs to full tear-off replacements, every
            job is backed by a lifetime workmanship warranty and an honest,
            fixed price — never an estimate that creeps upward.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <TiltCard
              key={service.id}
              className="group/card h-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease }}
                className={`relative flex h-full flex-col rounded-3xl border p-7 transition-colors duration-300 ${
                  service.popular
                    ? "border-gold-500/60 bg-gradient-to-b from-gold-500/[0.06] to-ink-900"
                    : "border-ink-800 bg-ink-900/60 hover:border-ink-600"
                }`}
              >
                {service.popular && (
                  <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-400">
                    <Star className="h-3 w-3 fill-gold-400" />
                    Popular
                  </span>
                )}

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-ink-700 bg-ink-800 text-gold-400">
                  <service.icon className="h-7 w-7" />
                </div>

                <h3 className="font-display text-xl font-semibold text-cream-50">
                  {service.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream-100/65">
                  {service.description}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {service.features.slice(0, 3).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-cream-100/80"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-ink-800 pt-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream-100/50">
                        From
                      </p>
                      <p className="font-display text-2xl font-semibold text-gold-gradient">
                        {formatPrice(service.priceFrom)}
                      </p>
                      <p className="mt-0.5 text-xs text-cream-100/50">
                        {service.priceNote} · {service.duration}
                      </p>
                    </div>
                    <Link
                      href="/#book"
                      aria-label={`Book ${service.name}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-700 text-cream-100 transition-all duration-300 group-hover/card:border-gold-500 group-hover/card:bg-gold-500 group-hover/card:text-ink-950"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  DollarSign,
  Users,
  CalendarClock,
  Siren,
  Drone,
  type LucideIcon,
} from "lucide-react";
import BlurText from "./ui/BlurText";
import ScrollReveal from "./ui/ScrollReveal";

const REASONS: {
  icon: LucideIcon;
  title: string;
  text: string;
}[] = [
  {
    icon: ShieldCheck,
    title: "Fully WSIB Compliant & Insured",
    text: "Every team member undergoes mandatory safety and workshop-style training. We're fully WSIB compliant and insured, so your home and your peace of mind are protected on every job.",
  },
  {
    icon: DollarSign,
    title: "Fixed Prices, Never Surprises",
    text: "The quote you approve is the price you pay. No hidden upcharges, no drifting estimates — a clear, fixed scope in writing before work begins.",
  },
  {
    icon: Drone,
    title: "Drone-Powered Inspections",
    text: "We use drone imagery to see your roof from every angle. You get the same photos we use to diagnose and quote — full transparency, no guesswork.",
  },
  {
    icon: CalendarClock,
    title: "On Time, On Schedule",
    text: "Large, efficient crews get roofs done fast — many metal installations finish in a single day. We respect your schedule and show up when we say we will.",
  },
  {
    icon: Siren,
    title: "24/7 Emergency Response",
    text: "A leak doesn't wait for business hours. We offer 24/7 emergency roofing across the GTA, responding fast with tarping and repairs to stop damage immediately.",
  },
  {
    icon: Users,
    title: "Proudly Canadian, Trained Crew",
    text: "A skilled, trained crew that treats every roof like their own. Metal, shingle or flat — we recommend the right solution for your home and Canadian weather.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden border-b border-ink-800 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -left-40 bottom-1/4 h-96 w-96 rounded-full bg-gold-700/8 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <ScrollReveal className="relative">
          <div className="overflow-hidden rounded-3xl border border-ink-700">
            <Image
              src="/images/roofing-contractor-installing-asphalt-sh-1.jpg"
              alt="Alpha Roofing Canada crew installing roofing on a Markham home"
              width={620}
              height={720}
              sizes="(max-width: 1024px) 100vw, 620px"
              className="h-96 w-full object-cover sm:h-[26rem]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 w-56 rounded-2xl border border-ink-700 bg-ink-900/95 p-5 shadow-2xl shadow-black/50 backdrop-blur lg:-right-8">
            <div className="font-display text-3xl font-semibold text-gold-gradient">
              4.6★
            </div>
            <p className="mt-1 text-sm text-cream-100/70">
              154 Google reviews across Markham &amp; the GTA
            </p>
          </div>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Why Homeowners Choose Us
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-cream-50 sm:text-5xl">
              <BlurText text="A roofer you can actually trust." />
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-cream-100/70">
              Anyone can swing a hammer. What separates Alpha Roofing is the
              way we run the business — honest assessments, fixed pricing,
              trained craft, and a warranty that actually means something.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {REASONS.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-ink-800 bg-ink-900/50 p-5 transition-colors hover:border-ink-600"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-ink-700 bg-ink-800 text-gold-400">
                  <reason.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-semibold text-cream-50">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-100/65">
                  {reason.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  Star,
  ShieldCheck,
  ArrowUpRight,
  Siren,
} from "lucide-react";
import SplitText from "./ui/SplitText";
import Magnet from "./ui/Magnet";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden noise min-h-screen pt-28 pb-20"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/hero-roof.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/90 via-ink-950/85 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/40 to-transparent" />
        <div className="absolute inset-0 dot-grid opacity-60" />
      </div>

      {/* Animated gold glows */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-gold-700/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-28 pt-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-16">
        {/* Left — copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/70 px-4 py-2 text-sm text-cream-100/90 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-500" />
            </span>
            Markham&apos;s metal &amp; shingle roofing experts — fully WSIB compliant
          </motion.div>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-cream-50 sm:text-6xl lg:text-7xl">
            <SplitText text="Do It Once." />
            <br />
            <SplitText text="Do It Right." delay={0.15} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-cream-100/75"
          >
            Alpha Roofing Canada builds metal and shingle roofs across Markham
            &amp; the GTA that shrug off Canadian winters. Free drone inspections,
            fixed quotes, and a crew that shows up on time — every time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnet>
              <Link
                href="/#book"
                className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-base font-semibold text-ink-950 shadow-xl shadow-gold-500/20 transition-all hover:bg-gold-400 hover:shadow-gold-500/40"
              >
                Get a Free Quote
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnet>
            <a
              href="tel:+18772713445"
              className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-7 py-3.5 text-base font-semibold text-cream-50 backdrop-blur transition-colors hover:border-gold-500 hover:text-gold-400"
            >
              <Phone className="h-5 w-5" />
              1-877-271-3445
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.85, ease }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-cream-100/70"
          >
            <span className="inline-flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              4.6/5 · 154 Google reviews
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-400" />
              Fully WSIB compliant &amp; insured
            </span>
            <span className="inline-flex items-center gap-2">
              <Siren className="h-4 w-4 text-gold-400" />
              24/7 emergency service
            </span>
          </motion.div>
        </div>

        {/* Right — premium image card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="relative hidden lg:block"
        >
          <div className="relative animate-float">
            <div className="overflow-hidden rounded-3xl border border-ink-700 shadow-2xl shadow-black/60">
              <Image
                src="/images/crew-metal-roof.jpg"
                alt="Alpha Roofing Canada crew installing a metal roof on a Markham home"
                width={640}
                height={720}
                sizes="(max-width: 1024px) 100vw, 640px"
                className="h-[72vh] max-h-[620px] w-full object-cover"
                priority
              />
            </div>

            {/* Floating review card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease }}
              className="absolute -bottom-8 -left-8 w-60 rounded-2xl border border-ink-700 bg-ink-900/90 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl"
            >
              <div className="mb-1 flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="text-sm font-semibold text-cream-50">
                “Roof looks beautiful — done right.”
              </p>
              <p className="mt-1 text-xs text-cream-100/60">
                Alan V. · Markham, ON
              </p>
            </motion.div>

            {/* Floating emergency badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.1, ease }}
              className="absolute -top-6 right-6 flex items-center gap-2 rounded-full bg-gold-500 px-4 py-3 text-sm font-bold text-ink-950 shadow-xl shadow-gold-500/30"
            >
              <Siren className="h-4 w-4" />
              24/7 Emergency
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

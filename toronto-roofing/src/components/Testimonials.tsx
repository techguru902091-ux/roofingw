"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import BlurText from "./ui/BlurText";
import ScrollReveal from "./ui/ScrollReveal";
import TiltCard from "./ui/TiltCard";

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-b border-ink-800 bg-ink-900/40 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Real Reviews
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-cream-50 sm:text-5xl">
            <BlurText text="GTA homeowners count on us." />
          </h2>
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-ink-700 bg-ink-900/60 px-5 py-2.5 text-sm text-cream-100/80">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-gold-400 text-gold-400"
                />
              ))}
            </div>
            4.6 / 5 — 154 reviews
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <TiltCard key={t.name} className="h-full">
              <motion.figure
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col rounded-3xl border border-ink-800 bg-ink-900/60 p-7"
              >
                <Quote className="mb-5 h-8 w-8 text-gold-500/50" />
                <div className="mb-4 flex">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-cream-100/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-ink-800 pt-5">
                  <p className="font-display font-semibold text-cream-50">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-sm text-cream-100/60">
                    {t.neighbourhood}, ON · {t.service}
                  </p>
                </figcaption>
              </motion.figure>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

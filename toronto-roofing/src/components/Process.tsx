"use client";

import { SearchCheck, FileText, Wrench, ShieldCheck } from "lucide-react";
import BlurText from "./ui/BlurText";
import ScrollReveal from "./ui/ScrollReveal";

const STEPS = [
  {
    n: "01",
    icon: SearchCheck,
    title: "Free Drone Inspection & Quote",
    text: "We inspect your roof with drone imagery from every angle, identify exactly what's needed, and deliver a fixed written quote within 24 hours — free, with zero pressure.",
  },
  {
    n: "02",
    icon: FileText,
    title: "Transparent Scope & Paperwork",
    text: "Materials, timeline, permits and warranty terms all written down clearly. You approve every detail before a single panel is laid or shingle is driven.",
  },
  {
    n: "03",
    icon: Wrench,
    title: "Expert Installation",
    text: "A trained, WSIB-compliant crew completes the job on schedule — many metal roofs are finished in a single day. Your roof is never left open overnight.",
  },
  {
    n: "04",
    icon: ShieldCheck,
    title: "Cleanup & Warranty",
    text: "We clean the site thoroughly, register your workmanship warranty, and stand behind every roof we install. Just a call away, anytime.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-ink-800 bg-ink-900/40 py-24 sm:py-32"
    >
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            How It Works
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-cream-50 sm:text-5xl">
            <BlurText text="Roofing made simple, start to finish." />
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <ScrollReveal
              key={step.n}
              delay={i * 0.12}
              className="relative"
            >
              {i < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute left-[3.25rem] top-8 hidden h-px w-[calc(100%-3.5rem)] bg-gradient-to-r from-gold-500/40 to-transparent lg:block"
                />
              )}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-ink-700 bg-ink-950 text-gold-400">
                <step.icon className="h-7 w-7" />
              </div>
              <span className="mt-6 font-display text-sm font-semibold text-gold-500">
                {step.n}
              </span>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-cream-50">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-100/65">
                {step.text}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { ShieldCheck, Star, Siren } from "lucide-react";
import CountUp from "./ui/CountUp";
import ScrollReveal from "./ui/ScrollReveal";

const STATS = [
  {
    value: 20,
    suffix: "+",
    label: "Years roofing the GTA",
    icon: ShieldCheck,
  },
  {
    value: 150,
    suffix: "+",
    label: "5-star Google reviews",
    icon: Star,
  },
  {
    value: 4.6,
    decimals: 1,
    label: "Average Google rating",
    icon: Star,
  },
  {
    value: 24,
    suffix: "/7",
    label: "Emergency service, always open",
    icon: Siren,
  },
];

export default function Stats() {
  return (
    <section className="relative border-b border-ink-800 bg-ink-950 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-ink-700 bg-ink-900">
                <stat.icon className="h-6 w-6 text-gold-400" />
              </div>
              <div className="font-display text-4xl font-semibold text-cream-50 sm:text-5xl">
                <CountUp
                  to={stat.value}
                  decimals={stat.decimals ?? 0}
                  suffix={stat.suffix ?? ""}
                />
              </div>
              <p className="mx-auto mt-3 max-w-[11rem] text-sm leading-relaxed text-cream-100/60">
                {stat.label}
              </p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

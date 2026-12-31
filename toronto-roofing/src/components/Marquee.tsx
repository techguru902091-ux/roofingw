"use client";

import { Triangle } from "lucide-react";

const ITEMS = [
  "Metal Roofing Specialists",
  "Fully WSIB Compliant",
  "Shingle & Flat Roof Pros",
  "Free Drone Inspections",
  "50-Year Metal Roof Lifespan",
  "24/7 Emergency Service",
  "Serving Markham & the GTA",
  "Fixed, No-Surprise Pricing",
];

export default function Marquee() {
  const items = [...ITEMS, ...ITEMS];
  return (
    <div className="relative border-y border-ink-800 bg-ink-900/50 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-sm font-medium tracking-wide text-cream-100/60"
            >
              <Triangle className="h-4 w-4 rotate-180 text-gold-500/80" />
              {item}
            </span>
          ))}
        </div>
        <div
          className="flex shrink-0 animate-marquee items-center gap-12 pr-12"
          aria-hidden="true"
        >
          {items.map((item, i) => (
            <span
              key={`b-${i}`}
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-sm font-medium tracking-wide text-cream-100/60"
            >
              <Triangle className="h-4 w-4 rotate-180 text-gold-500/80" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

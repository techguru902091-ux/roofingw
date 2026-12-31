"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight, Wrench } from "lucide-react";
import { Logo } from "./ui/Logo";

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Process", href: "/#process" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-ink-800/80 bg-ink-950/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Alpha Roofing Canada home">
          <Logo className="h-9 w-9" />
          <span className="font-display text-xl font-semibold tracking-tight">
            Alpha<span className="text-gold-gradient">Roofing</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-cream-100/80 transition-colors hover:bg-ink-800/60 hover:text-cream-50"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+18772713445"
            className="flex items-center gap-2 text-sm font-semibold text-cream-100 transition-colors hover:text-gold-400"
          >
            <Phone className="h-4 w-4" />
            1-877-271-3445
          </a>
          <Link
            href="/#book"
            className="group inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-lg shadow-gold-500/25 transition-all hover:bg-gold-400"
          >
            Free Quote
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full p-2.5 text-cream-50 transition-colors hover:bg-ink-800 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-ink-800 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-5 py-5 sm:px-8">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-cream-100 transition-colors hover:bg-ink-800"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+18772713445"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-4 py-3 text-base font-semibold text-cream-100"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                1-877-271-3445
              </a>
              <Link
                href="/#book"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3.5 text-base font-semibold text-ink-950"
              >
                <Wrench className="h-4 w-4" />
                Book Free Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

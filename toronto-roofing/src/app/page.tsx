import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import BookingForm from "@/components/BookingForm";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title:
    "Alpha Roofing Canada | Metal & Shingle Roofing in Markham, ON — Replacement, Repair & More",
  description:
    "Alpha Roofing Canada: Markham's metal & shingle roofing experts. Roof replacement, repair, flat roofs & siding across the GTA. Free drone inspections, 24/7 emergency service, fully WSIB compliant. Book a free quote today.",
  alternates: {
    canonical: "https://alpharoofingcanada.com/",
  },
  keywords: [
    "metal roofing Markham",
    "shingle roof Markham",
    "roof replacement Markham",
    "roof repair GTA",
    "flat roof Markham",
  ],
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Process />
        <WhyUs />
        <Testimonials />
        <BookingForm />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

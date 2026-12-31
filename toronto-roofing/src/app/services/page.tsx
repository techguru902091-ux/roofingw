import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Roofing Services in Markham, ON — Metal, Shingle, Flat & More",
  description:
    "Explore Alpha Roofing Canada's full range of roofing services in Markham & the GTA: metal roofing, shingle roofs, flat roofs, roof replacement, repair, siding, free drone inspections and 24/7 emergency service. Fixed prices, WSIB compliant.",
  alternates: {
    canonical: "https://alpharoofingcanada.com/services",
  },
};

const SERVICE_STRUCTURED = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Alpha Roofing Canada Services",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    description: s.description,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SERVICE_STRUCTURED),
          }}
        />
        <Services />
        <WhyUs />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

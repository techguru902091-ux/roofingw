import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Book Your Free Roof Inspection & Quote — Alpha Roofing Canada",
  description:
    "Book a free drone roof inspection with Alpha Roofing Canada in Markham & the GTA. Pick a service, choose a date and time, and get a fixed quote within 24 hours. No obligation, no pressure.",
  alternates: {
    canonical: "https://alpharoofingcanada.com/book",
  },
};

export default function BookPage() {
  return (
    <>
      <Navbar />
      <main>
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}

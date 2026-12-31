import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://alpharoofingcanada.com"),
  title: {
    default:
      "Alpha Roofing Canada | Metal & Shingle Roofing in Markham, ON",
    template: "%s | Alpha Roofing Canada",
  },
  description:
    "Alpha Roofing Canada: Markham's trusted metal roofing & shingle roof experts serving the GTA. Roof replacement, repair, flat roofs, siding, free drone inspections & 24/7 emergency service. Fully WSIB compliant. Get a free quote today.",
  keywords: [
    "metal roofing Markham",
    "shingle roof Markham",
    "roof replacement Markham",
    "roofing company Markham Ontario",
    "roof repair GTA",
    "flat roof installation",
    "siding contractor Markham",
    "emergency roof repair",
    "free roof inspection",
    "metal roof installers Toronto",
  ],
  alternates: {
    canonical: "https://alpharoofingcanada.com",
  },
  openGraph: {
    title: "Alpha Roofing Canada | Metal & Shingle Roofing in Markham, ON",
    description:
      "Markham's metal & shingle roofing experts serving the GTA. Roof replacement, repair, flat roofs & siding. Free drone inspections, 24/7 emergency service. Fully WSIB compliant.",
    type: "website",
    siteName: "Alpha Roofing Canada",
    locale: "en_CA",
    url: "https://alpharoofingcanada.com",
    images: [
      {
        url: "/images/hero-roof.jpg",
        width: 1600,
        height: 900,
        alt: "New metal roof installed on a home in Markham, Ontario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alpha Roofing Canada | Metal & Shingle Roofing in Markham, ON",
    description:
      "Markham's metal & shingle roofing experts. Free drone inspections, 24/7 emergency service, fully WSIB compliant.",
    images: ["/images/hero-roof.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  verification: {
    google: "your-google-site-verification-code",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: "Alpha Roofing Canada",
  description:
    "Markham, Ontario roofing contractor specialising in metal roofing, shingle roofs, flat roofs, roof repair, siding, free drone inspections and 24/7 emergency repair. Serving Markham, Toronto and the GTA.",
  image: "https://alpharoofingcanada.com/images/hero-roof.jpg",
  url: "https://alpharoofingcanada.com",
  telephone: "+1-877-271-3445",
  email: "info@alpharoofingcanada.com",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "400 Bentley St, Unit 10",
    addressLocality: "Markham",
    addressRegion: "ON",
    postalCode: "L3R 8H6",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.8302139,
    longitude: -79.3359061,
  },
  areaServed: [
    { "@type": "City", name: "Markham" },
    "Toronto",
    "Scarborough",
    "North York",
    "Vaughan",
    "Brampton",
    "Ajax",
    "Pickering",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "154",
  },
  serviceType: [
    "Metal Roofing",
    "Shingle Roofing",
    "Flat Roof",
    "Roof Replacement",
    "Roof Repair",
    "Siding",
    "Roof Inspection",
    "Emergency Roof Repair",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA">
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

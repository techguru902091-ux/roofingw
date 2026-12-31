export interface Testimonial {
  name: string;
  neighbourhood: string;
  service: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Alan Vincent",
    neighbourhood: "Markham",
    service: "Metal Roof Installation",
    quote:
      "I was hesitant about a metal roof installation in winter with snow around, but the team did a fantastic job. Javy was professional, efficient, and friendly throughout, and the roof looks beautiful and high-quality.",
    rating: 5,
  },
  {
    name: "Echo & Joselyn's Client",
    neighbourhood: "Scarborough",
    service: "Metal Roofing",
    quote:
      "Alpha Roofing knocked it out of the park with my new metal roof — the quality is unbeatable and it looks drastically better than all my neighbours' roofs. There was always someone on-site to take care of the job and answer my questions.",
    rating: 5,
  },
  {
    name: "Markham Homeowner",
    neighbourhood: "Markham",
    service: "Metal Roofing",
    quote:
      "Got my metal roof installed by Alpha Roofing Canada. My initial meeting was with Mr. Alan Tham and from start to finish the service and quality were exactly what was promised — fast, professional, and clean.",
    rating: 5,
  },
  {
    name: "GTA Homeowner",
    neighbourhood: "Greater Toronto Area",
    service: "Shingle Roof Replacement",
    quote:
      "Alpha Roofing did an amazing job replacing our old shingles. The crew arrived promptly at 8am and finished everything by around 6pm. A very nice installation — they also thoroughly cleaned the area afterward.",
    rating: 5,
  },
  {
    name: "A. Patel",
    neighbourhood: "Markham",
    service: "Metal Roofing",
    quote:
      "I was worried they gave me one of the lowest quotes for metal roofing, but they delivered on every aspect. Very fast and very professional — the service and pricing were above all other roofing companies.",
    rating: 5,
  },
  {
    name: "Satisfied Customer",
    neighbourhood: "Markham",
    service: "Roof Replacement",
    quote:
      "We are very happy with the service and quality of the product. Alpha installed the new roof within the 2-week timeframe that they quoted — I feel confident in my choice and highly recommend their services to others!",
    rating: 5,
  },
];

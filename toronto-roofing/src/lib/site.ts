/**
 * Site configuration — safe stub with Alpha Roofing Canada data.
 *
 * Provides site-wide constants used across pages: business info, fees,
 * payment options, and team members.
 */

export const SITE = {
  name: "Alpha Roofing Canada",
  tagline: "Do it once, do it right",
  phone: "1-877-271-3445",
  email: "info@alpharoofingcanada.com",
  address: "400 Bentley St Unit 10",
  city: "Markham",
  province: "ON",
  postalCode: "L3R 8H6",
  country: "Canada",
  rating: 4.6,
  reviewCount: 154,
  hours: "Mon–Fri 8:30 AM – 5:00 PM",
  closedWeekends: true,
  serviceAreas: ["Markham", "Toronto", "GTA", "Durham", "York"],
  website: "https://alpharoofingcanada.com",
} as const;

export const NEW_PATIENT_FEES = {
  consultation: "Free",
  estimate: "Free",
  inspection: "$0 — included with estimate",
};

export const PAYMENT = {
  methods: ["Cash", "Cheque", "Bank Transfer", "Credit Card"],
  deposit: "10% deposit to start",
  balance: "Balance due on completion",
  financing: "Flexible financing available",
};

export const TEAM = [
  {
    name: "Alpha Roofing Team",
    role: "Certified Roofing Professionals",
    bio: "Over 15 years of experience in metal and shingle roofing across the GTA.",
  },
];

export default { SITE, NEW_PATIENT_FEES, PAYMENT, TEAM };

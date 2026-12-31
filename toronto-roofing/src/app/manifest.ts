import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alpha Roofing Canada — Metal & Shingle Roofing Markham",
    short_name: "Alpha Roofing",
    description:
      "Markham's metal & shingle roofing experts. Free drone inspections, 24/7 emergency service, fully WSIB compliant.",
    start_url: "/",
    display: "standalone",
    background_color: "#07080a",
    theme_color: "#07080a",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

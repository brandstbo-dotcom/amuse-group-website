import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Amuse Group — Luxury Architectural Materials & Interiors",
    short_name: "Amuse Group",
    description:
      "Building Tomorrow's Luxury Today — Imported marble, modular wooden doors, bespoke kitchens, wardrobes, wooden flooring, signage, lighting & facades.",
    start_url: "/",
    display: "standalone",
    background_color: "#170e08",
    theme_color: "#d4a14b",
    icons: [
      {
        src: "/icon.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}

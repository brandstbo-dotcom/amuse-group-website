import type { MetadataRoute } from "next";
import { asset } from "@/lib/utils";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Amuse Group — Luxury Architectural Materials & Interiors",
    short_name: "Amuse Group",
    description:
      "Building Tomorrow's Luxury Today — Imported marble, modular wooden doors, bespoke kitchens, wardrobes, wooden flooring, signage, lighting & facades.",
    start_url: asset("/"),
    display: "standalone",
    background_color: "#f8f7f4",
    theme_color: "#f8f7f4",
    icons: [
      {
        src: asset("/icon.png"),
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}

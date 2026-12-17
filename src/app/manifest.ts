import type { MetadataRoute } from "next";
import { person } from "@/content/profile";
import { site } from "@/lib/site";
import { tokens } from "@/lib/tokens";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: person.shortName,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: tokens.light.paper,
    theme_color: tokens.light.paper,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Waymark — Ordered learning trails",
    short_name: "Waymark",
    description:
      "Ordered learning roadmaps with quick notes, time estimates, and local browser progress.",
    start_url: "/",
    display: "standalone",
    background_color: "#F2F5F1",
    theme_color: "#14342B",
    icons: [
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}

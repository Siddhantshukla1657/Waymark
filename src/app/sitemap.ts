import type { MetadataRoute } from "next";
import { getContentIndex } from "@/content/queries";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://waymark.local";
  const { roadmaps } = getContentIndex();

  const staticRoutes = ["/", "/roadmaps/", "/merge/", "/plans/", "/backup/", "/search/"].map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date("2026-12-16"),
    })
  );

  const roadmapRoutes = roadmaps.flatMap((rm) => [
    {
      url: `${baseUrl}/roadmaps/${rm.id}/`,
      lastModified: new Date(rm.lastReviewed),
    },
    ...rm.sections.map((ref) => ({
      url: `${baseUrl}/roadmaps/${rm.id}/${ref.sectionId}/`,
      lastModified: new Date(rm.lastReviewed),
    })),
  ]);

  return [...staticRoutes, ...roadmapRoutes];
}

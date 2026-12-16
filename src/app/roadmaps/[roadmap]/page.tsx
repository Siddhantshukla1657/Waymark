import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrailWorkspace } from "@/components/trail/TrailWorkspace";
import { getRoadmapOrderedSections } from "@/content/loader";
import { getContentIndex } from "@/content/queries";

export function generateStaticParams() {
  const { roadmaps } = getContentIndex();
  return roadmaps.map((r) => ({ roadmap: r.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ roadmap: string }>;
}): Promise<Metadata> {
  const { roadmap: roadmapId } = await params;
  const { roadmapsById } = getContentIndex();
  const rm = roadmapsById.get(roadmapId);
  if (!rm) return {};
  return {
    description: rm.description,
  };
}

export default async function RoadmapTrailPage({
  params,
}: {
  params: Promise<{ roadmap: string }>;
}) {
  const { roadmap: roadmapId } = await params;
  const { roadmapsById, sectionsById } = getContentIndex();
  const rm = roadmapsById.get(roadmapId);
  if (!rm) notFound();

  const ordered = getRoadmapOrderedSections(rm, sectionsById);

  return (
    <TrailWorkspace
      roadmapId={rm.id}
      roadmapTitle={rm.title}
      roadmapAudience={rm.audience}
      reviewedBy={rm.reviewedBy}
      tracks={rm.tracks}
      orderedSections={ordered}
    />
  );
}

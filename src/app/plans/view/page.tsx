import type { Metadata } from "next";
import { PlanTrailClient } from "@/components/plans/PlanTrailClient";
import type { SerializableRoadmapBundle } from "@/components/merge/MergeBuilderClient";
import { getRoadmapOrderedSections } from "@/content/loader";
import { getContentIndex } from "@/content/queries";

export const metadata: Metadata = {
  description: "Ordered trail for your saved or merged Waymark plan.",
};

export default function PlanViewPage() {
  const { roadmaps, sections, sectionsById } = getContentIndex();
  const bundles: SerializableRoadmapBundle[] = roadmaps.map((rm) => ({
    roadmap: rm,
    orderedSections: getRoadmapOrderedSections(rm, sectionsById),
  }));

  return <PlanTrailClient bundles={bundles} allSections={sections} />;
}

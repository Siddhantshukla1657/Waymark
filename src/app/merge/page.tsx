import type { Metadata } from "next";
import {
  MergeBuilderClient,
  type SerializableRoadmapBundle,
} from "@/components/merge/MergeBuilderClient";
import { getRoadmapOrderedSections } from "@/content/loader";
import { getContentIndex } from "@/content/queries";

export const metadata: Metadata = {
  description:
    "Combine two or more roadmaps into one ordered plan with shared sections deduplicated.",
};

export default function MergePage() {
  const { roadmaps, sections, sectionsById } = getContentIndex();
  const bundles: SerializableRoadmapBundle[] = roadmaps.map((rm) => ({
    roadmap: rm,
    orderedSections: getRoadmapOrderedSections(rm, sectionsById),
  }));

  return <MergeBuilderClient bundles={bundles} allSections={sections} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionDetailView } from "@/components/section/SectionDetailView";
import { TrailWorkspace } from "@/components/trail/TrailWorkspace";
import { getRoadmapOrderedSections } from "@/content/loader";
import { getContentIndex } from "@/content/queries";
import { getDirectUnlocks } from "@/engine/graph";

export function generateStaticParams() {
  const { roadmaps } = getContentIndex();
  const params: { roadmap: string; section: string }[] = [];
  for (const rm of roadmaps) {
    for (const ref of rm.sections) {
      params.push({ roadmap: rm.id, section: ref.sectionId });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ roadmap: string; section: string }>;
}): Promise<Metadata> {
  const { roadmap: roadmapId, section: sectionId } = await params;
  const { roadmapsById, sectionsById } = getContentIndex();
  const rm = roadmapsById.get(roadmapId);
  const sec = sectionsById.get(sectionId);
  if (!rm || !sec) return {};
  return {
    description: sec.summary,
  };
}

export default async function RoadmapSectionPage({
  params,
}: {
  params: Promise<{ roadmap: string; section: string }>;
}) {
  const { roadmap: roadmapId, section: sectionId } = await params;
  const { roadmapsById, sectionsById } = getContentIndex();
  const rm = roadmapsById.get(roadmapId);
  if (!rm) notFound();

  const orderedRefs = getRoadmapOrderedSections(rm, sectionsById);
  const ordered = orderedRefs.map((o) => o.section);
  const section = ordered.find((s) => s.id === sectionId);
  if (!section) notFound();

  const orderedIds = new Set(ordered.map((s) => s.id));
  const prerequisiteSections = section.prerequisites
    .filter((id) => orderedIds.has(id))
    .map((id) => ({
      id,
      title: sectionsById.get(id)?.title ?? id,
    }));

  const unlockSections = getDirectUnlocks(section.id, ordered).map((s) => ({
    id: s.id,
    title: s.title,
  }));

  const idx = ordered.findIndex((s) => s.id === section.id);
  const nextUpTitle = ordered[idx + 1]?.title ?? null;

  return (
    <TrailWorkspace
      roadmapId={rm.id}
      roadmapTitle={rm.title}
      roadmapAudience={rm.audience}
      reviewedBy={rm.reviewedBy}
      tracks={rm.tracks}
      orderedSections={orderedRefs}
      activeSectionId={section.id}
    >
      <SectionDetailView
        roadmapId={rm.id}
        roadmapTitle={rm.title}
        section={section}
        prerequisiteSections={prerequisiteSections}
        unlockSections={unlockSections}
        nextUpTitle={nextUpTitle}
      />
    </TrailWorkspace>
  );
}

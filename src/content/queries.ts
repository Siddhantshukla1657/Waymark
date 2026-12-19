import { PLANNED_ROADMAPS } from "./catalog";
import {
  getRoadmapOrderedSections,
  loadAllRoadmaps,
  loadAllSections,
} from "./loader";
import type { DirectoryRoadmapPreview } from "@/components/home/HomeDirectory";
import type { SearchIndexItem } from "@/components/search/SearchClient";
import type { Roadmap, Section } from "@/engine/types";

export interface LoadedContentIndex {
  sections: Section[];
  sectionsById: Map<string, Section>;
  roadmaps: Roadmap[];
  roadmapsById: Map<string, Roadmap>;
}

export function getContentIndex(): LoadedContentIndex {
  const sections = loadAllSections();
  const sectionsById = new Map(sections.map((s) => [s.id, s]));
  const roadmaps = loadAllRoadmaps();
  const roadmapsById = new Map(roadmaps.map((r) => [r.id, r]));
  return { sections, sectionsById, roadmaps, roadmapsById };
}

export function getSearchIndex(): {
  items: SearchIndexItem[];
  roadmaps: { id: string; title: string }[];
} {
  const { sections, roadmaps } = getContentIndex();
  const roadmapList = roadmaps.map((r) => ({ id: r.id, title: r.title }));
  const items: SearchIndexItem[] = sections.map((sec) => {
    const memberRoadmaps = roadmaps
      .filter((rm) => rm.sections.some((ref) => ref.sectionId === sec.id))
      .map((rm) => ({ id: rm.id, title: rm.title }));

    return {
      id: sec.id,
      title: sec.title,
      kind: sec.kind,
      stage: sec.stage,
      baseHours: sec.baseHours,
      summary: sec.summary,
      noteText: sec.quickNoteMarkdown.slice(0, 600),
      roadmaps: memberRoadmaps,
    };
  });
  return { items, roadmaps: roadmapList };
}

export function getDirectoryPreviews(): DirectoryRoadmapPreview[] {
  const { sectionsById, roadmapsById } = getContentIndex();

  return PLANNED_ROADMAPS.map((stub) => {
    const liveRoadmap = roadmapsById.get(stub.id);
    if (!liveRoadmap) {
      return {
        id: stub.id,
        title: stub.title,
        kind: stub.kind,
        audience: stub.audience,
        estimatedWeeksAt8h: stub.estimatedWeeksAt8h,
        live: false,
        totalHours: 0,
        sections: [],
      };
    }

    const orderedRefs = getRoadmapOrderedSections(liveRoadmap, sectionsById);
    const ordered = orderedRefs.map((o) => o.section);
    const sectionMeta = orderedRefs.map((o) => ({
      sectionId: o.section.id,
      orderHint: o.orderHint,
      minPath: o.minPath,
      trackId: o.trackId,
    }));
    const totalHours = ordered.reduce((sum, s) => sum + s.baseHours, 0);
    const weeksLow = Math.ceil((totalHours * 0.8) / 8);
    const weeksHigh = Math.ceil((totalHours * 1.4) / 8);

    return {
      id: liveRoadmap.id,
      title: liveRoadmap.title,
      kind: liveRoadmap.kind,
      audience: liveRoadmap.audience,
      estimatedWeeksAt8h: `${weeksLow}–${weeksHigh} wk`,
      live: true,
      totalHours,
      sections: ordered,
      sectionMeta,
    };
  });
}

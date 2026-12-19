import type { DirectoryRoadmapPreview } from "@/components/home/HomeDirectory";
import type { StoredPlan } from "@/storage/schema";
import { mergeRoadmaps, type MergeRoadmapInput } from "./merge";
import { computeNextUp } from "./next-up";
import { computePlanTimeline, type PlannerResult } from "./planner";
import type {
  NextUpResult,
  OrderedRoadmapSection,
  ProgressMap,
  Section,
} from "./types";

export interface PlanSummary {
  timeline: PlannerResult;
  nextUp: NextUpResult;
  doneCount: number;
  totalCount: number;
  pct: number;
  nextUpOriginRoadmapId: string | null;
}

export function toOrderedSections(
  preview: DirectoryRoadmapPreview
): OrderedRoadmapSection[] {
  const byId = new Map(preview.sections.map((s) => [s.id, s]));
  if (preview.sectionMeta && preview.sectionMeta.length > 0) {
    const out: OrderedRoadmapSection[] = [];
    for (const meta of preview.sectionMeta) {
      const sec = byId.get(meta.sectionId);
      if (!sec) continue;
      out.push({
        section: sec,
        orderHint: meta.orderHint,
        minPath: meta.minPath,
        trackId: meta.trackId,
        originRoadmaps: [preview.id],
      });
    }
    return out;
  }
  return preview.sections.map((s, idx) => ({
    section: s,
    orderHint: idx,
    minPath: true,
    originRoadmaps: [preview.id],
  }));
}

export function buildAllSectionsMap(
  roadmaps: readonly DirectoryRoadmapPreview[]
): Map<string, Section> {
  const map = new Map<string, Section>();
  for (const rm of roadmaps) {
    for (const sec of rm.sections) {
      if (!map.has(sec.id)) {
        map.set(sec.id, sec);
      }
    }
  }
  return map;
}

export function computeRoadmapSummary(
  preview: DirectoryRoadmapPreview,
  completed: ProgressMap,
  assumedKnown: ReadonlySet<string>,
  options?: {
    hoursPerWeek?: number;
    minPathOnly?: boolean;
    selectedTracks?: string[];
    deadline?: string;
  }
): PlanSummary {
  let ordered = toOrderedSections(preview);
  const selectedTracks = options?.selectedTracks;
  if (selectedTracks) {
    ordered = ordered.filter(
      (item) => !item.trackId || selectedTracks.includes(item.trackId)
    );
  }
  const timeline = computePlanTimeline({
    sections: ordered,
    completed,
    assumedKnown,
    hoursPerWeek: options?.hoursPerWeek ?? 8,
    minPathOnly: options?.minPathOnly ?? false,
    deadline: options?.deadline,
  });
  const nextUp = computeNextUp(
    timeline.includedSections.map((p) => p.section),
    completed,
    assumedKnown
  );
  const doneCount = timeline.includedSections.filter((s) =>
    Object.prototype.hasOwnProperty.call(completed, s.section.id)
  ).length;
  const totalCount = timeline.includedSections.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return {
    timeline,
    nextUp,
    doneCount,
    totalCount,
    pct,
    nextUpOriginRoadmapId: preview.id,
  };
}

export function computePlanSummary(
  plan: StoredPlan,
  roadmapById: ReadonlyMap<string, DirectoryRoadmapPreview>,
  allSectionsById: ReadonlyMap<string, Section>,
  completed: ProgressMap,
  assumedKnown: ReadonlySet<string>
): PlanSummary | null {
  const previews = plan.roadmapIds
    .map((id) => roadmapById.get(id))
    .filter((r): r is DirectoryRoadmapPreview => Boolean(r));
  if (previews.length === 0) return null;

  if (previews.length === 1) {
    const rm = previews[0];
    return computeRoadmapSummary(rm, completed, assumedKnown, {
      hoursPerWeek: plan.hoursPerWeek,
      minPathOnly: plan.minPathOnly,
      selectedTracks: plan.selectedTracks?.[rm.id],
      deadline: plan.deadline,
    });
  }

  const mergeInputs: MergeRoadmapInput[] = previews.map((rm) => ({
    roadmap: {
      id: rm.id,
      title: rm.title,
      kind: rm.kind,
      audience: rm.audience,
      description: "",
      reviewedBy: "",
      lastReviewed: "",
      sections: [],
    },
    orderedSections: toOrderedSections(rm),
  }));

  const merged = mergeRoadmaps({
    roadmaps: mergeInputs,
    weights: plan.weights,
    completed,
    assumedKnown,
    minPathByRoadmap: plan.minPathByRoadmap,
    selectedTracks: plan.selectedTracks,
    allSectionsById,
  });

  const timeline = computePlanTimeline({
    sections: merged.sections,
    completed,
    assumedKnown,
    hoursPerWeek: plan.hoursPerWeek,
    minPathOnly: plan.minPathOnly,
    deadline: plan.deadline,
  });
  const nextUp = computeNextUp(
    timeline.includedSections.map((p) => p.section),
    completed,
    assumedKnown
  );
  const doneCount = timeline.includedSections.filter((s) =>
    Object.prototype.hasOwnProperty.call(completed, s.section.id)
  ).length;
  const totalCount = timeline.includedSections.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  let nextUpOriginRoadmapId: string | null = plan.roadmapIds[0] ?? null;
  if (nextUp.primary) {
    const planned = timeline.includedSections.find(
      (s) => s.section.id === nextUp.primary!.id
    );
    if (planned && planned.originRoadmaps.length > 0) {
      nextUpOriginRoadmapId =
        plan.roadmapIds.find((rid) => planned.originRoadmaps.includes(rid)) ??
        planned.originRoadmaps[0];
    }
  }

  return {
    timeline,
    nextUp,
    doneCount,
    totalCount,
    pct,
    nextUpOriginRoadmapId,
  };
}

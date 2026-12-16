import type {
  OrderedRoadmapSection,
  ProgressMap,
  Roadmap,
  Section,
  Stage,
} from "./types";
import { getTransitivePrerequisites } from "./graph";

export interface MergeRoadmapInput {
  roadmap: Roadmap;
  orderedSections: OrderedRoadmapSection[];
}

export interface MergeInput {
  roadmaps: readonly MergeRoadmapInput[];
  weights: Record<string, number>;
  completed: ProgressMap;
  assumedKnown: ReadonlySet<string>;
  minPathByRoadmap?: Record<string, boolean>;
  selectedTracks?: Record<string, string[]>;
  allSectionsById: ReadonlyMap<string, Section>;
}

export interface MergedPlanResult {
  sections: OrderedRoadmapSection[];
  totalBaseHours: number;
  remainingHours: number;
  savedByOverlapHours: number;
  sharedSectionCount: number;
  originTitleById: Record<string, string>;
}

const STAGE_RANK: Record<Stage, number> = {
  foundations: 0,
  core: 1,
  depth: 2,
};

/**
 * Normalizes weights across selected roadmap IDs so positive weights sum to 100
 * (or equal split when all provided weights are 0/missing).
 */
export function normalizeWeights(
  roadmapIds: readonly string[],
  rawWeights: Record<string, number>
): Record<string, number> {
  if (roadmapIds.length === 0) return {};
  const total = roadmapIds.reduce(
    (sum, id) => sum + Math.max(0, rawWeights[id] ?? 0),
    0
  );
  const out: Record<string, number> = {};
  if (total <= 0) {
    const equal = 100 / roadmapIds.length;
    for (const id of roadmapIds) out[id] = equal;
    return out;
  }
  for (const id of roadmapIds) {
    out[id] = (Math.max(0, rawWeights[id] ?? 0) / total) * 100;
  }
  return out;
}

/**
 * Merges 2–5 roadmaps into a single deduplicated, prerequisite-valid,
 * stage-ordered, weighted-interleaved trail.
 *
 * Invariants guaranteed:
 * 1. Every included section appears exactly once.
 * 2. Every prerequisite appears before all its dependents.
 * 3. Order is independent of `roadmaps` array order when weights are equal.
 * 4. Changing `completed` / `assumedKnown` never alters section ordering.
 */
export function mergeRoadmaps(input: MergeInput): MergedPlanResult {
  const sortedInputs = [...input.roadmaps].sort((a, b) =>
    a.roadmap.id.localeCompare(b.roadmap.id)
  );
  const roadmapIds = sortedInputs.map((r) => r.roadmap.id);
  const weights = normalizeWeights(roadmapIds, input.weights);

  const originTitleById: Record<string, string> = {};
  for (const r of sortedInputs) {
    originTitleById[r.roadmap.id] = r.roadmap.title;
  }

  interface MergedEntry {
    section: Section;
    origins: Set<string>;
    orderHints: number[];
    minPath: boolean;
    requiredFor: Set<string>;
  }

  const entries = new Map<string, MergedEntry>();
  let individualSumHours = 0;

  for (const { roadmap, orderedSections } of sortedInputs) {
    const activeTracks = input.selectedTracks?.[roadmap.id];
    const useMinPath = input.minPathByRoadmap?.[roadmap.id] ?? false;

    // Filter by selected tracks if tracks exist and user selected specific ones
    let scoped = orderedSections.filter((item) => {
      if (!item.trackId) return true;
      if (!activeTracks) return true; // default include all if not narrowed
      return activeTracks.includes(item.trackId);
    });

    if (useMinPath) {
      const minIds = new Set(
        scoped.filter((s) => s.minPath).map((s) => s.section.id)
      );
      for (const item of scoped) {
        if (!item.minPath) continue;
        const prereqs = getTransitivePrerequisites(
          item.section.id,
          input.allSectionsById
        );
        for (const pid of prereqs) minIds.add(pid);
      }
      scoped = scoped.filter((s) => minIds.has(s.section.id));
    }

    for (const item of scoped) {
      individualSumHours += item.section.baseHours;
      const existing = entries.get(item.section.id);
      if (existing) {
        existing.origins.add(roadmap.id);
        existing.orderHints.push(item.orderHint);
        existing.minPath = existing.minPath || item.minPath;
      } else {
        entries.set(item.section.id, {
          section: item.section,
          origins: new Set([roadmap.id]),
          orderHints: [item.orderHint],
          minPath: item.minPath,
          requiredFor: new Set(),
        });
      }
    }
  }

  // Step 2: Pull in any transitive prerequisites missing from the union
  const initialIds = Array.from(entries.keys());
  for (const id of initialIds) {
    const prereqs = getTransitivePrerequisites(id, input.allSectionsById);
    const parentTitle = entries.get(id)?.section.title ?? id;
    for (const prereqId of prereqs) {
      const existing = entries.get(prereqId);
      if (existing) continue;
      const sec = input.allSectionsById.get(prereqId);
      if (!sec) continue;
      entries.set(prereqId, {
        section: sec,
        origins: new Set(),
        orderHints: [0],
        minPath: true,
        requiredFor: new Set([parentTitle]),
      });
    }
  }

  // Step 3: Build DAG in-degrees and dependents over the merged set
  const inDegree = new Map<string, number>();
  const dependents = new Map<string, string[]>();
  for (const id of entries.keys()) {
    inDegree.set(id, 0);
    dependents.set(id, []);
  }
  for (const [id, entry] of entries.entries()) {
    for (const prereqId of entry.section.prerequisites) {
      if (!entries.has(prereqId)) continue;
      inDegree.set(id, (inDegree.get(id) ?? 0) + 1);
      dependents.get(prereqId)!.push(id);
    }
  }

  const scheduledHours: Record<string, number> = {};
  for (const id of roadmapIds) scheduledHours[id] = 0;

  const ready: string[] = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) ready.push(id);
  }

  function scoreEntry(id: string): [number, number, number] {
    const entry = entries.get(id)!;
    const stageRank = STAGE_RANK[entry.section.stage];

    // Weighted interleave ratio (lower ratio means that roadmap is behind its weight target)
    let minRatio = Number.POSITIVE_INFINITY;
    for (const originId of entry.origins) {
      const w = weights[originId] ?? 0;
      if (w > 0) {
        const ratio = (scheduledHours[originId] ?? 0) / w;
        if (ratio < minRatio) minRatio = ratio;
      }
    }
    // Prerequisite-only nodes pulled in with 0 origins come first in their stage
    if (entry.origins.size === 0) {
      minRatio = -1;
    }

    const avgHint =
      entry.orderHints.reduce((a, b) => a + b, 0) /
      Math.max(1, entry.orderHints.length);

    return [stageRank, minRatio, avgHint];
  }

  function compareReady(aId: string, bId: string): number {
    const [sa, ra, ha] = scoreEntry(aId);
    const [sb, rb, hb] = scoreEntry(bId);
    if (sa !== sb) return sa - sb;
    if (Math.abs(ra - rb) > 1e-9) return ra - rb;
    if (Math.abs(ha - hb) > 1e-9) return ha - hb;
    return aId.localeCompare(bId);
  }

  const ordered: OrderedRoadmapSection[] = [];
  while (ready.length > 0) {
    ready.sort(compareReady);
    const nextId = ready.shift()!;
    const entry = entries.get(nextId)!;

    for (const originId of entry.origins) {
      scheduledHours[originId] =
        (scheduledHours[originId] ?? 0) + entry.section.baseHours;
    }

    ordered.push({
      section: entry.section,
      orderHint: Math.min(...entry.orderHints),
      minPath: entry.minPath,
      originRoadmaps: Array.from(entry.origins).sort(),
      requiredFor:
        entry.requiredFor.size > 0
          ? Array.from(entry.requiredFor).sort()
          : undefined,
    });

    for (const depId of dependents.get(nextId) ?? []) {
      const nextDeg = (inDegree.get(depId) ?? 1) - 1;
      inDegree.set(depId, nextDeg);
      if (nextDeg === 0) ready.push(depId);
    }
  }

  if (ordered.length !== entries.size) {
    throw new Error("Merge encountered a prerequisite cycle");
  }

  const isDone = (id: string) =>
    Object.prototype.hasOwnProperty.call(input.completed, id) ||
    input.assumedKnown.has(id);

  const totalBaseHours = ordered.reduce(
    (sum, item) => sum + item.section.baseHours,
    0
  );
  const remainingHours = ordered
    .filter((item) => !isDone(item.section.id))
    .reduce((sum, item) => sum + item.section.baseHours, 0);

  const sharedSectionCount = ordered.filter(
    (item) => item.originRoadmaps.length >= 2
  ).length;
  const savedByOverlapHours = Math.max(0, individualSumHours - totalBaseHours);

  return {
    sections: ordered,
    totalBaseHours,
    remainingHours,
    savedByOverlapHours,
    sharedSectionCount,
    originTitleById,
  };
}

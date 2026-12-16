import type { Section } from "./types";

export interface CycleError {
  cycle: string[];
}

const STAGE_RANK: Record<Section["stage"], number> = {
  foundations: 0,
  core: 1,
  depth: 2,
};

/**
 * Validates that the global section prerequisite graph is a DAG and returns
 * any detected cycle path.
 */
export function findCycle(sections: readonly Section[]): string[] | null {
  const byId = new Map(sections.map((s) => [s.id, s]));
  const state = new Map<string, "visiting" | "visited">();
  const stack: string[] = [];

  function dfs(id: string): string[] | null {
    const current = state.get(id);
    if (current === "visiting") {
      const start = stack.indexOf(id);
      return [...stack.slice(start), id];
    }
    if (current === "visited") return null;

    state.set(id, "visiting");
    stack.push(id);

    const node = byId.get(id);
    if (node) {
      for (const prereq of node.prerequisites) {
        if (!byId.has(prereq)) continue;
        const cycle = dfs(prereq);
        if (cycle) return cycle;
      }
    }

    stack.pop();
    state.set(id, "visited");
    return null;
  }

  for (const section of sections) {
    const cycle = dfs(section.id);
    if (cycle) return cycle;
  }

  return null;
}

/**
 * Topologically orders a subset of sections respecting global prerequisites,
 * preferring stage order (`foundations` -> `core` -> `depth`) and optional
 * tie-breaking order hints.
 */
export function topologicalOrder<T extends Section>(
  sections: readonly T[],
  orderHints?: ReadonlyMap<string, number>
): T[] {
  const byId = new Map(sections.map((s) => [s.id, s]));
  const inDegree = new Map<string, number>();
  const dependents = new Map<string, string[]>();

  for (const s of sections) {
    inDegree.set(s.id, 0);
    dependents.set(s.id, []);
  }

  for (const s of sections) {
    for (const prereq of s.prerequisites) {
      if (!byId.has(prereq)) continue;
      inDegree.set(s.id, (inDegree.get(s.id) ?? 0) + 1);
      dependents.get(prereq)!.push(s.id);
    }
  }

  const compareIds = (aId: string, bId: string): number => {
    const a = byId.get(aId)!;
    const b = byId.get(bId)!;
    const stageDiff = STAGE_RANK[a.stage] - STAGE_RANK[b.stage];
    if (stageDiff !== 0) return stageDiff;
    const hintA = orderHints?.get(aId) ?? Number.MAX_SAFE_INTEGER;
    const hintB = orderHints?.get(bId) ?? Number.MAX_SAFE_INTEGER;
    if (hintA !== hintB) return hintA - hintB;
    return aId.localeCompare(bId);
  };

  const ready: string[] = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) ready.push(id);
  }
  ready.sort(compareIds);

  const result: T[] = [];
  while (ready.length > 0) {
    const currentId = ready.shift()!;
    result.push(byId.get(currentId)!);

    for (const depId of dependents.get(currentId) ?? []) {
      const nextDeg = (inDegree.get(depId) ?? 1) - 1;
      inDegree.set(depId, nextDeg);
      if (nextDeg === 0) {
        ready.push(depId);
      }
    }
    ready.sort(compareIds);
  }

  if (result.length !== sections.length) {
    throw new Error("Prerequisite graph contains a cycle");
  }

  return result;
}

/**
 * Returns all transitive prerequisite IDs for a target section (excluding self).
 */
export function getTransitivePrerequisites(
  targetId: string,
  sectionsById: ReadonlyMap<string, Section>
): Set<string> {
  const result = new Set<string>();
  const queue = [...(sectionsById.get(targetId)?.prerequisites ?? [])];

  while (queue.length > 0) {
    const id = queue.shift()!;
    if (result.has(id) || id === targetId) continue;
    result.add(id);
    const node = sectionsById.get(id);
    if (node) {
      for (const prereq of node.prerequisites) {
        if (!result.has(prereq)) queue.push(prereq);
      }
    }
  }

  return result;
}

/**
 * Returns direct dependents (sections that directly list `sectionId` as a prerequisite).
 */
export function getDirectUnlocks(
  sectionId: string,
  sections: readonly Section[]
): Section[] {
  return sections
    .filter((s) => s.prerequisites.includes(sectionId))
    .sort((a, b) => a.title.localeCompare(b.title));
}

import type { NextUpResult, ProgressMap, Section } from "./types";

/**
 * Computes the primary "Next up" section and up to two parallel alternatives
 * from an ordered list of sections, completed map, and assumed-known set.
 *
 * Rules (feature.md #5):
 * - Eligible sections are neither completed nor assumed known, and have all
 *   prerequisites present in the plan satisfied (completed or assumed known).
 * - First eligible section by plan order is `primary`; up to 2 more eligible
 *   sections are `alternatives` ("Also available").
 * - Fallback: if unfinished sections exist but none have all prerequisites
 *   satisfied (e.g., an out-of-order edge case or hidden prereq), pick the
 *   earliest unfinished prerequisite in the list, or earliest unfinished section.
 */
export function computeNextUp(
  orderedSections: readonly Section[],
  completed: ProgressMap,
  assumedKnown: ReadonlySet<string> = new Set()
): NextUpResult {
  const isDone = (id: string) =>
    Object.prototype.hasOwnProperty.call(completed, id) || assumedKnown.has(id);

  const presentIds = new Set(orderedSections.map((s) => s.id));
  const unfinished = orderedSections.filter((s) => !isDone(s.id));

  if (unfinished.length === 0) {
    return { primary: null, alternatives: [], allDone: true };
  }

  const eligible = unfinished.filter((section) =>
    section.prerequisites.every((prereqId) =>
      presentIds.has(prereqId) ? isDone(prereqId) : true
    )
  );

  if (eligible.length > 0) {
    return {
      primary: eligible[0],
      alternatives: eligible.slice(1, 3),
      allDone: false,
    };
  }

  // Fallback when all unfinished items have unmet prerequisites inside the list
  return {
    primary: unfinished[0],
    alternatives: [],
    allDone: false,
  };
}

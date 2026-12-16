import type {
  ExperienceLevel,
  OrderedRoadmapSection,
  ProgressMap,
  Stage,
} from "./types";
import { getTransitivePrerequisites } from "./graph";

export interface PlannerInput {
  sections: readonly OrderedRoadmapSection[];
  completed: ProgressMap;
  assumedKnown: ReadonlySet<string>;
  hoursPerWeek: number;
  minPathOnly: boolean;
  deadline?: string;
  todayIso?: string;
}

export interface PlannedSection extends OrderedRoadmapSection {
  includedByMinPathPrereq: boolean;
}

export interface PlannerResult {
  includedSections: PlannedSection[];
  optionalSections: OrderedRoadmapSection[];
  totalBaseHours: number;
  remainingHours: number;
  hoursByStage: Record<Stage, number>;
  lowWeeks: number;
  highWeeks: number;
  lowFinishDate: string | null;
  highFinishDate: string | null;
  allDone: boolean;
  deadlineInPast: boolean;
  weeksUntilDeadline: number | null;
  requiredHoursPerWeek: number | null;
  gapHoursPerWeek: number;
  minPathRequiredHoursPerWeek: number | null;
}

function addWeeksIso(startIso: string, weeks: number): string {
  const d = new Date(`${startIso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + weeks * 7);
  return d.toISOString().slice(0, 10);
}

/**
 * Applies Minimum Path filtering (if enabled) while automatically pulling in
 * any transitive prerequisites of minPath sections and labelling them.
 */
export function applyMinimumPath(
  sections: readonly OrderedRoadmapSection[],
  minPathOnly: boolean
): {
  included: PlannedSection[];
  optional: OrderedRoadmapSection[];
} {
  if (!minPathOnly) {
    return {
      included: sections.map((s) => ({
        ...s,
        includedByMinPathPrereq: false,
      })),
      optional: [],
    };
  }

  const sectionModels = sections.map((s) => s.section);
  const byId = new Map(sectionModels.map((s) => [s.id, s]));
  const titleById = new Map(sectionModels.map((s) => [s.id, s.title]));

  const minPathIds = new Set(
    sections.filter((s) => s.minPath).map((s) => s.section.id)
  );
  const autoRequiredFor = new Map<string, string[]>();

  for (const item of sections) {
    if (!item.minPath) continue;
    const closure = getTransitivePrerequisites(item.section.id, byId);
    for (const prereqId of closure) {
      if (!minPathIds.has(prereqId)) {
        const list = autoRequiredFor.get(prereqId) ?? [];
        list.push(titleById.get(item.section.id) ?? item.section.id);
        autoRequiredFor.set(prereqId, list);
      }
    }
  }

  const included: PlannedSection[] = [];
  const optional: OrderedRoadmapSection[] = [];

  for (const item of sections) {
    const id = item.section.id;
    if (item.minPath) {
      included.push({ ...item, includedByMinPathPrereq: false });
    } else if (autoRequiredFor.has(id)) {
      included.push({
        ...item,
        requiredFor: autoRequiredFor.get(id),
        includedByMinPathPrereq: true,
      });
    } else {
      optional.push(item);
    }
  }

  return { included, optional };
}

/**
 * Computes realistic timeline range (0.8x to 1.4x), per-stage remaining hours,
 * finish dates, and deadline gap analysis.
 */
export function computePlanTimeline(input: PlannerInput): PlannerResult {
  const safeHoursPerWeek = Math.max(1, Math.min(80, input.hoursPerWeek || 8));
  const todayIso = input.todayIso ?? new Date().toISOString().slice(0, 10);

  const { included, optional } = applyMinimumPath(
    input.sections,
    input.minPathOnly
  );

  const isDone = (id: string) =>
    Object.prototype.hasOwnProperty.call(input.completed, id) ||
    input.assumedKnown.has(id);

  let totalBaseHours = 0;
  let remainingHours = 0;
  const hoursByStage: Record<Stage, number> = {
    foundations: 0,
    core: 0,
    depth: 0,
  };

  for (const item of included) {
    const hrs = item.section.baseHours;
    totalBaseHours += hrs;
    if (!isDone(item.section.id)) {
      remainingHours += hrs;
      hoursByStage[item.section.stage] += hrs;
    }
  }

  const allDone = remainingHours === 0;
  const lowWeeks = allDone
    ? 0
    : Math.ceil((remainingHours * 0.8) / safeHoursPerWeek);
  const highWeeks = allDone
    ? 0
    : Math.ceil((remainingHours * 1.4) / safeHoursPerWeek);

  const lowFinishDate = allDone ? null : addWeeksIso(todayIso, lowWeeks);
  const highFinishDate = allDone ? null : addWeeksIso(todayIso, highWeeks);

  let deadlineInPast = false;
  let weeksUntilDeadline: number | null = null;
  let requiredHoursPerWeek: number | null = null;
  let gapHoursPerWeek = 0;
  let minPathRequiredHoursPerWeek: number | null = null;

  if (input.deadline) {
    const startMs = Date.parse(`${todayIso}T00:00:00Z`);
    const endMs = Date.parse(`${input.deadline}T00:00:00Z`);
    const diffDays = (endMs - startMs) / (1000 * 60 * 60 * 24);
    if (Number.isNaN(diffDays) || diffDays <= 0) {
      deadlineInPast = true;
    } else {
      weeksUntilDeadline = Math.max(1 / 7, diffDays / 7);
      if (!allDone) {
        requiredHoursPerWeek = Math.ceil(remainingHours / weeksUntilDeadline);
        gapHoursPerWeek = Math.max(0, requiredHoursPerWeek - safeHoursPerWeek);

        if (!input.minPathOnly) {
          const minOnly = applyMinimumPath(input.sections, true).included;
          const minRemaining = minOnly
            .filter((s) => !isDone(s.section.id))
            .reduce((sum, s) => sum + s.section.baseHours, 0);
          minPathRequiredHoursPerWeek =
            minRemaining === 0
              ? 0
              : Math.ceil(minRemaining / weeksUntilDeadline);
        } else {
          minPathRequiredHoursPerWeek = requiredHoursPerWeek;
        }
      }
    }
  }

  return {
    includedSections: included,
    optionalSections: optional,
    totalBaseHours,
    remainingHours,
    hoursByStage,
    lowWeeks,
    highWeeks,
    lowFinishDate,
    highFinishDate,
    allDone,
    deadlineInPast,
    weeksUntilDeadline,
    requiredHoursPerWeek,
    gapHoursPerWeek,
    minPathRequiredHoursPerWeek,
  };
}

/**
 * Returns candidate section IDs to suggest as "Assumed known" for an
 * experience level (feature.md #8: never removed silently; student confirms).
 */
export function getAssumedKnownCandidates(
  sections: readonly OrderedRoadmapSection[],
  level: ExperienceLevel
): string[] {
  if (level === "new") return [];
  const foundations = sections
    .filter((s) => s.section.stage === "foundations")
    .map((s) => s.section.id);

  if (level === "some_experience") {
    return foundations;
  }

  const core = sections
    .filter((s) => s.section.stage === "core")
    .map((s) => s.section.id);
  const halfCore = core.slice(0, Math.floor(core.length / 2));
  return [...foundations, ...halfCore];
}

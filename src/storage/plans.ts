import type { StoredPlan } from "./schema";

export function isMergedPlan(plan: StoredPlan): boolean {
  return plan.roadmapIds.length >= 2;
}

/**
 * Returns true when a single-roadmap plan is an unmodified auto-created
 * default plan (from before merged-plan context prevented auto-creation).
 */
export function isSubsumedAutoPlan(plan: StoredPlan): boolean {
  if (plan.roadmapIds.length !== 1 || plan.standalone) return false;
  const rid = plan.roadmapIds[0];
  if (plan.id !== `plan-${rid}`) return false;
  const defaultName = rid.replace(/-/g, " ").toLowerCase();
  if (plan.name.trim().toLowerCase() !== defaultName) return false;
  if (plan.hoursPerWeek !== 8) return false;
  if (plan.deadline) return false;
  if (plan.minPathOnly) return false;
  if ((plan.levels[rid] ?? "new") !== "new") return false;
  const trackValues = Object.values(plan.selectedTracks ?? {});
  if (trackValues.some((arr) => arr.length > 0)) return false;
  return true;
}

/**
 * Orders plans with merged plans first (above singular plans) and hides
 * unmodified auto-created singular plans whose roadmap is already part of
 * a merged plan.
 */
export function organizePlansForDisplay(
  plans: readonly StoredPlan[]
): StoredPlan[] {
  const mergedPlans = plans.filter(isMergedPlan);
  const mergedRoadmapIds = new Set(mergedPlans.flatMap((p) => p.roadmapIds));
  const singularPlans = plans.filter(
    (p) =>
      !isMergedPlan(p) &&
      !(mergedRoadmapIds.has(p.roadmapIds[0]) && isSubsumedAutoPlan(p))
  );
  return [...mergedPlans, ...singularPlans];
}

export interface ContinueResolution {
  plan: StoredPlan | null;
  roadmapId: string | null;
}

/**
 * Resolves which plan (or fallback roadmap) the Home "Continue" card should
 * point to, ensuring merged plans and explicitly chosen standalone plans are
 * preserved rather than hijacked by shared sections or auto-created rows.
 */
export function resolveContinuePlan(
  plans: readonly StoredPlan[],
  lastPlanId: string | null,
  lastRoadmapId: string | null,
  lastSectionPlanId?: string | null
): ContinueResolution {
  const mergedPlans = plans.filter(isMergedPlan);

  const preferredPlanId = lastSectionPlanId ?? lastPlanId;
  if (preferredPlanId) {
    const active = plans.find((p) => p.id === preferredPlanId);
    if (active) {
      if (isSubsumedAutoPlan(active)) {
        const coveringMerge = mergedPlans.find((m) =>
          m.roadmapIds.includes(active.roadmapIds[0])
        );
        if (coveringMerge) {
          return { plan: coveringMerge, roadmapId: coveringMerge.roadmapIds[0] };
        }
      }
      return {
        plan: active,
        roadmapId: active.roadmapIds[0] ?? lastRoadmapId,
      };
    }
  }

  if (lastRoadmapId) {
    const standaloneSingular = plans.find(
      (p) =>
        p.roadmapIds.length === 1 &&
        p.roadmapIds[0] === lastRoadmapId &&
        !isSubsumedAutoPlan(p)
    );
    if (standaloneSingular) {
      return { plan: standaloneSingular, roadmapId: lastRoadmapId };
    }

    const coveringMerge = mergedPlans.find((m) =>
      m.roadmapIds.includes(lastRoadmapId)
    );
    if (coveringMerge) {
      return { plan: coveringMerge, roadmapId: coveringMerge.roadmapIds[0] };
    }

    const anySingular = plans.find(
      (p) => p.roadmapIds.length === 1 && p.roadmapIds[0] === lastRoadmapId
    );
    return { plan: anySingular ?? null, roadmapId: lastRoadmapId };
  }

  const organized = organizePlansForDisplay(plans);
  if (organized.length > 0) {
    return {
      plan: organized[0],
      roadmapId: organized[0].roadmapIds[0] ?? null,
    };
  }

  return { plan: null, roadmapId: null };
}

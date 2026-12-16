"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useWaymark } from "@/components/layout/StorageProvider";
import type { DirectoryRoadmapPreview } from "@/components/home/HomeDirectory";
import { RoadmapEmblem } from "@/components/ui/Emblems";
import {
  Dialog,
  IconButton,
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/Controls";
import { computeNextUp } from "@/engine/next-up";
import { computePlanTimeline } from "@/engine/planner";
import type { OrderedRoadmapSection } from "@/engine/types";
import type { StoredPlan } from "@/storage/schema";

interface PlansClientProps {
  roadmaps: DirectoryRoadmapPreview[];
}

export function PlansClient({ roadmaps }: PlansClientProps) {
  const { snapshot, hydrated, savePlan, deletePlan } = useWaymark();
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [nameDraft, setNameDraft] = useState("");
  const [confirmDeletePlan, setConfirmDeletePlan] =
    useState<StoredPlan | null>(null);

  const roadmapById = useMemo(
    () => new Map(roadmaps.map((r) => [r.id, r])),
    [roadmaps]
  );

  const completedMap = hydrated ? snapshot.progress.completed : {};
  const assumedSet = useMemo(
    () => new Set(hydrated ? snapshot.progress.assumedKnown : []),
    [hydrated, snapshot.progress.assumedKnown]
  );

  function handleRenameSubmit(plan: StoredPlan) {
    const trimmed = nameDraft.trim();
    if (trimmed) {
      savePlan({
        ...plan,
        name: trimmed.slice(0, 80),
        updatedAt: new Date().toISOString(),
      });
    }
    setRenamingId(null);
  }

  function handleDuplicate(plan: StoredPlan) {
    const now = new Date().toISOString();
    savePlan({
      ...plan,
      id: `plan-${Date.now()}`,
      name: `${plan.name} (copy)`.slice(0, 80),
      createdAt: now,
      updatedAt: now,
    });
  }

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-[960px] px-4 py-8 sm:px-6 lg:px-8">
        <p className="type-body text-ink-soft">Loading saved plans...</p>
      </div>
    );
  }

  const plans = snapshot.plans.plans;

  return (
    <div className="mx-auto max-w-[960px] space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <header className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6">
        <div className="space-y-1">
          <h1 className="type-display text-ink">My plans</h1>
          <p className="type-body text-ink-soft">
            Resume, rename, duplicate, or remove your saved plans. Deleting a
            plan keeps all completed sections.
          </p>
        </div>
        <Link href="/merge/" className={secondaryButtonClass}>
          Merge roadmaps
        </Link>
      </header>

      {plans.length === 0 ? (
        <div className="space-y-4 rounded-[8px] bg-panel p-8">
          <p className="type-body text-ink">
            No plans saved yet. Open any roadmap and mark your first section
            completed, or combine roadmaps into a merged plan.
          </p>
          <Link href="/roadmaps/" className={primaryButtonClass}>
            Open roadmaps
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {plans.map((plan) => {
            const primaryRoadmap = roadmapById.get(plan.roadmapIds[0]);
            const orderedRefs: OrderedRoadmapSection[] = primaryRoadmap
              ? primaryRoadmap.sections.map((s, idx) => ({
                  section: s,
                  orderHint: idx,
                  minPath: true,
                  originRoadmaps: [primaryRoadmap.id],
                }))
              : [];

            const timeline = computePlanTimeline({
              sections: orderedRefs,
              completed: completedMap,
              assumedKnown: assumedSet,
              hoursPerWeek: plan.hoursPerWeek,
              minPathOnly: plan.minPathOnly,
              deadline: plan.deadline,
            });
            const nextUp = computeNextUp(
              timeline.includedSections.map((p) => p.section),
              completedMap,
              assumedSet
            );
            const doneCount = timeline.includedSections.filter((s) =>
              Object.prototype.hasOwnProperty.call(completedMap, s.section.id)
            ).length;
            const totalCount = timeline.includedSections.length;
            const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

            const isMerged = plan.roadmapIds.length >= 2;
            const openHref = isMerged
              ? `/plans/view/?id=${encodeURIComponent(plan.id)}`
              : primaryRoadmap
                ? nextUp.primary
                  ? `/roadmaps/${primaryRoadmap.id}/${nextUp.primary.id}/`
                  : `/roadmaps/${primaryRoadmap.id}/`
                : "/roadmaps/";

            return (
              <li
                key={plan.id}
                className="group flex min-h-[88px] flex-wrap items-center justify-between gap-4 py-4 transition-colors duration-120 hover:bg-panel-hover sm:px-3"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  {renamingId === plan.id ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleRenameSubmit(plan);
                      }}
                      className="flex flex-wrap items-center gap-2"
                    >
                      <input
                        type="text"
                        value={nameDraft}
                        onChange={(e) => setNameDraft(e.target.value)}
                        aria-label="Plan name"
                        autoFocus
                        className="min-h-[40px] rounded-[4px] border border-line-strong bg-paper px-3 text-[16px] text-ink"
                      />
                      <button
                        type="submit"
                        className={`${primaryButtonClass} min-h-[40px] px-4 text-[14px]`}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setRenamingId(null)}
                        className="min-h-[40px] px-3 text-[14px] text-ink-soft hover:text-ink"
                      >
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        {plan.roadmapIds.map((rid) => (
                          <RoadmapEmblem key={rid} roadmapId={rid} size={24} />
                        ))}
                      </div>
                      <Link
                        href={openHref}
                        className="type-h3 text-ink underline-offset-4 hover:underline"
                      >
                        {plan.name}
                      </Link>
                    </div>
                  )}

                  {/* Progress bar */}
                  {totalCount > 0 && (
                    <div
                      aria-hidden="true"
                      className="h-[4px] max-w-[260px] overflow-hidden rounded-[2px] bg-line"
                    >
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full bg-done"
                      />
                    </div>
                  )}

                  <div className="type-small flex flex-wrap gap-x-[12px] text-ink-soft tabular-nums">
                    <span>
                      {timeline.allDone
                        ? "Completed"
                        : `${timeline.lowWeeks} to ${timeline.highWeeks} weeks at ${plan.hoursPerWeek} hours a week`}
                    </span>
                    {nextUp.primary && (
                      <span className="text-ink">
                        Next up: {nextUp.primary.title}
                      </span>
                    )}
                  </div>
                </div>

                {/* Row actions: visible on hover/focus on pointer devices, always on touch */}
                <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity duration-120 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                  <IconButton
                    icon="edit"
                    label={`Rename ${plan.name}`}
                    onClick={() => {
                      setRenamingId(plan.id);
                      setNameDraft(plan.name);
                    }}
                  />
                  <IconButton
                    icon="plans"
                    label={`Duplicate ${plan.name}`}
                    onClick={() => handleDuplicate(plan)}
                  />
                  <IconButton
                    icon="trash"
                    label={`Delete ${plan.name}`}
                    onClick={() => setConfirmDeletePlan(plan)}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Delete confirmation dialog (ui-design.md §6.5) */}
      <Dialog
        open={Boolean(confirmDeletePlan)}
        onClose={() => setConfirmDeletePlan(null)}
        titleId="delete-plan-title"
      >
        <div className="space-y-5">
          <h2 id="delete-plan-title" className="type-h2 text-ink">
            Delete {confirmDeletePlan?.name}?
          </h2>
          <p className="type-body text-ink-soft">
            Deleting a plan keeps your progress. Sections you completed stay
            completed in every roadmap.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                if (confirmDeletePlan) {
                  deletePlan(confirmDeletePlan.id);
                  setConfirmDeletePlan(null);
                }
              }}
              className={primaryButtonClass}
            >
              Delete plan
            </button>
            <button
              type="button"
              onClick={() => setConfirmDeletePlan(null)}
              className={secondaryButtonClass}
            >
              Cancel
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

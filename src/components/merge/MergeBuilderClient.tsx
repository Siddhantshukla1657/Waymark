"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useWaymark } from "@/components/layout/StorageProvider";
import { TimelineBar } from "@/components/trail/TimelineBar";
import { RoadmapEmblem } from "@/components/ui/Emblems";
import { Icon } from "@/components/ui/Icons";
import {
  Checkbox,
  Dialog,
  NumberStepper,
  Switch,
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/Controls";
import { mergeRoadmaps, normalizeWeights } from "@/engine/merge";
import { computePlanTimeline } from "@/engine/planner";
import type { OrderedRoadmapSection, Roadmap, Section } from "@/engine/types";
import type { StoredPlan } from "@/storage/schema";

export interface SerializableRoadmapBundle {
  roadmap: Roadmap;
  orderedSections: OrderedRoadmapSection[];
}

interface MergeBuilderClientProps {
  bundles: SerializableRoadmapBundle[];
  allSections: Section[];
}

function initialDecileWeights(ids: string[]): Record<string, number> {
  if (ids.length === 0) return {};
  if (ids.length === 2) return { [ids[0]]: 60, [ids[1]]: 40 };
  const base = Math.floor(10 / ids.length) * 10;
  const remainder = 100 - base * ids.length;
  const result: Record<string, number> = {};
  ids.forEach((id, idx) => {
    result[id] = base + (idx === 0 ? remainder : 0);
  });
  return result;
}

export function MergeBuilderClient({
  bundles,
  allSections,
}: MergeBuilderClientProps) {
  const router = useRouter();
  const { snapshot, hydrated, savePlan } = useWaymark();

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    bundles.length >= 2 ? [bundles[0].roadmap.id, bundles[1].roadmap.id] : []
  );
  const [weights, setWeights] = useState<Record<string, number>>(() =>
    bundles.length >= 2
      ? initialDecileWeights([bundles[0].roadmap.id, bundles[1].roadmap.id])
      : {}
  );
  const [minPathByRoadmap, setMinPathByRoadmap] = useState<
    Record<string, boolean>
  >({});
  const [hoursDraft, setHoursDraft] = useState<string>("8");
  const [hoursError, setHoursError] = useState<string | null>(null);
  const [planName, setPlanName] = useState<string>("");
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const hoursPerWeek = useMemo(() => {
    const n = Number(hoursDraft);
    if (Number.isNaN(n) || n < 1 || n > 80) return 8;
    return Math.round(n);
  }, [hoursDraft]);

  const allSectionsById = useMemo(
    () => new Map(allSections.map((s) => [s.id, s])),
    [allSections]
  );

  const bundleById = useMemo(
    () => new Map(bundles.map((b) => [b.roadmap.id, b])),
    [bundles]
  );

  const selectedBundles = useMemo(
    () =>
      selectedIds
        .map((id) => bundleById.get(id))
        .filter((b): b is SerializableRoadmapBundle => Boolean(b)),
    [selectedIds, bundleById]
  );

  const totalAssignedWeight = useMemo(
    () => selectedIds.reduce((sum, id) => sum + (weights[id] ?? 0), 0),
    [selectedIds, weights]
  );

  const normalizedWeights = useMemo(
    () => normalizeWeights(selectedIds, weights),
    [selectedIds, weights]
  );

  const completedMap = hydrated ? snapshot.progress.completed : {};
  const assumedSet = useMemo(
    () => new Set(hydrated ? snapshot.progress.assumedKnown : []),
    [hydrated, snapshot.progress.assumedKnown]
  );

  const merged = useMemo(() => {
    if (selectedBundles.length < 2 || selectedBundles.length > 5) return null;
    return mergeRoadmaps({
      roadmaps: selectedBundles,
      weights: normalizedWeights,
      completed: completedMap,
      assumedKnown: assumedSet,
      minPathByRoadmap,
      allSectionsById,
    });
  }, [
    selectedBundles,
    normalizedWeights,
    completedMap,
    assumedSet,
    minPathByRoadmap,
    allSectionsById,
  ]);

  const timeline = useMemo(() => {
    if (!merged) return null;
    return computePlanTimeline({
      sections: merged.sections,
      completed: completedMap,
      assumedKnown: assumedSet,
      hoursPerWeek,
      minPathOnly: false,
    });
  }, [merged, completedMap, assumedSet, hoursPerWeek]);

  function toggleRoadmap(id: string) {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((x) => x !== id)
      : [...selectedIds, id];
    setSelectedIds(next);
    setWeights(initialDecileWeights(next));
  }

  function handleTwoRoadmapSlider(firstPct: number) {
    if (selectedIds.length !== 2) return;
    const snapped = Math.max(0, Math.min(100, Math.round(firstPct / 10) * 10));
    setWeights({
      [selectedIds[0]]: snapped,
      [selectedIds[1]]: 100 - snapped,
    });
  }

  function stepMultiWeight(id: string, delta: number) {
    const cur = weights[id] ?? 0;
    const nextVal = Math.max(0, Math.min(100, cur + delta));
    if (delta > 0 && totalAssignedWeight + delta > 100) return;
    setWeights({ ...weights, [id]: nextVal });
  }

  function handleCreatePlan() {
    if (!merged || selectedIds.length < 2 || selectedIds.length > 5) return;
    const defaultName = selectedBundles
      .map((b) => b.roadmap.title.replace(" engineer", ""))
      .join(" + ");
    const now = new Date().toISOString();
    const id = `plan-merge-${Date.now()}`;
    const plan: StoredPlan = {
      id,
      name: (planName.trim() || defaultName).slice(0, 80),
      roadmapIds: selectedIds,
      weights: normalizedWeights,
      hoursPerWeek,
      levels: Object.fromEntries(selectedIds.map((rid) => [rid, "new"])),
      minPathOnly: false,
      minPathByRoadmap,
      createdAt: now,
      updatedAt: now,
    };
    savePlan(plan);
    router.push(`/plans/view/?id=${encodeURIComponent(id)}`);
  }

  const tooFew = selectedIds.length < 2;
  const tooMany = selectedIds.length > 5;
  const summaryKey = `${selectedIds.join(",")}-${JSON.stringify(normalizedWeights)}-${hoursPerWeek}`;

  function renderFocusSplit() {
    if (tooFew || tooMany) return null;

    if (selectedBundles.length === 2) {
      const first = selectedBundles[0];
      const second = selectedBundles[1];
      const firstPct = weights[first.roadmap.id] ?? 50;
      const secondPct = 100 - firstPct;

      return (
        <section aria-labelledby="split-heading" className="space-y-4">
          <h2 id="split-heading" className="type-h2 text-ink">
            Focus split
          </h2>
          <div className="space-y-4 rounded-[8px] bg-panel p-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="type-row text-ink tabular-nums">
                {first.roadmap.title} {firstPct}%
              </span>
              <span className="type-row text-ink tabular-nums">
                {second.roadmap.title} {secondPct}%
              </span>
            </div>

            <div className="relative flex items-center py-2">
              <label htmlFor="two-roadmap-split" className="sr-only">
                Focus split percentage for {first.roadmap.title} versus{" "}
                {second.roadmap.title}
              </label>
              <input
                id="two-roadmap-split"
                type="range"
                min={0}
                max={100}
                step={10}
                value={firstPct}
                onChange={(e) => handleTwoRoadmapSlider(Number(e.target.value))}
                onKeyDown={(e) => {
                  if (e.key === "PageUp") {
                    e.preventDefault();
                    handleTwoRoadmapSlider(firstPct + 20);
                  } else if (e.key === "PageDown") {
                    e.preventDefault();
                    handleTwoRoadmapSlider(firstPct - 20);
                  }
                }}
                className="h-[12px] w-full cursor-pointer appearance-none rounded-[4px] bg-line-strong accent-ink [&::-webkit-slider-thumb]:h-[24px] [&::-webkit-slider-thumb]:w-[24px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[4px] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-paper [&::-webkit-slider-thumb]:bg-ink"
              />
            </div>

            <p className="type-small text-ink-soft">
              Moves non-shared sections of the higher-weighted roadmap earlier
              inside each stage.
            </p>
          </div>
        </section>
      );
    }

    // Three to five roadmaps: stacked 100% bar + 10% stepper rows (ui-design.md §5.4)
    return (
      <section aria-labelledby="split-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="split-heading" className="type-h2 text-ink">
            Focus split
          </h2>
          <span className="type-small text-ink-soft tabular-nums">
            {totalAssignedWeight}% of 100%
          </span>
        </div>

        <div className="space-y-4 rounded-[8px] bg-panel p-6">
          {/* Stacked 100% bar */}
          <div
            aria-hidden="true"
            className="flex h-[12px] w-full gap-[2px] overflow-hidden rounded-[2px] bg-line"
          >
            {selectedBundles.map((b, idx) => {
              const pct = weights[b.roadmap.id] ?? 0;
              if (pct <= 0) return null;
              return (
                <div
                  key={b.roadmap.id}
                  style={{
                    width: `${pct}%`,
                    opacity: Math.max(0.35, 1 - idx * 0.16),
                  }}
                  className="h-full bg-ink transition-[width] duration-120"
                />
              );
            })}
          </div>

          <ul className="divide-y divide-line">
            {selectedBundles.map((b) => {
              const pct = weights[b.roadmap.id] ?? 0;
              return (
                <li
                  key={b.roadmap.id}
                  className="flex min-h-[56px] items-center justify-between gap-3 py-2"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <RoadmapEmblem roadmapId={b.roadmap.id} size={24} />
                    <span className="type-body truncate font-medium text-ink">
                      {b.roadmap.title}
                    </span>
                  </div>

                  <div className="inline-flex h-[40px] items-stretch overflow-hidden rounded-[4px] border border-line-strong bg-paper">
                    <button
                      type="button"
                      aria-label={`Decrease ${b.roadmap.title} weight`}
                      disabled={pct <= 0}
                      onClick={() => stepMultiWeight(b.roadmap.id, -10)}
                      className="inline-flex w-[40px] items-center justify-center border-r border-line-strong text-ink hover:bg-panel-hover disabled:opacity-40"
                    >
                      <Icon name="minus" size={16} />
                    </button>
                    <span className="inline-flex min-w-[54px] items-center justify-center px-2 text-[15px] font-medium text-ink tabular-nums">
                      {pct}%
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${b.roadmap.title} weight`}
                      disabled={totalAssignedWeight >= 100 || pct >= 100}
                      onClick={() => stepMultiWeight(b.roadmap.id, 10)}
                      className="inline-flex w-[40px] items-center justify-center border-l border-line-strong text-ink hover:bg-panel-hover disabled:opacity-40"
                    >
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  function renderSummaryCard() {
    return (
      <div className="space-y-6">
        <h2 className="type-h2 text-ink">Your plan</h2>

        {tooFew && (
          <p className="type-body text-ink-soft">
            Choose two or more roadmaps to see the combined trail and overlap.
          </p>
        )}

        {tooMany && (
          <p role="alert" className="type-body text-alert">
            Plans work best with five roadmaps or fewer. Remove one to continue.
          </p>
        )}

        {merged && timeline && (
          <div key={summaryKey} className="animate-preview-swap space-y-6">
            <dl className="divide-y divide-line border-y border-line">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="type-body text-ink-soft">Sections</dt>
                <dd className="font-display text-[24px] font-semibold leading-[28px] text-ink tabular-nums">
                  {merged.sections.length}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="type-body text-ink-soft">Shared sections</dt>
                <dd className="font-display text-[24px] font-semibold leading-[28px] text-ink tabular-nums">
                  {merged.sharedSectionCount}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="type-body text-ink-soft">
                  Hours saved by overlap
                </dt>
                <dd className="font-display text-[24px] font-semibold leading-[28px] text-done tabular-nums">
                  {merged.savedByOverlapHours}
                </dd>
              </div>
            </dl>

            {merged.sharedSectionCount === 0 && (
              <p className="type-small text-ink-soft">
                These roadmaps share no sections. The plan interleaves them by
                hours.
              </p>
            )}

            <TimelineBar
              sections={timeline.includedSections}
              completed={completedMap}
              assumedKnown={assumedSet}
              hoursPerWeek={hoursPerWeek}
              lowWeeks={timeline.lowWeeks}
              highWeeks={timeline.highWeeks}
              allDone={timeline.allDone}
              hydrated={hydrated}
            />
          </div>
        )}

        <div className="space-y-2">
          <button
            type="button"
            disabled={tooFew || tooMany || !merged}
            onClick={handleCreatePlan}
            className={`${primaryButtonClass} w-full`}
          >
            Create plan
          </button>
          {tooFew && (
            <p className="type-small text-ink-soft">
              Choose at least two roadmaps
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 pb-28 sm:px-6 md:px-8 lg:py-12 lg:pb-12">
      <header className="mb-8 max-w-[56ch] space-y-2">
        <h1 className="type-display text-ink">Merge roadmaps</h1>
        <p className="type-body text-ink-soft">
          Choose two to five. Shared sections appear once, prerequisites stay in
          order, and focus split brings what matters most earlier.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        <div className="space-y-10">
          {/* Selectable roadmap rows: 72px, 3px --ink left bar + --panel when selected */}
          <section aria-labelledby="select-roadmaps-heading" className="space-y-3">
            <h2 id="select-roadmaps-heading" className="type-h2 text-ink">
              Choose roadmaps
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {bundles.map((b) => {
                const checked = selectedIds.includes(b.roadmap.id);
                return (
                  <li
                    key={b.roadmap.id}
                    className={`flex min-h-[72px] flex-wrap items-center justify-between gap-4 py-3 pr-3 transition-colors duration-120 ${
                      checked
                        ? "border-l-[3px] border-ink bg-panel pl-[13px]"
                        : "pl-4 hover:bg-panel-hover"
                    }`}
                  >
                    <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-4">
                      <Checkbox
                        checked={checked}
                        onChange={() => toggleRoadmap(b.roadmap.id)}
                      />
                      <RoadmapEmblem roadmapId={b.roadmap.id} size={40} />
                      <span className="min-w-0 flex-1">
                        <span className="type-row block text-ink">
                          {b.roadmap.title}
                        </span>
                        <span className="type-small block text-ink-soft tabular-nums">
                          {b.orderedSections.length} sections
                        </span>
                      </span>
                    </label>

                    {checked && (
                      <div className="pl-9 sm:pl-0">
                        <Switch
                          label="Minimum path"
                          checked={Boolean(minPathByRoadmap[b.roadmap.id])}
                          onChange={(next) =>
                            setMinPathByRoadmap((prev) => ({
                              ...prev,
                              [b.roadmap.id]: next,
                            }))
                          }
                        />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          {renderFocusSplit()}

          {!tooFew && !tooMany && (
            <section className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="merge-plan-name"
                  className="type-small mb-2 block font-semibold text-ink"
                >
                  Plan name (optional)
                </label>
                <input
                  id="merge-plan-name"
                  type="text"
                  placeholder="e.g. Backend and AI plan"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  className="min-h-[44px] w-full rounded-[4px] border border-line-strong bg-paper px-3 text-[16px] text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="merge-hours"
                  className="type-small mb-2 block font-semibold text-ink"
                >
                  Pace
                </label>
                <NumberStepper
                  id="merge-hours"
                  value={hoursDraft}
                  min={1}
                  max={80}
                  step={1}
                  unitLabel="hours a week"
                  error={hoursError}
                  errorId="merge-hours-error"
                  onChange={(val) => {
                    setHoursDraft(val);
                    const n = Number(val);
                    if (!val.trim() || Number.isNaN(n) || n < 1 || n > 80) {
                      setHoursError("Enter a number between 1 and 80.");
                    } else {
                      setHoursError(null);
                    }
                  }}
                />
              </div>
            </section>
          )}
        </div>

        {/* Desktop sticky summary card: --panel, 8px radius, 32px padding */}
        <aside
          aria-label="Merged plan summary"
          className="hidden rounded-[8px] bg-panel p-8 lg:sticky lg:top-8 lg:block"
        >
          {renderSummaryCard()}
        </aside>
      </div>

      {/* Mobile bottom-anchored summary bar (< 1024px) */}
      <div className="fixed right-0 bottom-[64px] left-0 z-30 border-t border-line-strong bg-panel px-4 py-3 sm:bottom-0 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileSheetOpen(true)}
            className="min-w-0 text-left"
          >
            <span className="type-small block font-medium text-ink tabular-nums">
              {merged && timeline
                ? timeline.allDone
                  ? "All sections completed"
                  : `${timeline.lowWeeks} to ${timeline.highWeeks} weeks at ${hoursPerWeek} hours a week`
                : "Choose two or more roadmaps"}
            </span>
            <span className="type-small text-link underline">
              {merged ? `${merged.sections.length} sections · View split` : "Details"}
            </span>
          </button>

          <button
            type="button"
            disabled={tooFew || tooMany || !merged}
            onClick={handleCreatePlan}
            className={primaryButtonClass}
          >
            Create plan
          </button>
        </div>
      </div>

      <Dialog
        open={mobileSheetOpen}
        onClose={() => setMobileSheetOpen(false)}
        titleId="merge-mobile-summary"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 id="merge-mobile-summary" className="type-h2 text-ink">
              Plan summary
            </h2>
            <button
              type="button"
              onClick={() => setMobileSheetOpen(false)}
              className={secondaryButtonClass}
            >
              Close
            </button>
          </div>
          {renderFocusSplit()}
          {renderSummaryCard()}
        </div>
      </Dialog>
    </div>
  );
}

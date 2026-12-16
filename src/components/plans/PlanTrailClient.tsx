"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useWaymark } from "@/components/layout/StorageProvider";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import type { SerializableRoadmapBundle } from "@/components/merge/MergeBuilderClient";
import { KindGlyph, StateBadge } from "@/components/trail/SectionMarker";
import { TimelineBar } from "@/components/trail/TimelineBar";
import { Blaze, Wordmark } from "@/components/ui/Blaze";
import { RoadmapEmblem } from "@/components/ui/Emblems";
import { Icon } from "@/components/ui/Icons";
import {
  Checkbox,
  IconButton,
  primaryButtonClass,
  secondaryButtonClass,
  textButtonClass,
} from "@/components/ui/Controls";
import { mergeRoadmaps } from "@/engine/merge";
import { computeNextUp } from "@/engine/next-up";
import { computePlanTimeline } from "@/engine/planner";
import type { Section, SectionKind, SectionState, Stage } from "@/engine/types";

interface PlanTrailClientProps {
  bundles: SerializableRoadmapBundle[];
  allSections: Section[];
}

const STAGES: { id: Stage; label: string }[] = [
  { id: "foundations", label: "Foundations" },
  { id: "core", label: "Core" },
  { id: "depth", label: "Depth" },
];

const KIND_LABELS: Record<SectionKind, string> = {
  learn: "Learn",
  practice: "Practice",
  project: "Project",
  gear: "Gear",
  checkpoint: "Checkpoint",
};

function PlanTrailInner({ bundles, allSections }: PlanTrailClientProps) {
  const searchParams = useSearchParams();
  const planId = searchParams.get("id");
  const {
    snapshot,
    hydrated,
    markCompleted,
    unmarkCompleted,
    savePlan,
  } = useWaymark();

  const [tab, setTab] = useState<"trail" | "notes">("trail");
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [expandedStages, setExpandedStages] = useState<Record<Stage, boolean>>({
    foundations: true,
    core: true,
    depth: true,
  });

  const bundleById = useMemo(
    () => new Map(bundles.map((b) => [b.roadmap.id, b])),
    [bundles]
  );
  const allSectionsById = useMemo(
    () => new Map(allSections.map((s) => [s.id, s])),
    [allSections]
  );

  const plan = useMemo(() => {
    if (!hydrated) return null;
    return (
      snapshot.plans.plans.find((p) => p.id === planId) ??
      snapshot.plans.plans[0] ??
      null
    );
  }, [hydrated, snapshot.plans.plans, planId]);

  const completedMap = hydrated ? snapshot.progress.completed : {};
  const assumedSet = useMemo(
    () => new Set(hydrated ? snapshot.progress.assumedKnown : []),
    [hydrated, snapshot.progress.assumedKnown]
  );

  const merged = useMemo(() => {
    if (!plan) return null;
    const selectedBundles = plan.roadmapIds
      .map((id) => bundleById.get(id))
      .filter((b): b is SerializableRoadmapBundle => Boolean(b));
    if (selectedBundles.length === 0) return null;

    if (selectedBundles.length === 1) {
      const single = selectedBundles[0];
      return {
        sections: single.orderedSections,
        totalBaseHours: single.orderedSections.reduce(
          (sum, s) => sum + s.section.baseHours,
          0
        ),
        remainingHours: 0,
        savedByOverlapHours: 0,
        sharedSectionCount: 0,
        originTitleById: { [single.roadmap.id]: single.roadmap.title },
      };
    }

    return mergeRoadmaps({
      roadmaps: selectedBundles,
      weights: plan.weights,
      completed: completedMap,
      assumedKnown: assumedSet,
      minPathByRoadmap: plan.minPathByRoadmap,
      selectedTracks: plan.selectedTracks,
      allSectionsById,
    });
  }, [plan, bundleById, completedMap, assumedSet, allSectionsById]);

  const timeline = useMemo(() => {
    if (!plan || !merged) return null;
    return computePlanTimeline({
      sections: merged.sections,
      completed: completedMap,
      assumedKnown: assumedSet,
      hoursPerWeek: plan.hoursPerWeek,
      minPathOnly: plan.minPathOnly,
      deadline: plan.deadline,
    });
  }, [plan, merged, completedMap, assumedSet]);

  const nextUp = useMemo(() => {
    if (!timeline) return null;
    return computeNextUp(
      timeline.includedSections.map((p) => p.section),
      completedMap,
      assumedSet
    );
  }, [timeline, completedMap, assumedSet]);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-[960px] px-4 py-10">
        <p className="type-body text-ink-soft">Loading plan...</p>
      </div>
    );
  }

  if (!plan || !merged || !timeline || !nextUp) {
    return (
      <div className="mx-auto max-w-[720px] space-y-5 px-4 py-16">
        <h1 className="type-display text-ink">Plan not found</h1>
        <p className="type-body text-ink-soft">
          This plan is not saved in your browser. Create a merged plan or open
          a roadmap to start.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/merge/" className={primaryButtonClass}>
            Merge roadmaps
          </Link>
          <Link href="/plans/" className={secondaryButtonClass}>
            My plans
          </Link>
        </div>
      </div>
    );
  }

  const visible = timeline.includedSections;
  const completedCount = visible.filter((s) =>
    Object.prototype.hasOwnProperty.call(completedMap, s.section.id)
  ).length;

  function getState(id: string): SectionState {
    if (Object.prototype.hasOwnProperty.call(completedMap, id)) {
      return "completed";
    }
    if (assumedSet.has(id)) return "assumed-known";
    if (nextUp?.primary?.id === id) return "next-up";
    return "not-started";
  }

  function handleSaveTitle(e: React.FormEvent) {
    e.preventDefault();
    if (!plan) return;
    const trimmed = nameDraft.trim();
    if (trimmed) {
      savePlan({
        ...plan,
        name: trimmed.slice(0, 80),
        updatedAt: new Date().toISOString(),
      });
    }
    setEditingName(false);
  }

  const combinedRoadmapTitles = plan.roadmapIds
    .map((rid) => merged.originTitleById[rid] ?? rid)
    .join(", ");

  return (
    <>
      <div className="no-print min-h-[calc(100vh-64px)] min-[960px]:grid min-[960px]:grid-cols-[248px_minmax(0,1fr)]">
        {/* Left Rail */}
        <aside
          aria-label="Roadmap navigation"
          className="hidden border-r border-line bg-panel p-6 min-[960px]:sticky min-[960px]:top-0 min-[960px]:flex min-[960px]:h-[calc(100vh-64px)] min-[960px]:flex-col min-[960px]:justify-between min-[960px]:overflow-y-auto"
        >
          <div className="space-y-6">
            <div className="space-y-3 border-b border-line pb-5">
              <Link
                href="/plans/"
                className="type-small inline-block font-medium text-link hover:underline"
              >
                All plans
              </Link>
              <div className="flex flex-wrap items-center gap-2">
                {plan.roadmapIds.map((rid) => (
                  <RoadmapEmblem key={rid} roadmapId={rid} size={24} />
                ))}
              </div>
              <h2 className="type-h3 text-ink">{plan.name}</h2>
              {merged.sharedSectionCount > 0 && (
                <p className="type-small text-done tabular-nums">
                  Saved {merged.savedByOverlapHours} hours by overlap
                </p>
              )}
            </div>

            <nav role="tablist" aria-label="Plan views" className="space-y-1">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "trail"}
                onClick={() => setTab("trail")}
                className={`flex min-h-[44px] w-full items-center px-3 text-left text-[16px] ${
                  tab === "trail"
                    ? "border-l-[3px] border-ink bg-paper/60 font-medium text-ink"
                    : "text-ink-soft hover:bg-panel-hover hover:text-ink"
                }`}
              >
                Trail ({visible.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "notes"}
                onClick={() => setTab("notes")}
                className={`flex min-h-[44px] w-full items-center px-3 text-left text-[16px] ${
                  tab === "notes"
                    ? "border-l-[3px] border-ink bg-paper/60 font-medium text-ink"
                    : "text-ink-soft hover:bg-panel-hover hover:text-ink"
                }`}
              >
                Notes ({visible.length})
              </button>
            </nav>

            {plan.roadmapIds.length >= 2 && (
              <div className="space-y-3 border-t border-line pt-4">
                <span className="type-small block font-semibold text-ink">
                  Minimum path per roadmap
                </span>
                {plan.roadmapIds.map((rid) => (
                  <label
                    key={rid}
                    className="flex cursor-pointer items-center gap-2.5 text-[14px] text-ink"
                  >
                    <Checkbox
                      checked={Boolean(plan.minPathByRoadmap?.[rid])}
                      onChange={(checked) => {
                        savePlan({
                          ...plan,
                          minPathByRoadmap: {
                            ...plan.minPathByRoadmap,
                            [rid]: checked,
                          },
                          updatedAt: new Date().toISOString(),
                        });
                      }}
                    />
                    <span>{merged.originTitleById[rid] ?? rid}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4 border-t border-line pt-4">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex min-h-[40px] w-full items-center gap-2 rounded-[4px] px-2 text-left text-[14px] font-medium text-ink-soft hover:bg-panel-hover hover:text-ink"
            >
              <Icon name="print" size={18} />
              <span>Print plan</span>
            </button>
            <ThemeToggle fullWidth />
          </div>
        </aside>

        {/* Main Column */}
        <div className="max-w-[816px] px-4 py-6 sm:px-6 min-[960px]:px-8 min-[1200px]:px-[48px] min-[1200px]:py-8">
          <div
            role="tablist"
            aria-label="Plan views"
            className="mb-6 flex border-b border-line min-[960px]:hidden"
          >
            {(["trail", "notes"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`relative min-h-[44px] px-4 text-[16px] font-medium capitalize ${
                  tab === t ? "text-ink" : "text-ink-soft"
                }`}
              >
                {t}
                {tab === t && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[3px] bg-ink"
                  />
                )}
              </button>
            ))}
          </div>

          <header className="space-y-4 border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-3">
              {plan.roadmapIds.map((rid) => (
                <span key={rid} className="inline-flex items-center gap-1.5">
                  <RoadmapEmblem roadmapId={rid} size={24} />
                  <span className="type-small text-ink-soft">
                    {merged.originTitleById[rid] ?? rid}
                  </span>
                </span>
              ))}
            </div>

            {editingName ? (
              <form
                onSubmit={handleSaveTitle}
                className="flex flex-wrap items-center gap-2"
              >
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  aria-label="Plan title"
                  autoFocus
                  className="min-h-[44px] flex-1 rounded-[4px] border border-line-strong bg-paper px-3 text-[20px] font-semibold text-ink"
                />
                <button type="submit" className={primaryButtonClass}>
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingName(false)}
                  className={secondaryButtonClass}
                >
                  Cancel
                </button>
              </form>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h1 className="type-display text-ink">{plan.name}</h1>
                  <IconButton
                    icon="edit"
                    label="Rename plan"
                    onClick={() => {
                      setNameDraft(plan.name);
                      setEditingName(true);
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className={`${textButtonClass} gap-1.5 text-[14px]`}
                >
                  <Icon name="print" size={16} />
                  <span>Print plan</span>
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-baseline gap-4">
              <p className="type-body font-medium text-ink tabular-nums">
                {completedCount} of {visible.length} completed
              </p>
              {merged.sharedSectionCount > 0 && (
                <p className="type-small text-done tabular-nums">
                  {merged.savedByOverlapHours} hours saved by overlap
                </p>
              )}
            </div>

            <TimelineBar
              sections={visible}
              completed={completedMap}
              assumedKnown={assumedSet}
              hoursPerWeek={plan.hoursPerWeek}
              lowWeeks={timeline.lowWeeks}
              highWeeks={timeline.highWeeks}
              allDone={timeline.allDone}
              deadline={plan.deadline}
              deadlineInPast={timeline.deadlineInPast}
              weeksUntilDeadline={timeline.weeksUntilDeadline}
              gapHoursPerWeek={timeline.gapHoursPerWeek}
              requiredHoursPerWeek={timeline.requiredHoursPerWeek}
              minPathOnly={plan.minPathOnly}
              minPathRequiredHoursPerWeek={timeline.minPathRequiredHoursPerWeek}
              hydrated={hydrated}
            />
          </header>

          {tab === "trail" ? (
            <div className="mt-6 space-y-8">
              {STAGES.map((stage) => {
                const stageItems = visible.filter(
                  (s) => s.section.stage === stage.id
                );
                if (stageItems.length === 0) return null;
                const stageDone = stageItems.filter((s) =>
                  Object.prototype.hasOwnProperty.call(
                    completedMap,
                    s.section.id
                  )
                ).length;
                const stageHours = stageItems.reduce(
                  (sum, s) => sum + s.section.baseHours,
                  0
                );
                const isExpanded = expandedStages[stage.id];
                let lastCompletedIdx = -1;
                stageItems.forEach((it, idx) => {
                  if (
                    Object.prototype.hasOwnProperty.call(
                      completedMap,
                      it.section.id
                    )
                  ) {
                    lastCompletedIdx = idx;
                  }
                });

                return (
                  <section key={stage.id} aria-labelledby={`plan-stage-${stage.id}`}>
                    <button
                      id={`plan-stage-${stage.id}`}
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedStages((prev) => ({
                          ...prev,
                          [stage.id]: !prev[stage.id],
                        }))
                      }
                      className="relative flex min-h-[64px] w-full items-center justify-between gap-4 rounded-[4px] py-2 pr-3 text-left transition-colors duration-120 hover:bg-panel-hover"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-[20px] z-10 h-[16px] w-[16px] rounded-full border-2 border-ink bg-paper sm:left-[28px]"
                      />
                      <span className="flex items-center gap-2.5 pl-[54px] sm:pl-[68px]">
                        <Icon
                          name="chevron-right"
                          size={20}
                          className={`text-ink transition-transform duration-160 ${
                            isExpanded ? "rotate-90" : ""
                          }`}
                        />
                        <span className="type-h2 text-ink">{stage.label}</span>
                      </span>
                      <span className="type-small flex shrink-0 items-center gap-[16px] text-ink-soft tabular-nums">
                        <span>
                          {stageDone} of {stageItems.length} completed
                        </span>
                        <span className="hidden sm:inline">
                          {stageHours} hours
                        </span>
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-160 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                        isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ol className="relative py-1">
                          <div
                            aria-hidden="true"
                            className="trail-line-base pointer-events-none absolute top-0 bottom-0 left-[27px] w-[2px] bg-line sm:left-[35px]"
                          />
                          {lastCompletedIdx >= 0 && (
                            <div
                              aria-hidden="true"
                              style={{
                                height: `${Math.min(
                                  100,
                                  ((lastCompletedIdx + 0.5) /
                                    stageItems.length) *
                                    100
                                )}%`,
                              }}
                              className="trail-line-done pointer-events-none absolute top-0 left-[26.5px] w-[3px] bg-done sm:left-[34.5px]"
                            />
                          )}

                          {stageItems.map((item) => {
                            const sec = item.section;
                            const state = getState(sec.id);
                            const originRoute =
                              item.originRoadmaps[0] ?? plan.roadmapIds[0];
                            const originNames =
                              item.originRoadmaps.length > 0
                                ? item.originRoadmaps
                                    .map((id) => merged.originTitleById[id] ?? id)
                                    .join(", ")
                                : item.requiredFor
                                  ? `Required for ${item.requiredFor[0]}`
                                  : "";

                            return (
                              <li key={sec.id} className="relative">
                                <div
                                  className={`group relative flex min-h-[60px] items-center justify-between gap-3 rounded-[4px] py-2.5 pr-3 transition-colors duration-120 ${
                                    state === "next-up"
                                      ? "bg-panel hover:bg-panel-hover"
                                      : "hover:bg-panel-hover"
                                  }`}
                                >
                                  <span className="absolute left-[4px] flex w-[12px] items-center justify-center sm:left-[8px]">
                                    {state === "completed" && (
                                      <Blaze variant="done" size="standard" />
                                    )}
                                    {state === "next-up" && (
                                      <Blaze variant="next" size="standard" />
                                    )}
                                  </span>

                                  <span className="absolute left-[18px] z-10 flex h-[20px] w-[20px] items-center justify-center sm:left-[26px]">
                                    <KindGlyph
                                      kind={sec.kind}
                                      state={state}
                                      size={20}
                                    />
                                  </span>

                                  <Link
                                    href={`/roadmaps/${originRoute}/${sec.id}/`}
                                    className="min-w-0 flex-1 pl-[54px] sm:pl-[68px]"
                                  >
                                    <span className="type-row block text-ink">
                                      {sec.title}
                                    </span>
                                    <span className="type-small mt-0.5 flex flex-wrap items-center gap-x-[12px] text-ink-soft tabular-nums">
                                      <span>{KIND_LABELS[sec.kind]}</span>
                                      <span>{sec.baseHours} hours</span>
                                      {originNames && <span>{originNames}</span>}
                                    </span>
                                  </Link>

                                  <div className="flex shrink-0 items-center gap-3">
                                    <StateBadge
                                      state={state}
                                      showOnHoverOnly={state !== "next-up"}
                                    />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (state === "completed") {
                                          unmarkCompleted(sec.id, sec.title);
                                        } else {
                                          markCompleted(
                                            sec.id,
                                            sec.title,
                                            originRoute,
                                            nextUp.primary?.title
                                          );
                                        }
                                      }}
                                      className="min-h-[32px] rounded-[4px] border border-line-strong px-2.5 text-[13px] font-medium text-ink hover:bg-paper"
                                    >
                                      {state === "completed" ? "Undo" : "Done"}
                                    </button>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 space-y-10">
              {visible.map((item, idx) => (
                <section
                  key={item.section.id}
                  className="space-y-4 border-b border-line pb-10"
                >
                  <h2 className="type-h2 text-ink tabular-nums">
                    {idx + 1}. {item.section.title}
                  </h2>
                  <div
                    className="waymark-note"
                    dangerouslySetInnerHTML={{
                      __html: item.section.quickNoteHtml ?? "",
                    }}
                  />
                </section>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Print-only one-column checklist (ui-design.md §11) */}
      <div className="hidden print-only">
        <header className="mb-6 border-b border-black pb-3">
          <div className="mb-2">
            <Wordmark size="footer" />
          </div>
          <h1 className="text-[18pt] font-semibold">{plan.name}</h1>
          <p className="mt-1 text-[10pt]">{combinedRoadmapTitles}</p>
          <p className="mt-1 text-[10pt] tabular-nums">
            {timeline.allDone
              ? "All sections completed"
              : `${timeline.lowWeeks} to ${timeline.highWeeks} weeks at ${plan.hoursPerWeek} hours a week`}
          </p>
        </header>

        {STAGES.map((stage) => {
          const stageItems = visible.filter(
            (s) => s.section.stage === stage.id
          );
          if (stageItems.length === 0) return null;
          return (
            <section key={stage.id} className="mb-5">
              <h2 className="mb-2 border-b border-black/40 pb-1 text-[13pt] font-semibold">
                {stage.label}
              </h2>
              <ul className="space-y-1.5">
                {stageItems.map((item) => {
                  const origins = item.originRoadmaps
                    .map((id) => merged.originTitleById[id] ?? id)
                    .join(", ");
                  return (
                    <li
                      key={item.section.id}
                      className="print-row flex items-baseline justify-between gap-4 py-0.5"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="inline-block h-[14px] w-[14px] shrink-0 border border-black"
                        />
                        <span>{item.section.title}</span>
                      </span>
                      <span className="shrink-0 text-[9.5pt] tabular-nums">
                        {item.section.baseHours} hours
                        {origins ? ` — ${origins}` : ""}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}

export function PlanTrailClient(props: PlanTrailClientProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[960px] px-4 py-10 type-body text-ink-soft">
          Loading plan...
        </div>
      }
    >
      <PlanTrailInner {...props} />
    </Suspense>
  );
}

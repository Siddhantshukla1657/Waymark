"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useWaymark } from "@/components/layout/StorageProvider";
import {
  buildAllSectionsMap,
  computePlanSummary,
  computeRoadmapSummary,
} from "@/engine/plan-summary";
import {
  organizePlansForDisplay,
  resolveContinuePlan,
} from "@/storage/plans";
import type {
  RoadmapKind,
  Section,
  SectionKind,
  SectionState,
} from "@/engine/types";
import { KindGlyph, StateBadge } from "@/components/trail/SectionMarker";
import { Blaze } from "@/components/ui/Blaze";
import { RoadmapEmblem } from "@/components/ui/Emblems";
import { primaryButtonClass } from "@/components/ui/Controls";
import { Icon } from "@/components/ui/Icons";

export interface DirectorySectionMeta {
  sectionId: string;
  orderHint: number;
  minPath: boolean;
  trackId?: string;
}

export interface DirectoryRoadmapPreview {
  id: string;
  title: string;
  kind: RoadmapKind;
  audience: string;
  estimatedWeeksAt8h: string;
  live: boolean;
  totalHours: number;
  sections: Section[];
  sectionMeta?: DirectorySectionMeta[];
}

interface HomeDirectoryProps {
  roadmaps: DirectoryRoadmapPreview[];
  showHero?: boolean;
}

const KIND_LABELS: Record<SectionKind, string> = {
  learn: "Learn",
  practice: "Practice",
  project: "Project",
  gear: "Gear",
  checkpoint: "Checkpoint",
};

const SESSION_ANIM_KEY = "waymark:home-preview-played";

function formatWeeksRange(raw: string): string {
  return raw.replace(/\s*wk$/i, "").replace(/^~/, "");
}

export function HomeDirectory({
  roadmaps,
  showHero = true,
}: HomeDirectoryProps) {
  const { snapshot, hydrated } = useWaymark();
  const liveRoadmaps = useMemo(
    () => roadmaps.filter((r) => r.live),
    [roadmaps]
  );
  const roadmapById = useMemo(
    () => new Map(liveRoadmaps.map((r) => [r.id, r])),
    [liveRoadmaps]
  );
  const allSectionsById = useMemo(
    () => buildAllSectionsMap(liveRoadmaps),
    [liveRoadmaps]
  );
  const [previewId, setPreviewId] = useState<string>(
    () =>
      liveRoadmaps.find((r) => r.id === "backend")?.id ??
      liveRoadmaps[0]?.id ??
      "backend"
  );
  const [animateStaged, setAnimateStaged] = useState(false);
  const [hasSwappedPreview, setHasSwappedPreview] = useState(false);

  // Trigger the single staged preview animation once per session on Home (ui-design.md §6.1)
  useEffect(() => {
    if (!showHero || typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isNarrow = window.matchMedia("(max-width: 959px)").matches;
    if (prefersReduced || isNarrow) return;

    try {
      if (window.sessionStorage.getItem(SESSION_ANIM_KEY)) {
        return;
      }
      window.sessionStorage.setItem(SESSION_ANIM_KEY, "1");
      setAnimateStaged(true);
      const timer = window.setTimeout(() => setAnimateStaged(false), 1300);
      return () => window.clearTimeout(timer);
    } catch {
      // sessionStorage unavailable
    }
  }, [showHero]);

  const completedMap = hydrated ? snapshot.progress.completed : {};
  const assumedSet = useMemo(
    () => new Set(hydrated ? snapshot.progress.assumedKnown : []),
    [hydrated, snapshot.progress.assumedKnown]
  );

  const organizedPlans = useMemo(
    () =>
      hydrated ? organizePlansForDisplay(snapshot.plans.plans) : [],
    [hydrated, snapshot.plans.plans]
  );

  const continueTarget = useMemo(() => {
    if (!hydrated || Object.keys(completedMap).length === 0) return null;

    const { plan, roadmapId } = resolveContinuePlan(
      snapshot.plans.plans,
      snapshot.settings.lastPlanId,
      snapshot.settings.lastRoadmapId,
      snapshot.settings.lastSectionPlanId
    );

    if (plan && plan.roadmapIds.length >= 2) {
      const summary = computePlanSummary(
        plan,
        roadmapById,
        allSectionsById,
        completedMap,
        assumedSet
      );
      if (summary) {
        const planHref = `/plans/view/?id=${encodeURIComponent(plan.id)}`;
        return {
          title: plan.name,
          isMerged: true,
          nextUp: summary.nextUp,
          doneCount: summary.doneCount,
          totalCount: summary.totalCount,
          primaryHref: planHref,
          planHref,
        };
      }
    }

    const resolvedRoadmapId = roadmapId ?? liveRoadmaps[0]?.id ?? null;
    const targetRoadmap =
      (resolvedRoadmapId ? roadmapById.get(resolvedRoadmapId) : undefined) ??
      liveRoadmaps[0];
    if (!targetRoadmap) return null;

    const matchingSingular =
      plan && plan.roadmapIds.length === 1 && plan.roadmapIds[0] === targetRoadmap.id
        ? plan
        : undefined;
    const summary = computeRoadmapSummary(
      targetRoadmap,
      completedMap,
      assumedSet,
      matchingSingular
        ? {
            hoursPerWeek: matchingSingular.hoursPerWeek,
            minPathOnly: matchingSingular.minPathOnly,
            selectedTracks: matchingSingular.selectedTracks?.[targetRoadmap.id],
            deadline: matchingSingular.deadline,
          }
        : undefined
    );
    const trailHref = `/roadmaps/${targetRoadmap.id}/`;
    const primaryHref = summary.nextUp.primary
      ? `/roadmaps/${targetRoadmap.id}/${summary.nextUp.primary.id}/`
      : trailHref;

    return {
      title: matchingSingular?.name ?? targetRoadmap.title,
      isMerged: false,
      nextUp: summary.nextUp,
      doneCount: summary.doneCount,
      totalCount: summary.totalCount,
      primaryHref,
      planHref: trailHref,
    };
  }, [
    hydrated,
    completedMap,
    assumedSet,
    snapshot.plans.plans,
    snapshot.settings.lastPlanId,
    snapshot.settings.lastRoadmapId,
    snapshot.settings.lastSectionPlanId,
    liveRoadmaps,
    roadmapById,
    allSectionsById,
  ]);

  const activePreview =
    liveRoadmaps.find((r) => r.id === previewId) ?? liveRoadmaps[0] ?? null;

  const techRoadmaps = roadmaps.filter((r) => r.kind === "tech");
  const craftRoadmaps = roadmaps.filter((r) => r.kind === "craft");

  function handleSelectPreview(id: string) {
    if (id !== previewId) {
      setAnimateStaged(false);
      setHasSwappedPreview(true);
      setPreviewId(id);
    }
  }

  function renderGroup(
    label: string,
    items: DirectoryRoadmapPreview[],
    isFirst: boolean
  ) {
    return (
      <section
        aria-labelledby={`group-${label.toLowerCase()}`}
        className={isFirst ? (showHero ? "pt-14" : "pt-6") : "pt-12"}
      >
        <h2
          id={`group-${label.toLowerCase()}`}
          className="type-h2 mb-2 text-ink"
        >
          {label}
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {items.map((rm) => {
            const doneCount = rm.live
              ? rm.sections.filter((s) =>
                  Object.prototype.hasOwnProperty.call(completedMap, s.id)
                ).length
              : 0;
            const isPreviewed = activePreview?.id === rm.id;
            const pct =
              rm.sections.length > 0
                ? Math.round((doneCount / rm.sections.length) * 100)
                : 0;

            return (
              <li
                key={rm.id}
                onMouseEnter={() => {
                  if (rm.live) handleSelectPreview(rm.id);
                }}
              >
                {rm.live ? (
                  <Link
                    href={`/roadmaps/${rm.id}/`}
                    onFocus={() => handleSelectPreview(rm.id)}
                    className={`group relative flex min-h-[72px] items-center justify-between gap-4 py-3 pr-3 transition-colors duration-120 hover:bg-panel-hover ${
                      isPreviewed
                        ? "border-l-[3px] border-ink pl-[13px]"
                        : "pl-4"
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <RoadmapEmblem roadmapId={rm.id} size={40} />
                      <div className="min-w-0 flex-1">
                        <span className="block font-display text-[24px] font-semibold leading-[28px] text-ink decoration-2 underline-offset-4 group-hover:underline group-focus-visible:underline">
                          {rm.title}
                        </span>
                        <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <span className="text-[15px] leading-[22px] text-ink-soft">
                            {rm.audience}
                          </span>
                          {hydrated && doneCount > 0 && (
                            <span className="type-small shrink-0 text-ink-soft tabular-nums">
                              {doneCount} of {rm.sections.length} completed
                            </span>
                          )}
                        </div>
                        {hydrated && doneCount > 0 && (
                          <div
                            aria-hidden="true"
                            className="mt-2 h-[4px] w-full overflow-hidden rounded-[2px] bg-line"
                          >
                            <div
                              style={{ width: `${pct}%` }}
                              className="h-full bg-done"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="block font-display text-[24px] font-semibold leading-[28px] text-ink tabular-nums">
                        {formatWeeksRange(rm.estimatedWeeksAt8h)}
                      </span>
                      <span className="type-small block text-ink-soft">
                        weeks at 8 hours a week
                      </span>
                    </div>
                  </Link>
                ) : (
                  <div className="flex min-h-[72px] items-center justify-between gap-4 py-3 pl-4 pr-3 text-ink-soft">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <RoadmapEmblem
                        roadmapId={rm.id}
                        size={40}
                        className="opacity-60"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="block font-display text-[24px] font-semibold leading-[28px] text-ink-soft">
                          {rm.title}
                        </span>
                        <span className="mt-0.5 block text-[15px] leading-[22px] text-ink-soft">
                          {rm.audience}
                        </span>
                      </div>
                    </div>
                    <span className="type-small shrink-0 text-ink-soft">
                      Coming soon
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  function renderSampleTrail(preview: DirectoryRoadmapPreview, limit: number) {
    const sampleSections = preview.sections.slice(0, limit);
    return (
      <div
        key={hasSwappedPreview ? preview.id : "initial-preview"}
        className={hasSwappedPreview ? "animate-preview-swap" : ""}
      >
        <div className="mb-4 space-y-1">
          <div className="type-small text-ink-soft">Sample trail</div>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="type-h2 text-ink">{preview.title}</h2>
            <Link
              href={`/roadmaps/${preview.id}/`}
              className="type-small font-medium text-link hover:underline"
            >
              Open trail
            </Link>
          </div>
        </div>

        {/* Real trail column geometry: x=8 blaze gutter, x=36 line/marker, x=68 content */}
        <ol aria-hidden="true" className="relative">
          {/* Continuous trail line behind markers */}
          <div
            className={`trail-line-base pointer-events-none absolute top-[20px] bottom-[20px] left-[35px] w-[2px] bg-line ${
              animateStaged ? "animate-home-line" : ""
            }`}
          />
          {sampleSections.length >= 2 && (
            <div
              style={{ height: "64px" }}
              className={`trail-line-done pointer-events-none absolute top-[24px] left-[34.5px] w-[3px] bg-done ${
                animateStaged ? "animate-home-line" : ""
              }`}
            />
          )}

          {sampleSections.map((sec, idx) => {
            const state: SectionState =
              idx < 2 ? "completed" : idx === 2 ? "next-up" : "not-started";
            const markerDelayMs = animateStaged ? idx * 90 + 90 : 0;
            const blazeDelayMs =
              animateStaged && idx === 0
                ? 700
                : animateStaged && idx === 1
                  ? 820
                  : animateStaged && idx === 2
                    ? 960
                    : 0;

            return (
              <li
                key={sec.id}
                className={`relative flex min-h-[60px] items-center rounded-[4px] py-2 pr-3 ${
                  state === "next-up" ? "bg-panel" : ""
                }`}
              >
                {/* Blaze gutter at x=8px */}
                <div className="absolute left-[8px] flex w-[12px] items-center justify-center">
                  {state === "completed" && (
                    <span
                      style={
                        animateStaged
                          ? { animationDelay: `${blazeDelayMs}ms` }
                          : undefined
                      }
                      className={animateStaged ? "animate-blaze-wipe" : ""}
                    >
                      <Blaze variant="done" size="standard" />
                    </span>
                  )}
                  {state === "next-up" && (
                    <span
                      style={
                        animateStaged
                          ? { animationDelay: `${blazeDelayMs}ms` }
                          : undefined
                      }
                      className={animateStaged ? "animate-blaze-settle" : ""}
                    >
                      <Blaze variant="next" size="standard" />
                    </span>
                  )}
                </div>

                {/* Marker centered at x=36px */}
                <div
                  style={
                    animateStaged
                      ? { animationDelay: `${markerDelayMs}ms` }
                      : undefined
                  }
                  className={`absolute left-[26px] z-10 flex h-[20px] w-[20px] items-center justify-center ${
                    animateStaged ? "animate-preview-swap" : ""
                  }`}
                >
                  <KindGlyph kind={sec.kind} state={state} size={20} />
                </div>

                {/* Content starting at x=68px */}
                <div className="flex min-w-0 flex-1 items-center justify-between gap-3 pl-[68px]">
                  <div className="min-w-0 flex-1">
                    <span className="type-row block text-ink">{sec.title}</span>
                    <span className="type-small mt-0.5 flex items-center gap-[12px] text-ink-soft tabular-nums">
                      <span>{KIND_LABELS[sec.kind]}</span>
                      <span>{sec.baseHours} hours</span>
                    </span>
                  </div>
                  {state === "next-up" && (
                    <span
                      style={
                        animateStaged
                          ? { animationDelay: `${blazeDelayMs}ms` }
                          : undefined
                      }
                      className={animateStaged ? "animate-preview-swap" : ""}
                    >
                      <StateBadge state="next-up" />
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <p className="type-small mt-4 border-t border-line pt-3 text-ink-soft">
          Sample progress. Yours starts when you do.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 md:px-8 lg:py-12">
      {showHero && (
        <aside
          role="note"
          aria-label="Browser storage notice"
          className="mb-8 flex items-start gap-3 rounded-[6px] border border-line-strong border-l-4 border-l-next bg-panel px-4 py-3 text-[15px] leading-[22px] text-ink"
        >
          <Icon name="info" size={20} className="mt-0.5 text-ink" />
          <p className="min-w-0">
            <strong className="font-semibold">Local browser storage:</strong>{" "}
            This app stores your data in browser storage. Please grant storage
            permission, and export periodically from{" "}
            <Link
              href="/backup/"
              className="font-medium text-link underline underline-offset-2 hover:opacity-80"
            >
              Backup
            </Link>{" "}
            to avoid losing your data on a browser reset or cache clear.
          </p>
        </aside>
      )}

      {/* Returning student Continue block (ui-design.md §6.1) */}
      {continueTarget && (
        <section
          aria-labelledby="continue-heading"
          className="mb-10 rounded-[8px] bg-panel p-6"
        >
          <div className="flex min-h-[64px] flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 id="continue-heading" className="type-h3 text-ink-soft">
                Continue
              </h2>
              {continueTarget.nextUp.primary ? (
                <>
                  <p className="type-h2 text-ink">
                    {continueTarget.nextUp.primary.title}
                  </p>
                  <p className="type-small flex flex-wrap gap-x-[12px] text-ink-soft tabular-nums">
                    <span>{continueTarget.title}</span>
                    <span>
                      {KIND_LABELS[continueTarget.nextUp.primary.kind]}
                    </span>
                    <span>
                      {continueTarget.nextUp.primary.baseHours} hours
                    </span>
                  </p>
                </>
              ) : (
                <>
                  <p className="type-h2 text-ink">
                    All {continueTarget.title} sections completed
                  </p>
                  <p className="type-small text-ink-soft tabular-nums">
                    {continueTarget.doneCount} of {continueTarget.totalCount}{" "}
                    completed
                  </p>
                </>
              )}
            </div>

            <Link
              href={continueTarget.primaryHref}
              className={primaryButtonClass}
            >
              {continueTarget.nextUp.primary
                ? "Continue learning"
                : continueTarget.isMerged
                  ? "Review plan"
                  : "Review trail"}
            </Link>
          </div>

          {organizedPlans.length > 0 && (
            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <h3 className="type-small font-semibold text-ink-soft">
                  My plans
                </h3>
                <Link
                  href="/plans/"
                  className="type-small font-medium text-link hover:underline"
                >
                  All plans
                </Link>
              </div>
              <ul className="divide-y divide-line">
                {organizedPlans.slice(0, 3).map((plan) => {
                  const href =
                    plan.roadmapIds.length >= 2
                      ? `/plans/view/?id=${encodeURIComponent(plan.id)}`
                      : `/roadmaps/${plan.roadmapIds[0]}/`;
                  return (
                    <li
                      key={plan.id}
                      className="flex items-center justify-between gap-3 py-2"
                    >
                      <Link
                        href={href}
                        className="type-body font-medium text-ink hover:underline"
                      >
                        {plan.name}
                      </Link>
                      <span className="type-small text-ink-soft tabular-nums">
                        {plan.hoursPerWeek} hours a week
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* 12-column grid (ui-design.md §6.1): cols 1-6 heading/directory, col 7 spacer, cols 8-12 preview */}
      <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-[32px] lg:items-start">
        <div className="lg:col-span-6">
          {showHero && (
            <header>
              <h1 className="type-display mb-[24px] text-ink">
                Pick where you&apos;re going.
              </h1>
              <p className="max-w-[44ch] text-[18px] font-normal leading-[28px] text-ink-soft">
                Every roadmap is an ordered path with notes for each section.
                The next step is always marked.
              </p>
            </header>
          )}

          {renderGroup("Technology", techRoadmaps, true)}
          {renderGroup("Craft", craftRoadmaps, false)}
        </div>

        <div className="hidden lg:block lg:col-span-1" aria-hidden="true" />

        {activePreview && (
          <aside
            aria-label={`${activePreview.title} sample trail`}
            className="lg:col-span-5 lg:sticky lg:top-8"
          >
            <div className="hidden lg:block">
              {renderSampleTrail(activePreview, 6)}
            </div>
            <div className="lg:hidden">
              {renderSampleTrail(activePreview, 4)}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

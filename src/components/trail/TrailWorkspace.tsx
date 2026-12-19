"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useWaymark } from "@/components/layout/StorageProvider";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { computeNextUp } from "@/engine/next-up";
import {
  computePlanTimeline,
  getAssumedKnownCandidates,
  type PlannedSection,
} from "@/engine/planner";
import type {
  ExperienceLevel,
  OrderedRoadmapSection,
  SectionKind,
  SectionState,
  Stage,
  Track,
} from "@/engine/types";
import type { StoredPlan } from "@/storage/schema";
import { KindGlyph, StateBadge } from "./SectionMarker";
import { TimelineBar } from "./TimelineBar";
import { Blaze } from "@/components/ui/Blaze";
import { RoadmapEmblem } from "@/components/ui/Emblems";
import { Icon } from "@/components/ui/Icons";
import {
  Checkbox,
  Dialog,
  NumberStepper,
  SegmentedControl,
  Switch,
  primaryButtonClass,
  secondaryButtonClass,
  textButtonClass,
} from "@/components/ui/Controls";

interface TrailWorkspaceProps {
  roadmapId: string;
  roadmapTitle: string;
  roadmapAudience: string;
  reviewedBy?: string;
  tracks?: Track[];
  orderedSections: OrderedRoadmapSection[];
  activeSectionId?: string;
  children?: React.ReactNode;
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

function PlanQueryWatcher({
  onPlanId,
}: {
  onPlanId: (planId: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const planId = searchParams.get("plan");
  useEffect(() => {
    onPlanId(planId);
  }, [planId, onPlanId]);
  return null;
}

export function TrailWorkspace({
  roadmapId,
  roadmapTitle,
  roadmapAudience,
  reviewedBy,
  tracks,
  orderedSections,
  activeSectionId,
  children,
}: TrailWorkspaceProps) {
  const router = useRouter();
  const {
    snapshot,
    hydrated,
    searchOpen,
    markCompleted,
    unmarkCompleted,
    setShortcutsEnabled,
    recordRoadmapVisit,
    recordPlanVisit,
    recordSectionOpen,
    savePlan,
    setAssumedKnown,
  } = useWaymark();

  const [queryPlanId, setQueryPlanId] = useState<string | null>(null);

  const [tab, setTab] = useState<"trail" | "notes" | "plan">("trail");
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [backupDismissed, setBackupDismissed] = useState(false);
  const [hoursDraft, setHoursDraft] = useState<string>("8");
  const [hoursError, setHoursError] = useState<string | null>(null);
  const [pendingAssumed, setPendingAssumed] = useState<string[] | null>(null);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [isWideDesktop, setIsWideDesktop] = useState(true);
  const [headerCollapsed, setHeaderCollapsed] = useState(false);
  const [justCompletedId, setJustCompletedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 1200px)");
    setIsWideDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsWideDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const rowRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const mainHeaderRef = useRef<HTMLDivElement | null>(null);
  const plannerPopoverRef = useRef<HTMLDivElement | null>(null);
  const plannerTriggerRef = useRef<HTMLButtonElement | null>(null);
  const panelContainerRef = useRef<HTMLElement | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const shortcutsEnabled = snapshot.settings.shortcutsEnabled !== false;

  useEffect(() => {
    if (!hydrated) return;
    const urlPlanId =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("plan")
        : null;
    const validPlan =
      urlPlanId && snapshot.plans.plans.some((p) => p.id === urlPlanId)
        ? urlPlanId
        : null;
    if (activeSectionId) {
      recordSectionOpen(activeSectionId, validPlan, roadmapId);
    } else if (validPlan) {
      recordPlanVisit(validPlan);
    } else {
      recordRoadmapVisit(roadmapId);
    }
  }, [
    hydrated,
    roadmapId,
    activeSectionId,
    queryPlanId,
    recordPlanVisit,
    recordRoadmapVisit,
    recordSectionOpen,
  ]);

  const activeQueryPlan = useMemo(() => {
    if (!hydrated || !queryPlanId) return null;
    return snapshot.plans.plans.find((p) => p.id === queryPlanId) ?? null;
  }, [hydrated, queryPlanId, snapshot.plans.plans]);

  const planSuffix = activeQueryPlan
    ? `?plan=${encodeURIComponent(activeQueryPlan.id)}`
    : "";

  const panelCloseHref = activeQueryPlan
    ? `/plans/view/?id=${encodeURIComponent(activeQueryPlan.id)}`
    : `/roadmaps/${roadmapId}/`;

  // Observe main header visibility for 56px collapsed sticky bar (ui-design.md §6.2)
  useEffect(() => {
    const el = mainHeaderRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setHeaderCollapsed(!entries[0].isIntersecting);
      },
      { threshold: 0, rootMargin: "-16px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Move focus to panel title without scrolling the trail (ui-design.md §10)
  useEffect(() => {
    if (!activeSectionId || !panelContainerRef.current) return;
    panelContainerRef.current.scrollTop = 0;
    const titleEl =
      panelContainerRef.current.querySelector<HTMLElement>("[data-panel-title]");
    if (titleEl) {
      const t = window.setTimeout(
        () => titleEl.focus({ preventScroll: true }),
        20
      );
      return () => window.clearTimeout(t);
    }
  }, [activeSectionId]);

  // Close desktop planner popover on outside click or Esc
  useEffect(() => {
    if (!plannerOpen) return;
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        plannerPopoverRef.current?.contains(target) ||
        plannerTriggerRef.current?.contains(target)
      ) {
        return;
      }
      setPlannerOpen(false);
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setPlannerOpen(false);
        plannerTriggerRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onEsc);
    };
  }, [plannerOpen]);

  const activePlan: StoredPlan = useMemo(() => {
    const existing = hydrated
      ? snapshot.plans.plans.find(
          (p) => p.roadmapIds.length === 1 && p.roadmapIds[0] === roadmapId
        )
      : undefined;
    if (existing) return existing;
    const now = "2026-12-16T00:00:00Z";
    return {
      id: `plan-${roadmapId}`,
      name: roadmapTitle,
      roadmapIds: [roadmapId],
      weights: { [roadmapId]: 100 },
      hoursPerWeek: 8,
      levels: { [roadmapId]: "new" },
      minPathOnly: false,
      createdAt: now,
      updatedAt: now,
    };
  }, [hydrated, snapshot.plans.plans, roadmapId, roadmapTitle]);

  useEffect(() => {
    setHoursDraft(String(activePlan.hoursPerWeek));
  }, [activePlan.hoursPerWeek]);

  const completedMap = hydrated ? snapshot.progress.completed : {};
  const personalNotesMap = hydrated ? snapshot.notes.notes : {};
  const assumedSet = useMemo(
    () => new Set(hydrated ? snapshot.progress.assumedKnown : []),
    [hydrated, snapshot.progress.assumedKnown]
  );

  // Track selection for roadmaps with tracks (e.g. Cybersecurity)
  const selectedTrackIds = useMemo(() => {
    if (!tracks || tracks.length === 0) return null;
    const saved = activePlan.selectedTracks?.[roadmapId];
    if (saved !== undefined) return saved;
    const activeSecTrack = orderedSections.find(
      (o) => o.section.id === activeSectionId
    )?.trackId;
    if (activeSecTrack) return [activeSecTrack];
    return tracks.map((t) => t.id);
  }, [tracks, activePlan.selectedTracks, roadmapId, orderedSections, activeSectionId]);

  const trackScopedSections = useMemo(() => {
    if (!tracks || tracks.length === 0 || selectedTrackIds === null) {
      return orderedSections;
    }
    return orderedSections.filter(
      (item) => !item.trackId || selectedTrackIds.includes(item.trackId)
    );
  }, [tracks, selectedTrackIds, orderedSections]);

  const timeline = useMemo(
    () =>
      computePlanTimeline({
        sections: trackScopedSections,
        completed: completedMap,
        assumedKnown: assumedSet,
        hoursPerWeek: activePlan.hoursPerWeek,
        minPathOnly: activePlan.minPathOnly,
        deadline: activePlan.deadline,
      }),
    [
      trackScopedSections,
      completedMap,
      assumedSet,
      activePlan.hoursPerWeek,
      activePlan.minPathOnly,
      activePlan.deadline,
    ]
  );

  const visibleSections = useMemo(
    () => timeline.includedSections.map((p) => p.section),
    [timeline.includedSections]
  );

  const nextUp = useMemo(
    () => computeNextUp(visibleSections, completedMap, assumedSet),
    [visibleSections, completedMap, assumedSet]
  );

  const completedCount = useMemo(
    () =>
      visibleSections.filter((s) =>
        Object.prototype.hasOwnProperty.call(completedMap, s.id)
      ).length,
    [visibleSections, completedMap]
  );

  const totalCompletedEverywhere = hydrated
    ? Object.keys(snapshot.progress.completed).length
    : 0;

  const nextStage: Stage = nextUp.primary?.stage ?? "foundations";
  const activeStage: Stage | undefined = orderedSections.find(
    (s) => s.section.id === activeSectionId
  )?.section.stage;

  const [expandedStages, setExpandedStages] = useState<Record<Stage, boolean>>(() => {
    const defaults: Record<Stage, boolean> = {
      foundations: true,
      core: activeStage === "core" || nextStage === "core",
      depth: activeStage === "depth" || nextStage === "depth",
    };
    if (typeof window === "undefined") return defaults;
    try {
      const saved = window.sessionStorage.getItem(`waymark:stages:${roadmapId}`);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Record<Stage, boolean>>;
        return {
          foundations: parsed.foundations ?? defaults.foundations,
          core: (parsed.core ?? defaults.core) || activeStage === "core",
          depth: (parsed.depth ?? defaults.depth) || activeStage === "depth",
        };
      }
    } catch {
      // sessionStorage unavailable
    }
    return defaults;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.setItem(
        `waymark:stages:${roadmapId}`,
        JSON.stringify(expandedStages)
      );
    } catch {
      // sessionStorage unavailable
    }
  }, [roadmapId, expandedStages]);

  useEffect(() => {
    if (!hydrated) return;
    const stageToOpen = activeStage ?? nextUp.primary?.stage ?? "foundations";
    setExpandedStages((prev) =>
      prev[stageToOpen] ? prev : { ...prev, [stageToOpen]: true }
    );
  }, [hydrated, activeStage, nextUp.primary?.stage]);

  function triggerCompletion(secId: string, secTitle: string) {
    const isDone = Object.prototype.hasOwnProperty.call(completedMap, secId);
    if (isDone) {
      unmarkCompleted(secId, secTitle);
    } else {
      setJustCompletedId(secId);
      window.setTimeout(() => setJustCompletedId(null), 500);
      markCompleted(
        secId,
        secTitle,
        roadmapId,
        nextUp.primary?.id === secId
          ? nextUp.alternatives[0]?.title
          : nextUp.primary?.title,
        activeQueryPlan?.id
      );
    }
  }

  // Keyboard navigation (ui-design.md §5.1 & §10)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (searchOpen || plannerOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "Escape") {
        if (showShortcuts) {
          setShowShortcuts(false);
          return;
        }
        if (activeSectionId) {
          router.push(panelCloseHref, { scroll: Boolean(activeQueryPlan) });
        }
        return;
      }

      if (!shortcutsEnabled) return;

      if (e.key === "?") {
        e.preventDefault();
        setShowShortcuts((v) => !v);
        return;
      }

      if (tab !== "trail" || visibleSections.length === 0) return;

      if (e.key === "j" || e.key === "ArrowDown") {
        if (e.key === "ArrowDown" && !rowRefs.current.some((r) => r === target)) {
          return;
        }
        e.preventDefault();
        const nextIdx = Math.min(focusedIndex + 1, visibleSections.length - 1);
        setFocusedIndex(nextIdx);
        rowRefs.current[nextIdx]?.focus();
      } else if (e.key === "k" || e.key === "ArrowUp") {
        if (e.key === "ArrowUp" && !rowRefs.current.some((r) => r === target)) {
          return;
        }
        e.preventDefault();
        const prevIdx = Math.max(focusedIndex - 1, 0);
        setFocusedIndex(prevIdx);
        rowRefs.current[prevIdx]?.focus();
      } else if (e.key === "m") {
        const targetId = activeSectionId ?? visibleSections[focusedIndex]?.id;
        const sec = visibleSections.find((s) => s.id === targetId);
        if (!sec) return;
        e.preventDefault();
        triggerCompletion(sec.id, sec.title);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function updatePlan(patch: Partial<StoredPlan>) {
    savePlan({
      ...activePlan,
      ...patch,
      standalone: true,
      updatedAt: new Date().toISOString(),
    });
  }

  function handleHoursChange(val: string) {
    setHoursDraft(val);
    const num = Number(val);
    if (!val.trim() || Number.isNaN(num) || num < 1 || num > 80) {
      setHoursError("Enter a number between 1 and 80.");
      return;
    }
    setHoursError(null);
    updatePlan({ hoursPerWeek: Math.round(num) });
  }

  function handleLevelChange(level: ExperienceLevel) {
    updatePlan({
      levels: { ...activePlan.levels, [roadmapId]: level },
    });
    if (level === "new") {
      setPendingAssumed([]);
      setAssumedKnown([]);
      return;
    }
    const candidates = getAssumedKnownCandidates(orderedSections, level);
    setPendingAssumed(candidates);
  }

  function getSectionState(sectionId: string): SectionState {
    if (Object.prototype.hasOwnProperty.call(completedMap, sectionId)) {
      return "completed";
    }
    if (assumedSet.has(sectionId)) {
      return "assumed-known";
    }
    if (nextUp.primary?.id === sectionId) {
      return "next-up";
    }
    return "not-started";
  }

  const currentLevel: ExperienceLevel =
    activePlan.levels[roadmapId] ?? "new";

  const assumedSectionsInRoadmap = useMemo(
    () =>
      orderedSections
        .filter((item) => assumedSet.has(item.section.id))
        .map((item) => item.section),
    [orderedSections, assumedSet]
  );

  const hasDualForkView =
    Boolean(tracks && tracks.length > 1 && selectedTrackIds && selectedTrackIds.length > 1);

  const sectionTitleById = useMemo(
    () => new Map(orderedSections.map((o) => [o.section.id, o.section.title])),
    [orderedSections]
  );

  function renderPlannerForm() {
    return (
      <div className="space-y-5">
        <div>
          <label
            htmlFor="planner-hours"
            className="type-small mb-2 block font-semibold text-ink"
          >
            Pace
          </label>
          <NumberStepper
            id="planner-hours"
            value={hoursDraft}
            min={1}
            max={80}
            step={1}
            unitLabel="hours a week"
            error={hoursError}
            errorId="planner-hours-error"
            onChange={handleHoursChange}
          />
        </div>

        <div className="space-y-2">
          <span className="type-small block font-semibold text-ink">
            Experience level
          </span>
          <SegmentedControl
            label="Experience level"
            value={currentLevel}
            onChange={handleLevelChange}
            options={[
              { value: "new", label: "New" },
              { value: "some_experience", label: "Some experience" },
              { value: "comfortable", label: "Comfortable" },
            ]}
          />
        </div>

        {pendingAssumed && pendingAssumed.length > 0 && (
          <div className="space-y-3 rounded-[4px] border border-line bg-panel p-4">
            <p className="type-small font-medium text-ink">
              Mark these sections as assumed known?
            </p>
            <ul className="max-h-[160px] space-y-2 overflow-y-auto">
              {pendingAssumed.map((id) => {
                const title = sectionTitleById.get(id) ?? id;
                return (
                  <li key={id} className="flex items-center gap-2.5">
                    <Checkbox
                      id={`assume-pop-${id}`}
                      checked={pendingAssumed.includes(id)}
                      onChange={(checked) => {
                        if (checked) {
                          setPendingAssumed([...pendingAssumed, id]);
                        } else {
                          setPendingAssumed(
                            pendingAssumed.filter((x) => x !== id)
                          );
                        }
                      }}
                    />
                    <label
                      htmlFor={`assume-pop-${id}`}
                      className="type-small cursor-pointer text-ink"
                    >
                      {title}
                    </label>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAssumedKnown(pendingAssumed);
                  setPendingAssumed(null);
                }}
                className={`${primaryButtonClass} min-h-[36px] px-3 text-[14px]`}
              >
                Apply ({pendingAssumed.length})
              </button>
              <button
                type="button"
                onClick={() => setPendingAssumed(null)}
                className="type-small text-ink-soft hover:text-ink"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="planner-deadline"
            className="type-small mb-1.5 block font-semibold text-ink"
          >
            Target deadline
          </label>
          <div className="flex gap-2">
            <input
              id="planner-deadline"
              type="date"
              value={activePlan.deadline ?? ""}
              onChange={(e) =>
                updatePlan({ deadline: e.target.value || undefined })
              }
              className="min-h-[44px] flex-1 rounded-[4px] border border-line-strong bg-paper px-3 text-[16px] text-ink"
            />
            {activePlan.deadline && (
              <button
                type="button"
                onClick={() => updatePlan({ deadline: undefined })}
                className="min-h-[44px] rounded-[4px] border border-line-strong px-3 text-[14px] font-medium text-ink hover:bg-panel-hover"
              >
                Clear
              </button>
            )}
          </div>
          <p className="type-small mt-1.5 text-ink-soft">
            Optional. Used to check whether the plan fits.
          </p>
        </div>

        {assumedSectionsInRoadmap.length > 0 && (
          <div className="space-y-2 border-t border-line pt-4">
            <span className="type-small block font-semibold text-ink">
              Assumed known
            </span>
            <ul className="max-h-[140px] space-y-1.5 overflow-y-auto">
              {assumedSectionsInRoadmap.map((sec) => (
                <li
                  key={sec.id}
                  className="flex items-center justify-between gap-2 text-[14px] leading-[20px]"
                >
                  <span className="truncate text-ink">{sec.title}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setAssumedKnown(
                        snapshot.progress.assumedKnown.filter(
                          (x) => x !== sec.id
                        )
                      )
                    }
                    className={`${textButtonClass} shrink-0 text-[14px]`}
                  >
                    Undo
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="type-small border-t border-line pt-3 text-ink tabular-nums">
          {timeline.allDone
            ? "All sections completed."
            : `${timeline.lowWeeks} to ${timeline.highWeeks} weeks at ${activePlan.hoursPerWeek} hours a week (${timeline.remainingHours} hours left)`}
        </p>
      </div>
    );
  }

  function renderTrailRow(
    item: PlannedSection,
    globalIdx: number,
    stageTotal: number,
    indexInStage: number
  ) {
    const sec = item.section;
    const state = getSectionState(sec.id);
    const isSelected = activeSectionId === sec.id;
    const isJustDone = justCompletedId === sec.id && state === "completed";

    return (
      <li key={sec.id} className="relative">
        <Link
          ref={(el) => {
            rowRefs.current[globalIdx] = el;
          }}
          href={`/roadmaps/${roadmapId}/${sec.id}/${planSuffix}`}
          scroll={false}
          onFocus={() => setFocusedIndex(globalIdx)}
          aria-label={`Section ${indexInStage + 1} of ${stageTotal}, ${sec.title}, ${KIND_LABELS[sec.kind].toLowerCase()}, ${sec.baseHours} hours, ${state.replace("-", " ")}.`}
          className={`group relative flex min-h-[60px] items-center justify-between gap-3 rounded-[4px] py-2.5 pr-3 transition-colors duration-120 ${
            isSelected
              ? "bg-panel-hover"
              : state === "next-up"
                ? "bg-panel hover:bg-panel-hover active:bg-panel-press"
                : "hover:bg-panel-hover active:bg-panel-press"
          }`}
        >
          {/* Blaze gutter: x=8px desktop (4px mobile) */}
          <span className="absolute left-[4px] flex w-[12px] items-center justify-center sm:left-[8px]">
            {state === "completed" && (
              <Blaze
                variant="done"
                size="standard"
                animate={isJustDone ? "wipe" : "none"}
              />
            )}
            {state === "next-up" && (
              <Blaze variant="next" size="standard" animate="settle" />
            )}
          </span>

          {/* Marker centered on trail line at x=36px desktop (28px mobile) */}
          <span className="absolute left-[18px] z-10 flex h-[20px] w-[20px] items-center justify-center sm:left-[26px]">
            <KindGlyph kind={sec.kind} state={state} size={20} />
          </span>

          {/* Content starting at x=68px desktop (54px mobile) */}
          <span className="min-w-0 flex-1 pl-[54px] sm:pl-[68px]">
            <span className="type-row block text-ink">{sec.title}</span>
            <span className="type-small mt-0.5 flex flex-wrap items-center gap-x-[12px] text-ink-soft tabular-nums">
              <span>{KIND_LABELS[sec.kind]}</span>
              <span>{sec.baseHours} hours</span>
              {item.trackId && tracks && (
                <span>
                  {tracks.find((t) => t.id === item.trackId)?.title ??
                    item.trackId}
                </span>
              )}
              {hydrated && personalNotesMap[sec.id] && <span>Note</span>}
              {item.includedByMinPathPrereq && item.requiredFor && (
                <span>Required for {item.requiredFor[0]}</span>
              )}
            </span>
          </span>

          {/* Right edge state badge / hover state word */}
          <StateBadge
            state={state}
            showOnHoverOnly={state !== "next-up"}
          />
        </Link>
      </li>
    );
  }

  return (
    <div
      className={`min-h-[calc(100vh-64px)] min-[960px]:grid ${
        activeSectionId
          ? "min-[960px]:grid-cols-[248px_minmax(0,1fr)] min-[1200px]:grid-cols-[248px_minmax(0,1fr)_480px]"
          : "min-[960px]:grid-cols-[248px_minmax(0,1fr)]"
      }`}
    >
      <Suspense fallback={null}>
        <PlanQueryWatcher onPlanId={setQueryPlanId} />
      </Suspense>
      {/* Left Navigation Rail: 248px, --panel, 24px padding (ui-design.md §6.2 & §9) */}
      <aside
        aria-label="Roadmap navigation"
        className="hidden border-r border-line bg-panel p-6 min-[960px]:sticky min-[960px]:top-0 min-[960px]:flex min-[960px]:h-[calc(100vh-64px)] min-[960px]:flex-col min-[960px]:justify-between min-[960px]:overflow-y-auto"
      >
        <div className="space-y-6">
          <div className="space-y-3 border-b border-line pb-5">
            <Link
              href="/roadmaps/"
              className="type-small inline-block font-medium text-link hover:underline"
            >
              All roadmaps
            </Link>
            <div className="flex items-center gap-3">
              <RoadmapEmblem roadmapId={roadmapId} size={40} />
              <div className="min-w-0">
                <h2 className="type-h3 text-ink">{roadmapTitle}</h2>
                {reviewedBy && (
                  <p className="type-small text-ink-soft">{reviewedBy}</p>
                )}
              </div>
            </div>
          </div>

          <nav
            role="tablist"
            aria-label="Roadmap views"
            className="space-y-1"
          >
            {(
              [
                { id: "trail", label: "Trail" },
                { id: "notes", label: `Notes (${visibleSections.length})` },
                { id: "plan", label: "Plan" },
              ] as const
            ).map((item) => {
              const selected = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(item.id)}
                  className={`flex min-h-[44px] w-full items-center px-3 text-left text-[16px] leading-[24px] transition-colors duration-120 ${
                    selected
                      ? "border-l-[3px] border-ink bg-paper/60 font-medium text-ink"
                      : "text-ink-soft hover:bg-panel-hover hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 border-t border-line pt-4">
          <div className="space-y-1">
            <Link
              href="/backup/"
              className="flex min-h-[40px] items-center gap-2 rounded-[4px] px-2 text-[14px] font-medium text-ink-soft hover:bg-panel-hover hover:text-ink"
            >
              <Icon name="backup" size={18} />
              <span>Backup</span>
            </Link>
            <button
              type="button"
              onClick={() => setShowShortcuts(true)}
              className="flex min-h-[40px] w-full items-center gap-2 rounded-[4px] px-2 text-left text-[14px] font-medium text-ink-soft hover:bg-panel-hover hover:text-ink"
            >
              <Icon name="keyboard" size={18} />
              <span>Keyboard shortcuts</span>
            </button>
          </div>
          <ThemeToggle fullWidth />
        </div>
      </aside>

      {/* Main Column: fluid, trail max 720px, left-aligned with 48px padding on 1200px+ */}
      <div className="min-w-0">
        {/* Sticky collapsed header (56px) when main header scrolls away (ui-design.md §6.2) */}
        {headerCollapsed && (
          <div className="sticky top-0 z-20 flex h-[56px] items-center justify-between gap-4 border-b border-line bg-paper px-4 sm:px-6 min-[1200px]:px-[48px]">
            <div className="flex min-w-0 items-baseline gap-4">
              <span className="type-h3 truncate text-ink">{roadmapTitle}</span>
              <span className="type-small hidden text-ink-soft tabular-nums sm:inline">
                {hydrated ? completedCount : 0} of {visibleSections.length}{" "}
                completed
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="type-small text-ink-soft tabular-nums">
                {timeline.allDone
                  ? "Completed"
                  : `${timeline.lowWeeks} to ${timeline.highWeeks} weeks`}
              </span>
              <button
                type="button"
                onClick={() => setPlannerOpen(true)}
                className={`${textButtonClass} text-[14px]`}
              >
                Change
              </button>
            </div>
          </div>
        )}

        <div className="max-w-[816px] px-4 py-6 sm:px-6 min-[960px]:px-8 min-[1200px]:px-[48px] min-[1200px]:py-8">
          {/* Mobile / Tablet tab strip (< 960px) */}
          <div
            role="tablist"
            aria-label="Roadmap views"
            className="mb-6 flex border-b border-line min-[960px]:hidden"
          >
            {(
              [
                { id: "trail", label: "Trail" },
                { id: "notes", label: "Notes" },
                { id: "plan", label: "Plan" },
              ] as const
            ).map((item) => {
              const selected = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(item.id)}
                  className={`relative min-h-[44px] px-4 text-[16px] font-medium ${
                    selected ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {item.label}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[3px] bg-ink"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {hydrated && totalCompletedEverywhere >= 10 && !backupDismissed && (
            <div
              role="status"
              className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-line bg-panel px-4 py-3 text-[14px] leading-[20px]"
            >
              <span>
                You&apos;ve marked {totalCompletedEverywhere} sections. Your
                progress lives only in this browser — keep a copy.
              </span>
              <div className="flex items-center gap-4">
                <Link
                  href="/backup/"
                  className="font-medium text-link hover:underline"
                >
                  Open Backup
                </Link>
                <button
                  type="button"
                  onClick={() => setBackupDismissed(true)}
                  className="text-ink-soft hover:text-ink"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Main Header (96px+) */}
          <header ref={mainHeaderRef} className="space-y-4 border-b border-line pb-6">
            <div className="space-y-1">
              <h1 className="type-display text-ink">{roadmapTitle}</h1>
              <p className="type-body text-ink-soft">{roadmapAudience}</p>
              <p className="type-body pt-1 font-medium text-ink tabular-nums">
                {hydrated ? completedCount : 0} of {visibleSections.length}{" "}
                completed
              </p>
            </div>

            <div className="relative">
              <TimelineBar
                sections={timeline.includedSections}
                completed={completedMap}
                assumedKnown={assumedSet}
                hoursPerWeek={activePlan.hoursPerWeek}
                lowWeeks={timeline.lowWeeks}
                highWeeks={timeline.highWeeks}
                allDone={timeline.allDone}
                deadline={activePlan.deadline}
                deadlineInPast={timeline.deadlineInPast}
                weeksUntilDeadline={timeline.weeksUntilDeadline}
                gapHoursPerWeek={timeline.gapHoursPerWeek}
                requiredHoursPerWeek={timeline.requiredHoursPerWeek}
                minPathOnly={activePlan.minPathOnly}
                minPathRequiredHoursPerWeek={
                  timeline.minPathRequiredHoursPerWeek
                }
                hydrated={hydrated}
                actionSlot={
                  <button
                    ref={plannerTriggerRef}
                    type="button"
                    aria-expanded={plannerOpen}
                    onClick={() => setPlannerOpen((v) => !v)}
                    className={`${textButtonClass} text-[14px]`}
                  >
                    Change
                  </button>
                }
              />

              {/* Desktop 1200px+ Planner Popover: 360px wide, 8px radius, 8px offset (ui-design.md §3.4 & §6.2) */}
              {plannerOpen && isWideDesktop && (
                <div
                  ref={plannerPopoverRef}
                  role="dialog"
                  aria-label="Planner settings"
                  className="absolute right-0 top-full z-30 mt-[8px] w-[360px] rounded-[8px] border border-line-strong bg-paper p-6"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="type-h3 text-ink">Adjust pace and level</h2>
                    <button
                      type="button"
                      aria-label="Close planner"
                      onClick={() => setPlannerOpen(false)}
                      className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[4px] text-ink-soft hover:bg-panel-hover hover:text-ink"
                    >
                      <Icon name="close" size={18} />
                    </button>
                  </div>
                  {renderPlannerForm()}
                </div>
              )}
            </div>

            {nextUp.alternatives.length > 0 && (
              <p className="type-small text-ink-soft">
                Also available:{" "}
                {nextUp.alternatives.map((alt, i) => (
                  <span key={alt.id}>
                    {i > 0 && ", "}
                    <Link
                      href={`/roadmaps/${roadmapId}/${alt.id}/${planSuffix}`}
                      scroll={false}
                      className="text-link hover:underline"
                    >
                      {alt.title}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </header>

          {/* Planner Dialog for screens < 1200px (ui-design.md §9) */}
          <Dialog
            open={plannerOpen && !isWideDesktop}
            onClose={() => setPlannerOpen(false)}
            titleId="planner-dialog-title"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 id="planner-dialog-title" className="type-h2 text-ink">
                  Adjust pace and level
                </h2>
                <button
                  type="button"
                  aria-label="Close planner"
                  onClick={() => setPlannerOpen(false)}
                  className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] text-ink hover:bg-panel-hover"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
              {renderPlannerForm()}
            </div>
          </Dialog>

          {/* Controls row (ui-design.md §6.2) */}
          {tab === "trail" && (
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-4">
              <div className="flex flex-wrap items-center gap-6">
                <Switch
                  id="min-path-switch"
                  label="Minimum path"
                  checked={activePlan.minPathOnly}
                  onChange={(checked) => updatePlan({ minPathOnly: checked })}
                />

                {tracks && tracks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="type-small font-medium text-ink-soft">
                      Track
                    </span>
                    <div className="inline-flex flex-wrap overflow-hidden rounded-[4px] border border-line-strong bg-paper">
                      {tracks.map((tr, idx) => {
                        const active =
                          selectedTrackIds?.length === 1 &&
                          selectedTrackIds[0] === tr.id;
                        return (
                          <button
                            key={tr.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              updatePlan({
                                selectedTracks: {
                                  ...activePlan.selectedTracks,
                                  [roadmapId]: [tr.id],
                                },
                              })
                            }
                            className={`min-h-[36px] px-3 text-[14px] font-medium transition-colors duration-120 ${
                              idx > 0 ? "border-l border-line-strong" : ""
                            } ${
                              active
                                ? "bg-ink text-paper"
                                : "text-ink hover:bg-panel-hover"
                            }`}
                          >
                            {tr.title.replace(/\s*\([^)]*\)/, "")}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        aria-pressed={selectedTrackIds?.length === tracks.length}
                        onClick={() =>
                          updatePlan({
                            selectedTracks: {
                              ...activePlan.selectedTracks,
                              [roadmapId]: tracks.map((t) => t.id),
                            },
                          })
                        }
                        className={`min-h-[36px] border-l border-line-strong px-3 text-[14px] font-medium transition-colors duration-120 ${
                          selectedTrackIds?.length === tracks.length
                            ? "bg-ink text-paper"
                            : "text-ink hover:bg-panel-hover"
                        }`}
                      >
                        Both
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedStages({
                      foundations: true,
                      core: true,
                      depth: true,
                    })
                  }
                  className={`${textButtonClass} text-[14px]`}
                >
                  Expand all
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedStages({
                      foundations: false,
                      core: false,
                      depth: false,
                    })
                  }
                  className={`${textButtonClass} text-[14px]`}
                >
                  Collapse all
                </button>
              </div>
            </div>
          )}

          {/* Plan Tab */}
          {tab === "plan" && (
            <section
              aria-labelledby="plan-tab-heading"
              className="mt-6 rounded-[8px] bg-panel p-6 sm:p-8"
            >
              <h2 id="plan-tab-heading" className="type-h2 mb-6 text-ink">
                Plan settings
              </h2>
              {renderPlannerForm()}
            </section>
          )}

          {/* Notes Tab */}
          {tab === "notes" && (
            <div className="mt-6 space-y-10">
              {visibleSections.map((sec, idx) => (
                <section
                  key={sec.id}
                  className="space-y-4 border-b border-line pb-10"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="type-h2 text-ink tabular-nums">
                      {idx + 1}. {sec.title}
                    </h2>
                    <Link
                      href={`/roadmaps/${roadmapId}/${sec.id}/${planSuffix}`}
                      scroll={false}
                      className={`${textButtonClass} text-[14px]`}
                    >
                      Open section
                    </Link>
                  </div>
                  <div
                    className="waymark-note"
                    dangerouslySetInnerHTML={{
                      __html: sec.quickNoteHtml ?? "",
                    }}
                  />
                </section>
              ))}
            </div>
          )}

          {/* Trail Tab */}
          {tab === "trail" && (
            <div className="mt-6 space-y-8">
              {STAGES.map((stage) => {
                // If dual fork view is active, render track sections inside fork lanes below
                const stageItems = timeline.includedSections.filter((s) => {
                  if (s.section.stage !== stage.id) return false;
                  if (hasDualForkView && s.trackId) return false;
                  return true;
                });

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

                // Compute last completed item index in this stage for 3px --done line segment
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
                  <section
                    key={stage.id}
                    aria-labelledby={`stage-${stage.id}`}
                  >
                    {/* Stage header: 64px tall, 16px round marker at x=36 (28px mobile), chevron rotates 90deg over 160ms */}
                    <button
                      id={`stage-${stage.id}`}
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
                      {/* 16px round stage marker on trail line */}
                      <span
                        aria-hidden="true"
                        className="absolute left-[20px] z-10 h-[16px] w-[16px] rounded-full border-2 border-ink bg-paper sm:left-[28px]"
                      />

                      <span className="flex items-center gap-2.5 pl-[54px] sm:pl-[68px]">
                        <Icon
                          name="chevron-right"
                          size={20}
                          className={`text-ink transition-transform duration-160 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                            isExpanded ? "rotate-90" : ""
                          }`}
                        />
                        <span className="type-h2 text-ink">{stage.label}</span>
                      </span>

                      <span className="type-small flex shrink-0 items-center gap-[16px] text-ink-soft tabular-nums">
                        <span>
                          {hydrated ? stageDone : 0} of {stageItems.length}{" "}
                          completed
                        </span>
                        <span className="hidden sm:inline">
                          {stageHours} hours
                        </span>
                      </span>
                    </button>

                    {/* Smooth 160ms disclosure height transition */}
                    <div
                      className={`grid transition-[grid-template-rows] duration-160 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                        isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ol className="relative py-1">
                          {/* Base 2px --line trail line */}
                          <div
                            aria-hidden="true"
                            className="trail-line-base pointer-events-none absolute top-0 bottom-0 left-[27px] w-[2px] bg-line sm:left-[35px]"
                          />
                          {/* 3px --done segment down to last completed item */}
                          {hydrated && lastCompletedIdx >= 0 && (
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

                          {stageItems.map((item, idx) => {
                            const globalIdx = visibleSections.findIndex(
                              (s) => s.id === item.section.id
                            );
                            return renderTrailRow(
                              item,
                              globalIdx,
                              stageItems.length,
                              idx
                            );
                          })}
                        </ol>
                      </div>
                    </div>
                  </section>
                );
              })}

              {/* Fork (tracks) when no track chosen */}
              {tracks && tracks.length > 0 && selectedTrackIds?.length === 0 && (
                <div className="relative flex min-h-[64px] items-center rounded-[4px] bg-panel py-3 pr-4">
                  <span
                    aria-hidden="true"
                    className="absolute left-[20px] z-10 h-[16px] w-[16px] rounded-full border-2 border-ink bg-paper sm:left-[28px]"
                  />
                  <div className="space-y-1 pl-[54px] sm:pl-[68px]">
                    <p className="type-h3 text-ink">Choose a track</p>
                    <p className="type-small text-ink-soft">
                      Pick {tracks.map((t) => t.title).join(" or ")} above to
                      continue along that specialization.
                    </p>
                  </div>
                </div>
              )}

              {/* Fork (tracks): 24px radius curve splitting into two 320px lanes with 48px gap at 1200px+ */}
              {hasDualForkView && tracks && selectedTrackIds && (
                <section aria-label="Track fork" className="pt-2">
                  {/* Fork marker */}
                  <div className="relative flex min-h-[48px] items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-[20px] z-10 h-[16px] w-[16px] rounded-full border-2 border-ink bg-paper sm:left-[28px]"
                    />
                    <span className="type-h3 pl-[54px] text-ink sm:pl-[68px]">
                      Choose a specialization track
                    </span>
                  </div>

                  {/* Desktop 24px radius SVG fork curve */}
                  <svg
                    aria-hidden="true"
                    width="404"
                    height="48"
                    viewBox="0 0 404 48"
                    fill="none"
                    className="hidden min-[1200px]:block"
                  >
                    <path
                      d="M36 0V8C36 21.2548 46.7452 32 60 32H380C393.255 32 404 42.7452 404 56"
                      stroke="var(--line)"
                      strokeWidth="2"
                    />
                    <path
                      d="M36 0V48"
                      stroke="var(--line)"
                      strokeWidth="2"
                    />
                  </svg>

                  <div className="grid gap-8 min-[1200px]:grid-cols-[320px_320px] min-[1200px]:gap-[48px]">
                    {tracks
                      .filter((t) => selectedTrackIds.includes(t.id))
                      .map((tr) => {
                        const laneItems = timeline.includedSections.filter(
                          (i) => i.trackId === tr.id
                        );
                        return (
                          <div key={tr.id} className="space-y-3">
                            <div className="border-b border-line pb-2">
                              <h3 className="type-h3 text-ink">{tr.title}</h3>
                              <p className="type-small text-ink-soft">
                                {tr.description}
                              </p>
                            </div>
                            <ol className="relative py-1">
                              <div
                                aria-hidden="true"
                                className="trail-line-base pointer-events-none absolute top-0 bottom-0 left-[27px] w-[2px] bg-line sm:left-[35px]"
                              />
                              {laneItems.map((item, idx) => {
                                const globalIdx = visibleSections.findIndex(
                                  (s) => s.id === item.section.id
                                );
                                return renderTrailRow(
                                  item,
                                  globalIdx,
                                  laneItems.length,
                                  idx
                                );
                              })}
                            </ol>
                          </div>
                        );
                      })}
                  </div>
                </section>
              )}

              {/* Optional depth disclosure under minimum path (ui-design.md §5.5) */}
              {timeline.optionalSections.length > 0 && (
                <section className="pt-4">
                  <button
                    type="button"
                    aria-expanded={showOptional}
                    onClick={() => setShowOptional((v) => !v)}
                    className="flex min-h-[48px] w-full items-center justify-between gap-4 border-b border-line py-2 text-left"
                  >
                    <span className="flex items-center gap-2">
                      <Icon
                        name="chevron-right"
                        size={18}
                        className={`text-ink-soft transition-transform duration-160 ${
                          showOptional ? "rotate-90" : ""
                        }`}
                      />
                      <span className="type-h3 text-ink-soft">
                        Optional depth ({timeline.optionalSections.length})
                      </span>
                    </span>
                    <span className="type-small text-ink-soft">
                      {showOptional ? "Hide" : "Show"}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-160 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                      showOptional ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="divide-y divide-line pt-2">
                        {timeline.optionalSections.map((opt) => (
                          <li key={opt.section.id}>
                            <Link
                              href={`/roadmaps/${roadmapId}/${opt.section.id}/${planSuffix}`}
                              scroll={false}
                              className="flex min-h-[44px] items-center justify-between gap-3 py-2 text-ink-soft hover:text-ink hover:underline"
                            >
                              <span className="type-body">{opt.section.title}</span>
                              <span className="type-small tabular-nums">
                                {opt.section.baseHours} hours
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Section Panel (480px docked >=1200, overlay 640-1199, full-screen sheet <640) */}
      {children && (
        <>
          <div
            aria-hidden="true"
            onClick={() =>
              router.push(panelCloseHref, { scroll: Boolean(activeQueryPlan) })
            }
            className="fixed inset-0 z-30 bg-scrim min-[1200px]:hidden"
          />
          <aside
            ref={panelContainerRef}
            aria-label="Section detail"
            onTouchStart={(e) => {
              touchStartYRef.current = e.touches[0]?.clientY ?? null;
            }}
            onTouchEnd={(e) => {
              const startY = touchStartYRef.current;
              const endY = e.changedTouches[0]?.clientY;
              if (
                startY !== null &&
                endY !== undefined &&
                startY < 140 &&
                endY - startY > 90 &&
                window.innerWidth < 640
              ) {
                router.push(panelCloseHref, {
                  scroll: Boolean(activeQueryPlan),
                });
              }
              touchStartYRef.current = null;
            }}
            className="fixed inset-0 z-40 overflow-y-auto bg-panel animate-sheet-up sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[80%] sm:max-w-[480px] sm:border-l sm:border-line-strong sm:animate-panel-slide min-[960px]:w-[480px] min-[1200px]:static min-[1200px]:z-auto min-[1200px]:w-auto min-[1200px]:max-w-none min-[1200px]:sticky min-[1200px]:top-0 min-[1200px]:h-screen"
          >
            {/* Mobile top drag handle indicator */}
            <div
              aria-hidden="true"
              className="mx-auto mt-2.5 h-[4px] w-[36px] rounded-[2px] bg-line-strong sm:hidden"
            />
            {children}
          </aside>
        </>
      )}

      {/* Keyboard shortcuts & settings dialog (ui-design.md §5.5 & §10) */}
      <Dialog
        open={showShortcuts}
        onClose={() => setShowShortcuts(false)}
        titleId="shortcuts-title"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 id="shortcuts-title" className="type-h2 text-ink">
              Keyboard shortcuts
            </h2>
            <button
              type="button"
              onClick={() => setShowShortcuts(false)}
              className={secondaryButtonClass}
            >
              Close
            </button>
          </div>

          <dl className="divide-y divide-line border-y border-line text-[15px] leading-[22px]">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-ink-soft">Next or previous section</dt>
              <dd className="font-mono text-ink">j / k or Arrows</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-ink-soft">Open focused section</dt>
              <dd className="font-mono text-ink">Enter</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-ink-soft">Toggle completed</dt>
              <dd className="font-mono text-ink">m</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-ink-soft">Open search</dt>
              <dd className="font-mono text-ink">/</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-ink-soft">Close panel or dialog</dt>
              <dd className="font-mono text-ink">Esc</dd>
            </div>
          </dl>

          <div className="flex items-center justify-between gap-4 pt-1">
            <Switch
              id="shortcuts-toggle"
              label="Enable keyboard shortcuts"
              checked={shortcutsEnabled}
              onChange={(enabled) => setShortcutsEnabled(enabled)}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
}

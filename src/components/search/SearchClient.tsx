"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useWaymark } from "@/components/layout/StorageProvider";
import { KindGlyph } from "@/components/trail/SectionMarker";
import { Icon } from "@/components/ui/Icons";
import { resolveContinuePlan } from "@/storage/plans";
import type { SectionKind, SectionState, Stage } from "@/engine/types";

export interface SearchIndexItem {
  id: string;
  title: string;
  kind: SectionKind;
  stage: Stage;
  baseHours: number;
  summary: string;
  noteText: string;
  roadmaps: { id: string; title: string }[];
}

interface SearchClientProps {
  items: SearchIndexItem[];
  roadmaps: { id: string; title: string }[];
}

const KIND_OPTIONS: { value: string; label: string }[] = [
  { value: "all", label: "All kinds" },
  { value: "learn", label: "Learn" },
  { value: "practice", label: "Practice" },
  { value: "project", label: "Project" },
  { value: "gear", label: "Gear" },
  { value: "checkpoint", label: "Checkpoint" },
];

const STAGE_OPTIONS: { value: string; label: string }[] = [
  { value: "all", label: "All stages" },
  { value: "foundations", label: "Foundations" },
  { value: "core", label: "Core" },
  { value: "depth", label: "Depth" },
];

/**
 * Shared search workspace for both the `/` modal dialog (ui-design.md §6.7)
 * and the standalone `/search/` route.
 */
export function SearchClient({
  items,
  roadmaps,
  variant = "page",
  onNavigate,
}: SearchClientProps & {
  variant?: "dialog" | "page";
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { snapshot, hydrated } = useWaymark();
  const [query, setQuery] = useState("");
  const [roadmapFilter, setRoadmapFilter] = useState<string>("all");
  const [kindFilter, setKindFilter] = useState<string>("all");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [onlyNotDone, setOnlyNotDone] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [openFilterMenu, setOpenFilterMenu] = useState<
    "roadmap" | "kind" | "stage" | null
  >(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const completedMap = hydrated ? snapshot.progress.completed : {};
  const assumedSet = useMemo(
    () => new Set(hydrated ? snapshot.progress.assumedKnown : []),
    [hydrated, snapshot.progress.assumedKnown]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (
        roadmapFilter !== "all" &&
        !item.roadmaps.some((r) => r.id === roadmapFilter)
      ) {
        return false;
      }
      if (kindFilter !== "all" && item.kind !== kindFilter) return false;
      if (stageFilter !== "all" && item.stage !== stageFilter) return false;
      if (
        onlyNotDone &&
        (Object.prototype.hasOwnProperty.call(completedMap, item.id) ||
          assumedSet.has(item.id))
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.noteText.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  }, [
    items,
    query,
    roadmapFilter,
    kindFilter,
    stageFilter,
    onlyNotDone,
    completedMap,
    assumedSet,
  ]);

  const displayed = variant === "dialog" ? filtered.slice(0, 40) : filtered;

  useEffect(() => {
    setActiveIndex(0);
  }, [query, roadmapFilter, kindFilter, stageFilter, onlyNotDone]);

  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => window.clearTimeout(t);
  }, []);

  const currentRouteRoadmapId = useMemo(() => {
    const match = pathname?.match(/^\/roadmaps\/([^/]+)/);
    return match?.[1] ?? null;
  }, [pathname]);

  const activeResolution = useMemo(
    () =>
      hydrated
        ? resolveContinuePlan(
            snapshot.plans.plans,
            snapshot.settings.lastPlanId,
            snapshot.settings.lastRoadmapId,
            snapshot.settings.lastSectionPlanId
          )
        : { plan: null, roadmapId: null },
    [
      hydrated,
      snapshot.plans.plans,
      snapshot.settings.lastPlanId,
      snapshot.settings.lastRoadmapId,
      snapshot.settings.lastSectionPlanId,
    ]
  );

  const getPreferredRoadmap = useCallback(
    (item: SearchIndexItem) => {
      if (roadmapFilter !== "all") {
        return (
          item.roadmaps.find((r) => r.id === roadmapFilter) ?? item.roadmaps[0]
        );
      }
      if (currentRouteRoadmapId) {
        const routeMatch = item.roadmaps.find(
          (r) => r.id === currentRouteRoadmapId
        );
        if (routeMatch) return routeMatch;
      }
      if (activeResolution.plan) {
        for (const rid of activeResolution.plan.roadmapIds) {
          const planMatch = item.roadmaps.find((r) => r.id === rid);
          if (planMatch) return planMatch;
        }
      }
      if (hydrated && snapshot.settings.lastRoadmapId) {
        const lastMatch = item.roadmaps.find(
          (r) => r.id === snapshot.settings.lastRoadmapId
        );
        if (lastMatch) return lastMatch;
      }
      return item.roadmaps[0];
    },
    [
      roadmapFilter,
      currentRouteRoadmapId,
      activeResolution.plan,
      hydrated,
      snapshot.settings.lastRoadmapId,
    ]
  );

  // Group under roadmap names only when more than one roadmap is represented (ui-design.md §6.7)
  const grouped = useMemo(() => {
    const represented = new Set<string>();
    for (const item of displayed) {
      const targetRm = getPreferredRoadmap(item);
      if (targetRm) represented.add(targetRm.id);
    }

    if (represented.size <= 1) {
      return [{ groupTitle: null as string | null, items: displayed }];
    }

    const groups = new Map<string, { title: string; items: SearchIndexItem[] }>();
    for (const item of displayed) {
      const rm = getPreferredRoadmap(item) ?? { id: "other", title: "Other" };
      const existing = groups.get(rm.id);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.set(rm.id, { title: rm.title, items: [item] });
      }
    }
    return Array.from(groups.values()).map((g) => ({
      groupTitle: g.title,
      items: g.items,
    }));
  }, [displayed, getPreferredRoadmap]);

  const flatItems = useMemo(
    () => grouped.flatMap((g) => g.items),
    [grouped]
  );

  function getHref(item: SearchIndexItem): string {
    const targetRoadmap = getPreferredRoadmap(item)?.id ?? "backend";
    const activePlan = activeResolution.plan;
    if (
      roadmapFilter === "all" &&
      !currentRouteRoadmapId &&
      activePlan &&
      activePlan.roadmapIds.length >= 2 &&
      activePlan.roadmapIds.includes(targetRoadmap)
    ) {
      return `/plans/view/?id=${encodeURIComponent(activePlan.id)}&section=${encodeURIComponent(item.id)}`;
    }
    return `/roadmaps/${targetRoadmap}/${item.id}/`;
  }

  function getItemState(id: string): SectionState {
    if (Object.prototype.hasOwnProperty.call(completedMap, id)) {
      return "completed";
    }
    if (assumedSet.has(id)) return "assumed-known";
    return "not-started";
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (flatItems.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, flatItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && flatItems[activeIndex]) {
      e.preventDefault();
      const target = flatItems[activeIndex];
      onNavigate?.();
      router.push(getHref(target));
    }
  }

  const activeRoadmapLabel =
    roadmapFilter === "all"
      ? "Roadmap"
      : (roadmaps.find((r) => r.id === roadmapFilter)?.title ?? "Roadmap");
  const activeKindLabel =
    kindFilter === "all"
      ? "Kind"
      : (KIND_OPTIONS.find((k) => k.value === kindFilter)?.label ?? "Kind");
  const activeStageLabel =
    stageFilter === "all"
      ? "Stage"
      : (STAGE_OPTIONS.find((s) => s.value === stageFilter)?.label ?? "Stage");

  return (
    <div
      onKeyDown={handleKeyDown}
      className={
        variant === "page"
          ? "mx-auto max-w-[760px] space-y-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
          : "flex max-h-[70vh] flex-col"
      }
    >
      {variant === "page" && (
        <header className="space-y-2">
          <h1 className="type-display text-ink">Search</h1>
          <p className="type-body text-ink-soft">
            Find any section across all {items.length} notes and roadmaps.
          </p>
        </header>
      )}

      {/* Input row: 56px high, 20px text, magnifier icon left, Esc hint right */}
      <div
        className={
          variant === "dialog"
            ? "border-b border-line"
            : "rounded-[8px] border border-line-strong bg-paper"
        }
      >
        <div className="flex h-[56px] items-center gap-3 px-4">
          <Icon name="search" size={20} className="text-ink-soft" />
          <label htmlFor={`search-query-${variant}`} className="sr-only">
            Search sections
          </label>
          <input
            ref={inputRef}
            id={`search-query-${variant}`}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls={`search-results-${variant}`}
            aria-activedescendant={
              flatItems[activeIndex]
                ? `search-opt-${variant}-${flatItems[activeIndex].id}`
                : undefined
            }
            placeholder="Search sections, topics, or notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-full min-w-0 flex-1 bg-transparent text-[20px] leading-[26px] text-ink placeholder:text-ink-soft outline-none focus:outline-none focus-visible:outline-none"
          />
          {variant === "dialog" && (
            <kbd className="hidden shrink-0 rounded-[4px] border border-line bg-panel px-2 py-0.5 text-[14px] leading-[20px] text-ink-soft sm:inline-block">
              Esc
            </kbd>
          )}
        </div>

        {/* Toggle filter row under input */}
        <div className="relative flex flex-wrap items-center gap-2 border-t border-line px-4 py-2.5">
          {/* Roadmap toggle */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openFilterMenu === "roadmap"}
              onClick={() =>
                setOpenFilterMenu((m) => (m === "roadmap" ? null : "roadmap"))
              }
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-[4px] border px-2.5 text-[14px] font-medium transition-colors duration-120 ${
                roadmapFilter !== "all"
                  ? "border-ink bg-ink text-paper"
                  : "border-line-strong bg-panel text-ink hover:bg-panel-hover"
              }`}
            >
              <span>{activeRoadmapLabel}</span>
              <Icon name="chevron-down" size={14} />
            </button>
            {openFilterMenu === "roadmap" && (
              <div className="absolute left-0 top-full z-30 mt-2 max-h-[240px] w-[220px] overflow-y-auto rounded-[8px] border border-line-strong bg-paper p-1">
                <button
                  type="button"
                  onClick={() => {
                    setRoadmapFilter("all");
                    setOpenFilterMenu(null);
                  }}
                  className={`block w-full rounded-[4px] px-3 py-1.5 text-left text-[14px] ${
                    roadmapFilter === "all"
                      ? "bg-panel font-medium text-ink"
                      : "text-ink hover:bg-panel-hover"
                  }`}
                >
                  All roadmaps
                </button>
                {roadmaps.map((rm) => (
                  <button
                    key={rm.id}
                    type="button"
                    onClick={() => {
                      setRoadmapFilter(rm.id);
                      setOpenFilterMenu(null);
                    }}
                    className={`block w-full rounded-[4px] px-3 py-1.5 text-left text-[14px] ${
                      roadmapFilter === rm.id
                        ? "bg-panel font-medium text-ink"
                        : "text-ink hover:bg-panel-hover"
                    }`}
                  >
                    {rm.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Kind toggle */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openFilterMenu === "kind"}
              onClick={() =>
                setOpenFilterMenu((m) => (m === "kind" ? null : "kind"))
              }
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-[4px] border px-2.5 text-[14px] font-medium transition-colors duration-120 ${
                kindFilter !== "all"
                  ? "border-ink bg-ink text-paper"
                  : "border-line-strong bg-panel text-ink hover:bg-panel-hover"
              }`}
            >
              <span>{activeKindLabel}</span>
              <Icon name="chevron-down" size={14} />
            </button>
            {openFilterMenu === "kind" && (
              <div className="absolute left-0 top-full z-30 mt-2 w-[170px] rounded-[8px] border border-line-strong bg-paper p-1">
                {KIND_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setKindFilter(opt.value);
                      setOpenFilterMenu(null);
                    }}
                    className={`block w-full rounded-[4px] px-3 py-1.5 text-left text-[14px] ${
                      kindFilter === opt.value
                        ? "bg-panel font-medium text-ink"
                        : "text-ink hover:bg-panel-hover"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Stage toggle */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openFilterMenu === "stage"}
              onClick={() =>
                setOpenFilterMenu((m) => (m === "stage" ? null : "stage"))
              }
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-[4px] border px-2.5 text-[14px] font-medium transition-colors duration-120 ${
                stageFilter !== "all"
                  ? "border-ink bg-ink text-paper"
                  : "border-line-strong bg-panel text-ink hover:bg-panel-hover"
              }`}
            >
              <span>{activeStageLabel}</span>
              <Icon name="chevron-down" size={14} />
            </button>
            {openFilterMenu === "stage" && (
              <div className="absolute left-0 top-full z-30 mt-2 w-[170px] rounded-[8px] border border-line-strong bg-paper p-1">
                {STAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setStageFilter(opt.value);
                      setOpenFilterMenu(null);
                    }}
                    className={`block w-full rounded-[4px] px-3 py-1.5 text-left text-[14px] ${
                      stageFilter === opt.value
                        ? "bg-panel font-medium text-ink"
                        : "text-ink hover:bg-panel-hover"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Not completed toggle button */}
          <button
            type="button"
            aria-pressed={onlyNotDone}
            onClick={() => setOnlyNotDone((v) => !v)}
            className={`inline-flex min-h-[32px] items-center rounded-[4px] border px-2.5 text-[14px] font-medium transition-colors duration-120 ${
              onlyNotDone
                ? "border-ink bg-ink text-paper"
                : "border-line-strong bg-panel text-ink hover:bg-panel-hover"
            }`}
          >
            Not completed
          </button>

          <span className="ml-auto text-[14px] text-ink-soft tabular-nums">
            {filtered.length} {filtered.length === 1 ? "section" : "sections"}
          </span>
        </div>
      </div>

      {/* Results listbox */}
      <div
        id={`search-results-${variant}`}
        role="listbox"
        aria-label="Search results"
        className={
          variant === "dialog"
            ? "min-h-0 flex-1 overflow-y-auto py-2"
            : "divide-y divide-line border-y border-line"
        }
      >
        {flatItems.length === 0 ? (
          <div className="px-4 py-8 text-[16px] leading-[24px] text-ink">
            No sections match &apos;{query.trim() || "these filters"}&apos;. Try
            fewer words or{" "}
            <Link
              href="/roadmaps/"
              onClick={() => onNavigate?.()}
              className="text-link hover:underline"
            >
              browse the roadmap list
            </Link>
            .
          </div>
        ) : (
          grouped.map((group) => (
            <div key={group.groupTitle ?? "all"}>
              {group.groupTitle && (
                <div className="px-4 pt-3 pb-1 text-[14px] font-semibold leading-[20px] text-ink-soft">
                  {group.groupTitle}
                </div>
              )}
              {group.items.map((item) => {
                const idx = flatItems.findIndex((f) => f.id === item.id);
                const selected = idx === activeIndex;
                const state = getItemState(item.id);
                return (
                  <Link
                    key={item.id}
                    id={`search-opt-${variant}-${item.id}`}
                    role="option"
                    aria-selected={selected}
                    href={getHref(item)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => onNavigate?.()}
                    className={`flex min-h-[56px] items-center gap-3 px-4 py-2.5 transition-colors duration-120 ${
                      selected ? "bg-panel" : "hover:bg-panel-hover"
                    }`}
                  >
                    <KindGlyph kind={item.kind} state={state} size={20} />
                    <div className="min-w-0 flex-1">
                      <div className="type-row truncate text-ink">
                        {item.title}
                      </div>
                      <div className="type-small truncate text-ink-soft">
                        {item.roadmaps.map((r) => r.title).join(", ")}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

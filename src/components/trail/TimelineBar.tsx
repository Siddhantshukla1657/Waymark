import React from "react";
import type { PlannedSection } from "@/engine/planner";
import type { ProgressMap, Stage } from "@/engine/types";
import { Icon } from "@/components/ui/Icons";

interface TimelineBarProps {
  sections: readonly PlannedSection[];
  completed: ProgressMap;
  assumedKnown: ReadonlySet<string>;
  hoursPerWeek: number;
  lowWeeks: number;
  highWeeks: number;
  allDone: boolean;
  deadline?: string;
  deadlineInPast?: boolean;
  weeksUntilDeadline?: number | null;
  gapHoursPerWeek?: number;
  requiredHoursPerWeek?: number | null;
  minPathOnly?: boolean;
  minPathRequiredHoursPerWeek?: number | null;
  hydrated?: boolean;
  actionSlot?: React.ReactNode;
}

const STAGE_ORDER: { id: Stage; label: string }[] = [
  { id: "foundations", label: "Foundations" },
  { id: "core", label: "Core" },
  { id: "depth", label: "Depth" },
];

function formatDeadlineLabel(iso: string): string {
  const parsed = Date.parse(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed)) return iso;
  return new Date(parsed).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

/**
 * Segmented horizontal timeline bar (ui-design.md §5.6).
 * Height 16px, 2px radius, 2px gaps between Foundations / Core / Depth.
 * Completed filled --done, assumed-known hatched, remaining --line.
 */
export function TimelineBar({
  sections,
  completed,
  assumedKnown,
  hoursPerWeek,
  lowWeeks,
  highWeeks,
  allDone,
  deadline,
  deadlineInPast,
  weeksUntilDeadline,
  gapHoursPerWeek = 0,
  requiredHoursPerWeek,
  minPathOnly,
  minPathRequiredHoursPerWeek,
  hydrated = true,
  actionSlot,
}: TimelineBarProps) {
  const stageStats = STAGE_ORDER.map((stage) => {
    const items = sections.filter((s) => s.section.stage === stage.id);
    let total = 0;
    let done = 0;
    let assumed = 0;
    for (const item of items) {
      const hrs = item.section.baseHours;
      total += hrs;
      if (hydrated && Object.prototype.hasOwnProperty.call(completed, item.section.id)) {
        done += hrs;
      } else if (hydrated && assumedKnown.has(item.section.id)) {
        assumed += hrs;
      }
    }
    return { ...stage, total, done, assumed, remaining: Math.max(0, total - done - assumed) };
  }).filter((st) => st.total > 0);

  const grandTotal = stageStats.reduce((sum, s) => sum + s.total, 0);

  // Deadline vertical marker position relative to projected finish (mid-point of range)
  let deadlinePercent: number | null = null;
  if (
    deadline &&
    !deadlineInPast &&
    weeksUntilDeadline &&
    !allDone &&
    highWeeks > 0
  ) {
    const projectedMid = (lowWeeks + highWeeks) / 2;
    const totalDoneHours = stageStats.reduce((s, st) => s + st.done + st.assumed, 0);
    const doneRatio = grandTotal > 0 ? totalDoneHours / grandTotal : 0;
    const remainingRatio = Math.max(0.05, 1 - doneRatio);
    const deadlineRatioOfRemaining = Math.min(1.15, weeksUntilDeadline / Math.max(1, projectedMid));
    const rawPct = (doneRatio + remainingRatio * deadlineRatioOfRemaining) * 100;
    deadlinePercent = Math.max(3, Math.min(97, rawPct));
  }

  const rangeText = allDone
    ? "All sections completed"
    : `${lowWeeks} to ${highWeeks} weeks at ${hoursPerWeek} ${
        hoursPerWeek === 1 ? "hour" : "hours"
      } a week`;

  return (
    <div className="space-y-2">
      {/* Screen-reader accessible summary */}
      <ul className="sr-only">
        {stageStats.map((st) => (
          <li key={st.id}>
            {st.label}: {st.total} hours total, {st.done} completed,{" "}
            {st.assumed} assumed known, {st.remaining} remaining.
          </li>
        ))}
      </ul>

      {/* Visual bar */}
      <div className="relative pt-1" aria-hidden="true">
        {deadlinePercent !== null && deadline && (
          <div
            className="mb-1 flex items-center gap-1 text-[12px] font-medium leading-[16px] text-ink tabular-nums"
            style={{
              paddingLeft: `calc(${Math.min(72, Math.max(0, deadlinePercent - 8))}% )`,
            }}
          >
            <Icon name="flag" size={12} />
            <span>Deadline {formatDeadlineLabel(deadline)}</span>
          </div>
        )}

        <div className="relative flex h-[16px] w-full gap-[2px]">
          {stageStats.map((st) => {
            const flexGrow = grandTotal > 0 ? st.total : 1;
            const donePct = st.total > 0 ? (st.done / st.total) * 100 : 0;
            const assumedPct = st.total > 0 ? (st.assumed / st.total) * 100 : 0;
            const remPct = Math.max(0, 100 - donePct - assumedPct);

            return (
              <div
                key={st.id}
                style={{ flexGrow }}
                className="flex h-full min-w-[12px] overflow-hidden rounded-[2px] bg-line"
              >
                {donePct > 0 && (
                  <div
                    style={{ width: `${donePct}%` }}
                    className="h-full bg-done transition-[width] duration-180"
                  />
                )}
                {assumedPct > 0 && (
                  <div
                    style={{ width: `${assumedPct}%` }}
                    className="timeline-hatched h-full"
                  />
                )}
                {remPct > 0 && (
                  <div
                    style={{ width: `${remPct}%` }}
                    className="h-full bg-line"
                  />
                )}
              </div>
            );
          })}

          {deadlinePercent !== null && (
            <div
              style={{ left: `${deadlinePercent}%` }}
              className="pointer-events-none absolute -top-1 -bottom-1 w-[2px] bg-ink"
            />
          )}
        </div>

        {/* Stage captions beneath each segment */}
        <div className="mt-1.5 flex w-full gap-[2px]">
          {stageStats.map((st) => (
            <div
              key={st.id}
              style={{ flexGrow: grandTotal > 0 ? st.total : 1 }}
              className="min-w-0 truncate text-[14px] leading-[20px] text-ink-soft tabular-nums"
            >
              <span className="font-medium text-ink">{st.label}</span>{" "}
              <span>{st.total} hours</span>
            </div>
          ))}
        </div>
      </div>

      {/* Range sentence + optional inline action */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-0.5">
        <p className="text-[14px] leading-[20px] text-ink-soft tabular-nums">
          {rangeText}
        </p>
        {actionSlot}
      </div>

      {deadlineInPast && (
        <p role="alert" className="text-[14px] leading-[20px] text-alert">
          Your deadline date has passed. Update it in the planner.
        </p>
      )}

      {!deadlineInPast &&
        gapHoursPerWeek > 0 &&
        requiredHoursPerWeek !== null && (
          <p className="text-[14px] leading-[20px] text-ink">
            At {hoursPerWeek} hours a week you will finish after your deadline.
            At {requiredHoursPerWeek} hours a week you will finish on time
            {!minPathOnly && minPathRequiredHoursPerWeek !== null
              ? `, or follow the minimum path, which needs ${minPathRequiredHoursPerWeek}.`
              : "."}
          </p>
        )}
    </div>
  );
}

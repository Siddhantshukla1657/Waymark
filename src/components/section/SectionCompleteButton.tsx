"use client";

import Link from "next/link";
import { useWaymark } from "@/components/layout/StorageProvider";
import { KindGlyph } from "@/components/trail/SectionMarker";
import { Blaze } from "@/components/ui/Blaze";
import { Icon } from "@/components/ui/Icons";
import {
  iconButtonClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/Controls";
import type { SectionKind, SectionState } from "@/engine/types";

function formatShortDate(iso: string): string {
  const parsed = Date.parse(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed)) return iso;
  return new Date(parsed).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

interface SectionCompleteButtonProps {
  sectionId: string;
  sectionTitle: string;
  roadmapId: string;
  nextUpTitle?: string | null;
}

export function SectionCompleteButton({
  sectionId,
  sectionTitle,
  roadmapId,
  nextUpTitle,
}: SectionCompleteButtonProps) {
  const { snapshot, hydrated, markCompleted, unmarkCompleted } = useWaymark();
  const isCompleted =
    hydrated &&
    Object.prototype.hasOwnProperty.call(snapshot.progress.completed, sectionId);

  if (isCompleted) {
    return (
      <button
        type="button"
        onClick={() => unmarkCompleted(sectionId, sectionTitle)}
        className={secondaryButtonClass}
      >
        Mark as not completed
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() =>
        markCompleted(sectionId, sectionTitle, roadmapId, nextUpTitle)
      }
      className={primaryButtonClass}
    >
      Mark as completed
    </button>
  );
}

export function SectionPanelBlaze({
  sectionId,
  isNextUp,
}: {
  sectionId: string;
  isNextUp?: boolean;
}) {
  const { snapshot, hydrated } = useWaymark();
  if (!hydrated) return null;
  const done = Object.prototype.hasOwnProperty.call(
    snapshot.progress.completed,
    sectionId
  );
  if (done) {
    return <Blaze variant="done" size="panel" animate="wipe" />;
  }
  if (isNextUp) {
    return <Blaze variant="next" size="panel" animate="settle" />;
  }
  return null;
}

export function SectionStateLine({
  sectionId,
  kind,
  isNextUp,
}: {
  sectionId: string;
  kind: SectionKind;
  isNextUp?: boolean;
}) {
  const { snapshot, hydrated } = useWaymark();
  const doneDate = hydrated ? snapshot.progress.completed[sectionId] : undefined;
  const assumed = hydrated && snapshot.progress.assumedKnown.includes(sectionId);

  const state: SectionState = doneDate
    ? "completed"
    : assumed
      ? "assumed-known"
      : isNextUp
        ? "next-up"
        : "not-started";

  const label = doneDate
    ? `Completed on ${formatShortDate(doneDate)}`
    : assumed
      ? "Assumed known"
      : isNextUp
        ? "Next up"
        : "Not started";

  return (
    <div className="inline-flex items-center gap-2 text-[14px] leading-[20px] text-ink-soft">
      <KindGlyph kind={kind} state={state} size={18} />
      <span
        className={
          state === "completed"
            ? "font-medium text-done"
            : state === "next-up"
              ? "font-semibold text-ink"
              : "text-ink-soft"
        }
      >
        {label}
      </span>
    </div>
  );
}

export function SectionPanelTopControls({
  roadmapId,
  roadmapTitle,
}: {
  roadmapId: string;
  roadmapTitle: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      {/* Mobile full-screen sheet Back control (ui-design.md §5.2) */}
      <Link
        href={`/roadmaps/${roadmapId}/`}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] pr-3 text-[15px] font-medium text-link hover:underline sm:hidden"
      >
        <Icon name="arrow-left" size={20} />
        <span>{roadmapTitle}</span>
      </Link>

      {/* Desktop / tablet Close icon button */}
      <div className="ml-auto hidden sm:block">
        <Link
          href={`/roadmaps/${roadmapId}/`}
          aria-label="Close section panel"
          className={iconButtonClass}
        >
          <Icon name="close" size={20} />
        </Link>
      </div>
    </div>
  );
}

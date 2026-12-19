"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
  planId?: string;
}

function SectionCompleteButtonInner({
  sectionId,
  sectionTitle,
  roadmapId,
  nextUpTitle,
  planId,
}: SectionCompleteButtonProps) {
  const searchParams = useSearchParams();
  const planParam = planId ?? searchParams.get("plan");
  const { snapshot, hydrated, markCompleted, unmarkCompleted } = useWaymark();
  const activePlanId =
    hydrated &&
    planParam &&
    snapshot.plans.plans.some((p) => p.id === planParam)
      ? planParam
      : undefined;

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
        markCompleted(
          sectionId,
          sectionTitle,
          roadmapId,
          nextUpTitle,
          activePlanId
        )
      }
      className={primaryButtonClass}
    >
      Mark as completed
    </button>
  );
}

export function SectionCompleteButton(props: SectionCompleteButtonProps) {
  return (
    <Suspense
      fallback={
        <button type="button" className={primaryButtonClass}>
          Mark as completed
        </button>
      }
    >
      <SectionCompleteButtonInner {...props} />
    </Suspense>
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

function SectionPanelTopControlsInner({
  roadmapId,
  roadmapTitle,
  closeHref,
  closeLabel,
}: {
  roadmapId: string;
  roadmapTitle: string;
  closeHref?: string;
  closeLabel?: string;
}) {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const { snapshot, hydrated } = useWaymark();
  const activePlan =
    hydrated && planParam
      ? snapshot.plans.plans.find((p) => p.id === planParam)
      : undefined;

  const backHref =
    closeHref ??
    (activePlan
      ? `/plans/view/?id=${encodeURIComponent(activePlan.id)}`
      : `/roadmaps/${roadmapId}/`);
  const backLabel = closeLabel ?? (activePlan ? activePlan.name : roadmapTitle);
  const keepScrollOff = Boolean(closeHref) || !activePlan;

  return (
    <div className="flex items-center justify-between gap-2">
      {/* Mobile full-screen sheet Back control (ui-design.md §5.2) */}
      <Link
        href={backHref}
        scroll={!keepScrollOff}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] pr-3 text-[15px] font-medium text-link hover:underline sm:hidden"
      >
        <Icon name="arrow-left" size={20} />
        <span>{backLabel}</span>
      </Link>

      {/* Desktop / tablet Close icon button */}
      <div className="ml-auto hidden sm:block">
        <Link
          href={backHref}
          scroll={!keepScrollOff}
          aria-label={
            closeLabel || activePlan
              ? `Back to ${backLabel}`
              : "Close section panel"
          }
          className={iconButtonClass}
        >
          <Icon name="close" size={20} />
        </Link>
      </div>
    </div>
  );
}

export function SectionPanelTopControls({
  roadmapId,
  roadmapTitle,
  closeHref,
  closeLabel,
}: {
  roadmapId: string;
  roadmapTitle: string;
  closeHref?: string;
  closeLabel?: string;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-between gap-2">
          <Link
            href={closeHref ?? `/roadmaps/${roadmapId}/`}
            scroll={false}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] pr-3 text-[15px] font-medium text-link hover:underline sm:hidden"
          >
            <Icon name="arrow-left" size={20} />
            <span>{closeLabel ?? roadmapTitle}</span>
          </Link>
          <div className="ml-auto hidden sm:block">
            <Link
              href={closeHref ?? `/roadmaps/${roadmapId}/`}
              scroll={false}
              aria-label="Close section panel"
              className={iconButtonClass}
            >
              <Icon name="close" size={20} />
            </Link>
          </div>
        </div>
      }
    >
      <SectionPanelTopControlsInner
        roadmapId={roadmapId}
        roadmapTitle={roadmapTitle}
        closeHref={closeHref}
        closeLabel={closeLabel}
      />
    </Suspense>
  );
}

function SectionTrailLinkInner({
  href,
  exactHref,
  className,
  children,
}: {
  href: string;
  exactHref?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const targetHref =
    !exactHref && planParam
      ? `${href}?plan=${encodeURIComponent(planParam)}`
      : href;
  return (
    <Link
      href={targetHref}
      scroll={!exactHref && Boolean(planParam)}
      className={className}
    >
      {children}
    </Link>
  );
}

export function SectionTrailLink({
  href,
  exactHref,
  className,
  children,
}: {
  href: string;
  exactHref?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <Link href={href} scroll={false} className={className}>
          {children}
        </Link>
      }
    >
      <SectionTrailLinkInner
        href={href}
        exactHref={exactHref}
        className={className}
      >
        {children}
      </SectionTrailLinkInner>
    </Suspense>
  );
}

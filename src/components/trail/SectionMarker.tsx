import type { SectionKind, SectionState } from "@/engine/types";

const STATE_LABEL: Record<SectionState, string> = {
  "not-started": "Not started",
  "next-up": "Next up",
  completed: "Completed",
  "assumed-known": "Assumed known",
};

/**
 * Five custom 20px section-kind glyphs (ui-design.md §3.5 & §5.1):
 * Learn (circle), Practice (2px rounded square), Project (rotated diamond),
 * Gear (hexagon), Checkpoint (flag on short pole).
 * Not started: 1.75px --ink-soft outline.
 * Next up: 2px --ink outline.
 * Completed: filled --done with --paper check.
 * Assumed known: 3px dash / 2px gap in --ink-soft.
 */
export function KindGlyph({
  kind,
  state,
  size = 20,
}: {
  kind: SectionKind;
  state: SectionState;
  size?: number;
}) {
  const isCompleted = state === "completed";
  const isNext = state === "next-up";
  const isAssumed = state === "assumed-known";

  const stroke = isCompleted
    ? "var(--done)"
    : isNext
      ? "var(--ink)"
      : "var(--ink-soft)";
  const strokeWidth = isNext ? 2 : 1.75;
  const fill = isCompleted ? "var(--done)" : "var(--paper)";
  const dash = isAssumed ? "3 2" : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {kind === "learn" && (
        <circle
          cx="10"
          cy="10"
          r="7"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
          fill={fill}
        />
      )}
      {kind === "practice" && (
        <rect
          x="3.25"
          y="3.25"
          width="13.5"
          height="13.5"
          rx="2"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
          fill={fill}
        />
      )}
      {kind === "project" && (
        <polygon
          points="10,2 18,10 10,18 2,10"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
          fill={fill}
        />
      )}
      {kind === "gear" && (
        <polygon
          points="10,2.2 16.75,6.1 16.75,13.9 10,17.8 3.25,13.9 3.25,6.1"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
          fill={fill}
        />
      )}
      {kind === "checkpoint" && (
        <>
          <circle
            cx="10"
            cy="10"
            r="8.25"
            fill={isCompleted ? "var(--done)" : "var(--paper)"}
            stroke={isCompleted ? "var(--done)" : "none"}
          />
          <path
            d="M6.5 16V4.5L15 7.25L6.5 10"
            stroke={isCompleted ? "var(--paper)" : stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="square"
            strokeLinejoin="miter"
            strokeDasharray={isCompleted ? undefined : dash}
            fill={isCompleted ? "var(--paper)" : "none"}
          />
        </>
      )}
      {isCompleted && kind !== "checkpoint" && (
        <path
          d="M6.5 10.3L8.9 12.7L13.7 7.6"
          stroke="var(--paper)"
          strokeWidth="1.9"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      )}
    </svg>
  );
}

export function SectionMarker({
  kind,
  state,
}: {
  kind: SectionKind;
  state: SectionState;
}) {
  return (
    <span className="inline-flex shrink-0 items-center">
      <KindGlyph kind={kind} state={state} />
      <span className="sr-only">{STATE_LABEL[state]}</span>
    </span>
  );
}

/**
 * State indicator chip/text (ui-design.md §5.1).
 * Next up chip: Barlow 600, --ink on --next, 4px radius, 4px 8px padding.
 */
export function StateBadge({
  state,
  showOnHoverOnly = false,
}: {
  state: SectionState;
  showOnHoverOnly?: boolean;
}) {
  if (state === "next-up") {
    return (
      <span className="inline-flex shrink-0 items-center rounded-[4px] bg-next px-[8px] py-[4px] text-[13px] font-semibold leading-[16px] text-next-ink">
        Next up
      </span>
    );
  }

  const hoverVisibility = showOnHoverOnly
    ? "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-120"
    : "";

  if (state === "completed") {
    return (
      <span
        className={`inline-flex shrink-0 items-center text-[14px] font-medium leading-[20px] text-done ${hoverVisibility}`.trim()}
      >
        Completed
      </span>
    );
  }
  if (state === "assumed-known") {
    return (
      <span
        className={`inline-flex shrink-0 items-center text-[14px] leading-[20px] text-ink-soft ${hoverVisibility}`.trim()}
      >
        Assumed known
      </span>
    );
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center text-[14px] leading-[20px] text-ink-soft ${hoverVisibility}`.trim()}
    >
      Not started
    </span>
  );
}

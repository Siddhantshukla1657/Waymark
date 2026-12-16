import React from "react";

export type BlazeSize = "dense" | "standard" | "panel";

interface BlazeProps {
  variant: "done" | "next";
  size?: BlazeSize;
  animate?: "wipe" | "settle" | "none";
  className?: string;
}

const SIZE_CLASSES: Record<BlazeSize, string> = {
  dense: "h-[11px] w-[6px] rounded-[1.5px]",
  standard: "h-[14px] w-[8px] rounded-[2px]",
  panel: "h-[21px] w-[12px] rounded-[3px]",
};

/**
 * The signature Waymark trail blaze (ui-design.md §4).
 * Vertical 4:7 rectangle; light theme next-up blaze has an inset 1.5px --ink border.
 */
export function Blaze({
  variant,
  size = "standard",
  animate = "none",
  className = "",
}: BlazeProps) {
  const variantClass =
    variant === "done" ? "waymark-blaze-done" : "waymark-blaze-next";
  const animClass =
    animate === "wipe"
      ? "animate-blaze-wipe"
      : animate === "settle"
        ? "animate-blaze-settle"
        : "";

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 ${SIZE_CLASSES[size]} ${variantClass} ${animClass} ${className}`.trim()}
    />
  );
}

/**
 * Wordmark (ui-design.md §2.1) featuring the Waymark logo mark.
 */
export function Wordmark({ size = "header" }: { size?: "header" | "footer" }) {
  const isHeader = size === "header";
  const textClass = isHeader
    ? "text-[24px] leading-[28px]"
    : "text-[20px] leading-[24px]";
  const imgWidth = isHeader ? 31 : 24;
  const imgHeight = isHeader ? 28 : 22;

  return (
    <span className="inline-flex items-center gap-[8px] text-ink">
      <img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        width={imgWidth}
        height={imgHeight}
        className="shrink-0 object-contain"
      />
      <span
        className={`font-display font-semibold tracking-[0.01em] ${textClass}`}
      >
        Waymark
      </span>
    </span>
  );
}

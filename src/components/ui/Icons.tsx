import React from "react";

export type IconName =
  | "chevron-right"
  | "chevron-down"
  | "check"
  | "plus"
  | "minus"
  | "search"
  | "download"
  | "upload"
  | "link"
  | "external-link"
  | "sun"
  | "moon"
  | "system-theme"
  | "menu"
  | "close"
  | "flag"
  | "undo"
  | "info"
  | "keyboard"
  | "print"
  | "trash"
  | "edit"
  | "roadmaps"
  | "plans"
  | "merge"
  | "backup"
  | "arrow-left";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/**
 * Uniform 20px stroke icon set matched to Barlow's straight, squared forms
 * (ui-design.md §3.5): 1.75px stroke, square caps, currentColor.
 */
export function Icon({ name, size = 20, className = "" }: IconProps) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    "aria-hidden": true as const,
    className: `shrink-0 ${className}`.trim(),
  };

  switch (name) {
    case "chevron-right":
      return (
        <svg {...props}>
          <path d="M7.5 4.5L13 10L7.5 15.5" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg {...props}>
          <path d="M4.5 7.5L10 13L15.5 7.5" />
        </svg>
      );
    case "arrow-left":
      return (
        <svg {...props}>
          <path d="M15.5 10H4.5M9.5 5L4.5 10L9.5 15" />
        </svg>
      );
    case "check":
      return (
        <svg {...props}>
          <path d="M4 10.5L8 14.5L16 6" />
        </svg>
      );
    case "plus":
      return (
        <svg {...props}>
          <path d="M10 4.5V15.5M4.5 10H15.5" />
        </svg>
      );
    case "minus":
      return (
        <svg {...props}>
          <path d="M4.5 10H15.5" />
        </svg>
      );
    case "search":
      return (
        <svg {...props}>
          <circle cx="8.75" cy="8.75" r="5.25" />
          <path d="M12.75 12.75L16.5 16.5" />
        </svg>
      );
    case "download":
      return (
        <svg {...props}>
          <path d="M10 3.5V12.5M6.5 9.5L10 13L13.5 9.5M4 16H16" />
        </svg>
      );
    case "upload":
      return (
        <svg {...props}>
          <path d="M10 13V4M6.5 7L10 3.5L13.5 7M4 16H16" />
        </svg>
      );
    case "link":
      return (
        <svg {...props}>
          <path d="M8.5 11.5L11.5 8.5M7 13L5.5 14.5A2.8 2.8 0 0 1 1.5 10.5L4 8A2.8 2.8 0 0 1 8 8" transform="translate(2, 0)" />
          <path d="M11 6L12.5 4.5A2.8 2.8 0 0 1 16.5 8.5L14 11A2.8 2.8 0 0 1 10 11" />
        </svg>
      );
    case "external-link":
      return (
        <svg {...props}>
          <path d="M11 4H16V9M16 4L9.5 10.5M14 12.5V16H4V6H7.5" />
        </svg>
      );
    case "sun":
      return (
        <svg {...props}>
          <circle cx="10" cy="10" r="3.25" />
          <path d="M10 2.5V4M10 16V17.5M2.5 10H4M16 10H17.5M4.7 4.7L5.8 5.8M14.2 14.2L15.3 15.3M15.3 4.7L14.2 5.8M5.8 14.2L4.7 15.3" />
        </svg>
      );
    case "moon":
      return (
        <svg {...props}>
          <path d="M15.5 11.75A6 6 0 0 1 8.25 4.5A6 6 0 1 0 15.5 11.75Z" />
        </svg>
      );
    case "system-theme":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="14" height="10" rx="1" />
          <path d="M7 16.5H13M10 14V16.5" />
        </svg>
      );
    case "menu":
      return (
        <svg {...props}>
          <path d="M3.5 5.5H16.5M3.5 10H16.5M3.5 14.5H16.5" />
        </svg>
      );
    case "close":
      return (
        <svg {...props}>
          <path d="M5 5L15 15M15 5L5 15" />
        </svg>
      );
    case "flag":
      return (
        <svg {...props}>
          <path d="M4.5 16.5V3.5L15 6.75L4.5 10" />
        </svg>
      );
    case "undo":
      return (
        <svg {...props}>
          <path d="M5 7.5H12A4 4 0 0 1 12 15.5H8.5M7.5 4.5L4.5 7.5L7.5 10.5" />
        </svg>
      );
    case "info":
      return (
        <svg {...props}>
          <circle cx="10" cy="10" r="6.75" />
          <path d="M10 9.5V13.5M10 6.5V6.75" />
        </svg>
      );
    case "keyboard":
      return (
        <svg {...props}>
          <rect x="2.5" y="5" width="15" height="10" rx="1" />
          <path d="M5.5 8.5H6.5M9.5 8.5H10.5M13.5 8.5H14.5M6.5 12H13.5" />
        </svg>
      );
    case "print":
      return (
        <svg {...props}>
          <path d="M6 7V3.5H14V7M6 13.5H3.5V8H16.5V13.5H14M6 11.5H14V16.5H6V11.5Z" />
        </svg>
      );
    case "trash":
      return (
        <svg {...props}>
          <path d="M4 5.5H16M7.5 5.5V3.5H12.5V5.5M5.5 5.5L6.25 16.5H13.75L14.5 5.5M8.5 8.5V13.5M11.5 8.5V13.5" />
        </svg>
      );
    case "edit":
      return (
        <svg {...props}>
          <path d="M12.5 4L16 7.5L7.5 16H4V12.5L12.5 4Z" />
        </svg>
      );
    case "roadmaps":
      return (
        <svg {...props}>
          <path d="M5 4V16M5 6.5H15M5 13.5H12.5" />
          <circle cx="5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="5" cy="13.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "plans":
      return (
        <svg {...props}>
          <rect x="4" y="3.5" width="12" height="13" rx="1" />
          <path d="M7 7.5H13M7 10.5H13M7 13.5H10.5" />
        </svg>
      );
    case "merge":
      return (
        <svg {...props}>
          <path d="M5 4.5V8.5L10 12V16M15 4.5V8.5L10 12" />
        </svg>
      );
    case "backup":
      return (
        <svg {...props}>
          <rect x="3.5" y="4" width="13" height="12" rx="1" />
          <path d="M10 7.5V12.5M7.5 10L10 12.5L12.5 10" />
        </svg>
      );
  }
}

import React from "react";

/**
 * Inline SVG symbol sprite for all 11 roadmap emblems (ui-design.md §3.6 & §12).
 * Delivered once in RootLayout so every page references symbols with zero extra requests.
 * Colours: 2px ink stroke (currentColor) + at most one small --done fill. Never yellow.
 */
export function EmblemSprite() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <defs>
        {/* AI Forward Deployed Engineer: A compass diamond / deployment node wired to two endpoints */}
        <symbol id="emblem-ai-forward-deployed-engineer" viewBox="0 0 48 48" fill="none">
          <path
            d="M24 8L38 24L24 40L10 24L24 8Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="miter"
          />
          <path d="M10 24H19M29 24H38" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="5" fill="var(--done)" />
        </symbol>

        {/* Python Full-Stack: Interlocking upper/lower bracket tiles with accent node */}
        <symbol id="emblem-python-full-stack" viewBox="0 0 48 48" fill="none">
          <rect
            x="9"
            y="8"
            width="20"
            height="14"
            rx="3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="19"
            y="26"
            width="20"
            height="14"
            rx="3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M24 22V26" stroke="currentColor" strokeWidth="2" />
          <circle cx="15" cy="14" r="2.5" fill="var(--done)" />
        </symbol>

        {/* Frontend: A window outline with a small pointer wedge in the lower right */}
        <symbol id="emblem-frontend" viewBox="0 0 48 48" fill="none">
          <rect
            x="6"
            y="8"
            width="32"
            height="26"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M6 16H38" stroke="currentColor" strokeWidth="2" />
          <polygon
            points="27,26 42,33 34,35 32,42"
            fill="var(--done)"
          />
        </symbol>

        {/* Backend: Three stacked slabs with a small filled circle on the top slab */}
        <symbol id="emblem-backend" viewBox="0 0 48 48" fill="none">
          <rect
            x="8"
            y="9"
            width="32"
            height="8"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="8"
            y="20"
            width="32"
            height="8"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="8"
            y="31"
            width="32"
            height="8"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="14" cy="13" r="2.2" fill="var(--done)" />
        </symbol>

        {/* Full stack: A window outline resting on two stacked slabs */}
        <symbol id="emblem-full-stack" viewBox="0 0 48 48" fill="none">
          <rect
            x="9"
            y="7"
            width="30"
            height="16"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M9 13H39" stroke="currentColor" strokeWidth="2" />
          <rect
            x="9"
            y="26"
            width="30"
            height="6.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="9"
            y="35.5"
            width="30"
            height="6.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="14" cy="10" r="1.5" fill="var(--done)" />
        </symbol>

        {/* DSA and interview prep: A three-node tree (one circle above two joined by lines) */}
        <symbol id="emblem-dsa-interview" viewBox="0 0 48 48" fill="none">
          <path
            d="M21 17L14 29M27 17L34 29"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="24"
            cy="13"
            r="5"
            fill="var(--done)"
          />
          <circle
            cx="12"
            cy="34"
            r="5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="36"
            cy="34"
            r="5"
            stroke="currentColor"
            strokeWidth="2"
          />
        </symbol>

        {/* ML / AI engineer: A 3x3 grid of dots with a single curve passing through three */}
        <symbol id="emblem-ml-ai" viewBox="0 0 48 48" fill="none">
          <path
            d="M11 37C15 24 23 20 37 11"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="11" cy="11" r="2.2" fill="currentColor" />
          <circle cx="24" cy="11" r="2.2" fill="currentColor" />
          <circle cx="37" cy="11" r="3" fill="var(--done)" />
          <circle cx="11" cy="24" r="2.2" fill="currentColor" />
          <circle cx="24" cy="24" r="3" fill="var(--done)" />
          <circle cx="37" cy="24" r="2.2" fill="currentColor" />
          <circle cx="11" cy="37" r="3" fill="var(--done)" />
          <circle cx="24" cy="37" r="2.2" fill="currentColor" />
          <circle cx="37" cy="37" r="2.2" fill="currentColor" />
        </symbol>

        {/* Data analyst: Three bars of different heights on a baseline */}
        <symbol id="emblem-data-analyst" viewBox="0 0 48 48" fill="none">
          <path d="M7 39H41" stroke="currentColor" strokeWidth="2" />
          <rect
            x="10"
            y="25"
            width="7"
            height="14"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="20.5"
            y="18"
            width="7"
            height="21"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect x="31" y="10" width="7" height="29" fill="var(--done)" />
        </symbol>

        {/* Cybersecurity: A shield outline with a keyhole */}
        <symbol id="emblem-cybersecurity" viewBox="0 0 48 48" fill="none">
          <path
            d="M24 7L38 12V24C38 33 31.5 38.5 24 41.5C16.5 38.5 10 33 10 24V12L24 7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="miter"
          />
          <circle cx="24" cy="21.5" r="3.2" fill="var(--done)" />
          <path d="M24 24.5V32" stroke="var(--done)" strokeWidth="2.5" strokeLinecap="square" />
        </symbol>

        {/* DevOps and cloud: Two arrows chasing each other around a small filled circle */}
        <symbol id="emblem-devops-cloud" viewBox="0 0 48 48" fill="none">
          <path
            d="M11 22A13 13 0 0 1 35 16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <path d="M31 16H36V11" stroke="currentColor" strokeWidth="2" />
          <path
            d="M37 26A13 13 0 0 1 13 32"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <path d="M17 32H12V37" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="3.5" fill="var(--done)" />
        </symbol>

        {/* UI/UX design: A pen nib above a square */}
        <symbol id="emblem-ui-ux" viewBox="0 0 48 48" fill="none">
          <path
            d="M24 7L32 19L28 24H20L16 19L24 7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="miter"
          />
          <path d="M24 7V16" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="17.5" r="2" fill="var(--done)" />
          <rect
            x="14"
            y="29"
            width="20"
            height="12"
            rx="1"
            stroke="currentColor"
            strokeWidth="2"
          />
        </symbol>

        {/* Photography: An aperture of six blades inside a circle */}
        <symbol id="emblem-photography" viewBox="0 0 48 48" fill="none">
          <circle
            cx="24"
            cy="24"
            r="16"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M24 8L30 22M37.8 16L25 22M37.8 32L25 26M24 40L18 26M10.2 32L23 26M10.2 16L23 22"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="24" cy="24" r="3" fill="var(--done)" />
        </symbol>

        {/* Mobile Flutter: Minimalist phone frame with folded chevron mark */}
        <symbol id="emblem-mobile-flutter" viewBox="0 0 48 48" fill="none">
          <rect
            x="13"
            y="6"
            width="22"
            height="36"
            rx="3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M27 16L19 24L27 32"
            stroke="var(--done)"
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path d="M21 37H27" stroke="currentColor" strokeWidth="2" />
        </symbol>

        {/* Mobile React Native: Minimalist phone frame with atom orbit rings */}
        <symbol id="emblem-mobile-react-native" viewBox="0 0 48 48" fill="none">
          <rect
            x="13"
            y="6"
            width="22"
            height="36"
            rx="3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="24" cy="23" r="2.2" fill="var(--done)" />
          <ellipse
            cx="24"
            cy="23"
            rx="7"
            ry="3"
            transform="rotate(30 24 23)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <ellipse
            cx="24"
            cy="23"
            rx="7"
            ry="3"
            transform="rotate(-30 24 23)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M21 37H27" stroke="currentColor" strokeWidth="2" />
        </symbol>

        {/* Mobile SwiftUI: Minimalist phone frame with layered cards */}
        <symbol id="emblem-mobile-swiftui" viewBox="0 0 48 48" fill="none">
          <rect
            x="13"
            y="6"
            width="22"
            height="36"
            rx="3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect x="18" y="14" width="12" height="7" rx="1" fill="var(--done)" />
          <path d="M18 26H30M18 31H26" stroke="currentColor" strokeWidth="2" />
          <path d="M21 37H27" stroke="currentColor" strokeWidth="2" />
        </symbol>

        {/* Cooking: A pot with a lid and two short steam lines */}
        <symbol id="emblem-cooking" viewBox="0 0 48 48" fill="none">
          <path
            d="M19 13V8M29 13V8"
            stroke="var(--done)"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <path d="M10 19H38M21 16H27" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 19V35C12 37.2 13.8 39 16 39H32C34.2 39 36 37.2 36 35V19"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M8 23H12M36 23H40" stroke="currentColor" strokeWidth="2" />
        </symbol>
      </defs>
    </svg>
  );
}

const KNOWN_EMBLEMS = new Set([
  "ai-forward-deployed-engineer",
  "python-full-stack",
  "mobile-flutter",
  "mobile-react-native",
  "mobile-swiftui",
  "frontend",
  "backend",
  "full-stack",
  "dsa-interview",
  "ml-ai",
  "data-analyst",
  "cybersecurity",
  "devops-cloud",
  "ui-ux",
  "photography",
  "cooking",
]);

interface RoadmapEmblemProps {
  roadmapId: string;
  size?: 24 | 40 | 48;
  className?: string;
}

export function RoadmapEmblem({
  roadmapId,
  size = 40,
  className = "",
}: RoadmapEmblemProps) {
  const hrefId = KNOWN_EMBLEMS.has(roadmapId) ? roadmapId : "backend";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={`shrink-0 text-ink ${className}`.trim()}
    >
      <use href={`#emblem-${hrefId}`} />
    </svg>
  );
}

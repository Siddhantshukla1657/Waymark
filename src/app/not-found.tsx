import Link from "next/link";
import {
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/Controls";

/**
 * Custom 404 page (ui-design.md §6.8):
 * 404 label, display heading "That page isn't on the trail.", guidance sentence,
 * navigation buttons ("Open roadmaps", "Go home"), and a short sample trail with
 * a break in the line and a single outlined marker.
 */
export default function NotFound() {
  return (
    <div className="mx-auto max-w-[720px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="space-y-6">
        <p className="type-small font-semibold uppercase tracking-[0.08em] text-ink-soft tabular-nums">
          404 &middot; Page not found
        </p>
        <h1 className="type-display text-ink">
          That page isn&apos;t on the trail.
        </h1>
        <p className="type-body text-ink-soft">
          Check the address, or go back to the roadmap list.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/roadmaps/" className={primaryButtonClass}>
            Open roadmaps
          </Link>
          <Link href="/" className={secondaryButtonClass}>
            Go home
          </Link>
        </div>

        {/* Short sample trail with a break in the line and a single outlined marker */}
        <div aria-hidden="true" className="pt-8">
          <div className="relative h-[156px] w-[260px]">
            {/* Top segment */}
            <div className="absolute left-[35px] top-0 h-[56px] w-[2px] bg-line" />
            {/* Break in line, then bottom segment */}
            <div className="absolute left-[35px] top-[96px] h-[60px] w-[2px] bg-line" />

            {/* Outlined circle marker at break */}
            <div className="absolute left-[26px] top-[66px] flex h-[20px] w-[20px] items-center justify-center bg-paper">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle
                  cx="10"
                  cy="10"
                  r="7"
                  stroke="var(--ink-soft)"
                  strokeWidth="1.75"
                  strokeDasharray="3 2"
                />
              </svg>
            </div>
            <div className="absolute left-[68px] top-[65px] text-[14px] leading-[20px] text-ink-soft">
              Off the marked path
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

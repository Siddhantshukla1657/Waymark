import type { Section } from "@/engine/types";
import { KindGlyph } from "@/components/trail/SectionMarker";
import { Icon } from "@/components/ui/Icons";
import {
  SectionCompleteButton,
  SectionPanelBlaze,
  SectionPanelTopControls,
  SectionStateLine,
  SectionTrailLink,
} from "./SectionCompleteButton";
import { PersonalNotesBox } from "./PersonalNotesBox";
import { SuggestFixControl } from "./SuggestFixControl";

function isOlderThanTwelveMonths(dateStr: string): boolean {
  const normalized = dateStr.length === 7 ? `${dateStr}-01` : dateStr;
  const ms = Date.parse(`${normalized}T00:00:00Z`);
  if (Number.isNaN(ms)) return false;
  const ageDays = (Date.now() - ms) / (1000 * 60 * 60 * 24);
  return ageDays > 365;
}

function formatCheckedOn(dateStr: string): string {
  const normalized = dateStr.length === 7 ? `${dateStr}-01` : dateStr;
  const ms = Date.parse(`${normalized}T00:00:00Z`);
  if (Number.isNaN(ms)) return dateStr;
  return new Date(ms).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

interface SectionLinkItem {
  id: string;
  title: string;
  href?: string;
}

interface SectionDetailViewProps {
  roadmapId: string;
  roadmapTitle: string;
  section: Section;
  prerequisiteSections: SectionLinkItem[];
  unlockSections: SectionLinkItem[];
  nextUpTitle?: string | null;
  activePlanId?: string;
  closeHref?: string;
  closeLabel?: string;
}

const KIND_LABELS: Record<Section["kind"], string> = {
  learn: "Learn",
  practice: "Practice",
  project: "Project",
  gear: "Gear",
  checkpoint: "Checkpoint",
};

const MODE_LABELS: Record<string, string> = {
  read: "Read",
  watch: "Watch",
  build: "Build",
  drill: "Drill",
};

const TIER_GROUPS: { id: "starter" | "step-up" | "serious"; label: string }[] = [
  { id: "starter", label: "Starter" },
  { id: "step-up", label: "Step up" },
  { id: "serious", label: "Serious" },
];

export function SectionDetailView({
  roadmapId,
  roadmapTitle,
  section,
  prerequisiteSections,
  unlockSections,
  nextUpTitle,
  activePlanId,
  closeHref,
  closeLabel,
}: SectionDetailViewProps) {
  const gearCheckedDate = section.gear?.[0]?.checkedOn;
  const anyGearStale =
    section.gear?.some((g) => isOlderThanTwelveMonths(g.checkedOn)) ?? false;

  return (
    <article
      aria-labelledby={`section-title-${section.id}`}
      className="flex min-h-full flex-col"
    >
      <div className="flex-1 px-6 pt-5 pb-8 sm:px-8 sm:pt-6">
        <SectionPanelTopControls
          roadmapId={roadmapId}
          roadmapTitle={roadmapTitle}
          closeHref={closeHref}
          closeLabel={closeLabel}
        />

        {/* Header (ui-design.md §5.2) */}
        <header className="mt-4 space-y-3 border-b border-line pb-6">
          <div className="flex items-center gap-3">
            <SectionPanelBlaze sectionId={section.id} />
            <div className="type-small flex items-center gap-[12px] text-ink-soft tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <KindGlyph kind={section.kind} state="not-started" size={20} />
                <span>{KIND_LABELS[section.kind]}</span>
              </span>
              <span>{section.baseHours} hours</span>
            </div>
          </div>

          <h1
            id={`section-title-${section.id}`}
            tabIndex={-1}
            data-panel-title
            className="type-h1 text-ink focus:outline-none"
          >
            {section.title}
          </h1>

          <SectionStateLine sectionId={section.id} kind={section.kind} />
        </header>

        {/* Body order (ui-design.md §5.2) */}
        <div>
          {/* 1. Why it matters */}
          <section className="pt-8">
            <h2 className="type-h3 mb-3 text-ink">Why it matters</h2>
            <p className="type-body text-ink">{section.whyItMatters}</p>
          </section>

          {/* 2. What to learn / Repeatable exercise / Gear tier table */}
          {section.kind === "practice" && section.practice ? (
            <section className="pt-8">
              <h2 className="type-h3 mb-3 text-ink">Repeatable exercise</h2>
              <div className="space-y-3 rounded-[4px] bg-paper p-4">
                <p className="type-body text-ink">{section.practice.exercise}</p>
                <p className="type-small text-ink-soft">
                  <span className="font-semibold text-ink">Cadence:</span>{" "}
                  {section.practice.frequency}
                </p>
                <p className="type-small text-ink-soft">
                  <span className="font-semibold text-ink">
                    What good looks like:
                  </span>{" "}
                  {section.practice.whatGoodLooksLike}
                </p>
              </div>
            </section>
          ) : section.whatToLearn && section.whatToLearn.length > 0 ? (
            <section className="pt-8">
              <h2 className="type-h3 mb-3 text-ink">What to learn</h2>
              <ul className="waymark-square-list space-y-[8px] type-body text-ink">
                {section.whatToLearn.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {section.gear && section.gear.length > 0 && (
            <section className="pt-8">
              <h2 className="type-h3 mb-3 text-ink">Equipment tiers</h2>
              <div className="space-y-6">
                {TIER_GROUPS.map((tier) => {
                  const items = section.gear!.filter((g) => g.tier === tier.id);
                  if (items.length === 0) return null;
                  return (
                    <div key={tier.id} className="space-y-2">
                      <h3 className="type-h3 text-ink">{tier.label}</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                          <thead>
                            <tr className="border-b border-line-strong type-small text-ink-soft">
                              <th className="py-2 pr-3 font-semibold">Item</th>
                              <th className="py-2 pr-3 font-semibold">
                                Price band
                              </th>
                              <th className="py-2 font-semibold">
                                Upgrade when
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-line">
                            {items.map((item) => (
                              <tr key={item.name} className="align-top">
                                <td className="min-h-[56px] py-3 pr-3">
                                  <div className="type-body font-medium text-ink">
                                    {item.name}
                                  </div>
                                  <div className="type-small text-ink-soft">
                                    {item.purpose}
                                  </div>
                                </td>
                                <td className="min-h-[56px] py-3 pr-3 type-small whitespace-nowrap text-ink tabular-nums">
                                  {item.priceBand}
                                </td>
                                <td className="min-h-[56px] py-3 type-small text-ink-soft">
                                  {item.upgradeWhen}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>

              {gearCheckedDate && (
                <p className="type-small mt-3 text-ink-soft">
                  Checked on {formatCheckedOn(gearCheckedDate)}
                </p>
              )}
              {anyGearStale && (
                <p className="type-small mt-1.5 flex items-center gap-1.5 text-ink-soft">
                  <Icon name="info" size={16} />
                  <span>Prices may be out of date.</span>
                </p>
              )}
            </section>
          )}

          {/* 3. How to learn it (Read, Watch, Build, Drill) */}
          <section className="pt-8">
            <h2 className="type-h3 mb-3 text-ink">How to learn it</h2>
            <ul className="space-y-3">
              {section.howToLearn.map((step, idx) => (
                <li
                  key={`${step.mode}-${idx}`}
                  className="type-body text-ink"
                >
                  <span className="font-semibold text-ink">
                    {MODE_LABELS[step.mode] ?? step.mode}:
                  </span>{" "}
                  <span>{step.guidance}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Proof of skill (--paper bg on --panel, 4px radius, 16px padding, 3px --done left rule) */}
          <section className="pt-8">
            <h2 className="type-h3 mb-3 text-ink">Proof of skill</h2>
            <p className="rounded-[4px] border-l-[3px] border-done bg-paper p-[16px] type-body text-ink">
              {section.proofOfSkill}
            </p>
          </section>

          {/* 5. Common mistakes (--paper bg, 4px radius, 16px padding, 3px --ink-soft left rule) */}
          <section className="pt-8">
            <h2 className="type-h3 mb-3 text-ink">Common mistakes</h2>
            <div className="rounded-[4px] border-l-[3px] border-ink-soft bg-paper p-[16px]">
              <ul className="waymark-square-list space-y-[8px] type-body text-ink">
                {section.commonMistakes.map((mistake) => (
                  <li key={mistake}>{mistake}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 6. Resources (48px rows, 1px --line dividers, external-link icon on hover/focus) */}
          <section className="pt-8">
            <h2 className="type-h3 mb-3 text-ink">Resources</h2>
            <ul className="divide-y divide-line border-y border-line">
              {section.resources.map((res) => (
                <li key={res.url}>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[48px] items-center justify-between gap-3 py-2.5"
                  >
                    <span className="type-body font-medium text-link group-hover:underline">
                      {res.title}
                    </span>
                    <span className="flex shrink-0 items-center gap-[12px] type-small text-ink-soft">
                      <span>{MODE_LABELS[res.type] ?? res.type}</span>
                      <span>{res.free ? "Free" : "Paid"}</span>
                      <Icon
                        name="external-link"
                        size={16}
                        className="opacity-0 transition-opacity duration-120 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Quick notes (Source Serif 4, 1px --line-strong left rule, 24px indent) */}
          <section className="pt-8">
            <h2 className="type-h3 mb-3 text-ink">Quick notes</h2>
            <div
              className="waymark-note waymark-note-in-panel"
              dangerouslySetInnerHTML={{ __html: section.quickNoteHtml ?? "" }}
            />
          </section>

          {/* Personal notes */}
          <PersonalNotesBox
            sectionId={section.id}
            sectionTitle={section.title}
          />

          {/* 8. Prerequisites and unlocks */}
          {(prerequisiteSections.length > 0 || unlockSections.length > 0) && (
            <section className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              {prerequisiteSections.length > 0 && (
                <div className="space-y-2">
                  <h2 className="type-h3 text-ink">Prerequisites</h2>
                  <ul className="space-y-1.5">
                    {prerequisiteSections.map((p) => (
                      <li key={p.id}>
                        <SectionTrailLink
                          href={p.href ?? `/roadmaps/${roadmapId}/${p.id}/`}
                          exactHref={Boolean(p.href)}
                          className="type-small font-medium text-link hover:underline"
                        >
                          {p.title}
                        </SectionTrailLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {unlockSections.length > 0 && (
                <div className="space-y-2">
                  <h2 className="type-h3 text-ink">Unlocks</h2>
                  <ul className="space-y-1.5">
                    {unlockSections.map((u) => (
                      <li key={u.id}>
                        <SectionTrailLink
                          href={u.href ?? `/roadmaps/${roadmapId}/${u.id}/`}
                          exactHref={Boolean(u.href)}
                          className="type-small font-medium text-link hover:underline"
                        >
                          {u.title}
                        </SectionTrailLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          <p className="type-small mt-8 border-t border-line pt-4 text-ink-soft">
            Last reviewed: {section.lastReviewed}
            {isOlderThanTwelveMonths(section.lastReviewed)
              ? " (over 12 months old — check resources)"
              : ""}
          </p>
        </div>
      </div>

      {/* Sticky action bar: 72px tall, --panel, 1px top border (ui-design.md §5.2) */}
      <footer className="sticky bottom-0 z-10 flex min-h-[72px] items-center justify-between gap-4 border-t border-line bg-panel px-6 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] sm:px-8">
        <SectionCompleteButton
          sectionId={section.id}
          sectionTitle={section.title}
          roadmapId={roadmapId}
          nextUpTitle={nextUpTitle}
          planId={activePlanId}
        />
        <SuggestFixControl
          sectionId={section.id}
          sectionTitle={section.title}
          roadmapId={roadmapId}
          lastReviewed={section.lastReviewed}
        />
      </footer>
    </article>
  );
}

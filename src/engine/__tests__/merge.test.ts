import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { mergeRoadmaps } from "../merge";
import type { OrderedRoadmapSection, Roadmap, Section } from "../types";

function mkSection(
  id: string,
  stage: Section["stage"],
  baseHours: number,
  prerequisites: string[] = []
): Section {
  return {
    id,
    title: id,
    kind: "learn",
    stage,
    baseHours,
    prerequisites,
    lastReviewed: "2026-12-16",
    summary: "Summary text for testing purposes only.",
    whyItMatters: "Why it matters text for testing purposes only.",
    whatToLearn: ["Topic"],
    howToLearn: [{ mode: "read", guidance: "Read documentation carefully." }],
    proofOfSkill: "Build small project.",
    commonMistakes: ["Skipping practice."],
    resources: [
      {
        title: "Docs",
        url: "https://example.com",
        type: "read",
        free: true,
        checkedOn: "2026-12",
      },
    ],
    quickNoteMarkdown: "Body",
  };
}

function mkRoadmap(
  id: string,
  items: { sec: Section; orderHint: number; minPath?: boolean }[]
): { roadmap: Roadmap; orderedSections: OrderedRoadmapSection[] } {
  return {
    roadmap: {
      id,
      title: id,
      kind: "tech",
      audience: "Audience",
      description: "Description for testing.",
      reviewedBy: "Tester",
      lastReviewed: "2026-12-16",
      sections: items.map((i) => ({
        sectionId: i.sec.id,
        orderHint: i.orderHint,
        minPath: i.minPath ?? true,
      })),
    },
    orderedSections: items.map((i) => ({
      section: i.sec,
      orderHint: i.orderHint,
      minPath: i.minPath ?? true,
      originRoadmaps: [id],
    })),
  };
}

describe("merge engine", () => {
  const git = mkSection("git", "foundations", 5);
  const http = mkSection("http", "foundations", 6, ["git"]);
  const css = mkSection("css", "foundations", 10);
  const sql = mkSection("sql", "foundations", 8);
  const react = mkSection("react", "core", 14, ["css", "http"]);
  const api = mkSection("api", "core", 12, ["http", "sql"]);

  const allSections = [git, http, css, sql, react, api];
  const byId = new Map(allSections.map((s) => [s.id, s]));

  const fe = mkRoadmap("frontend", [
    { sec: git, orderHint: 10 },
    { sec: http, orderHint: 20 },
    { sec: css, orderHint: 30 },
    { sec: react, orderHint: 40 },
  ]);
  const be = mkRoadmap("backend", [
    { sec: git, orderHint: 10 },
    { sec: http, orderHint: 20 },
    { sec: sql, orderHint: 30 },
    { sec: api, orderHint: 40 },
  ]);

  it("deduplicates shared sections and computes saved overlap hours", () => {
    const res = mergeRoadmaps({
      roadmaps: [fe, be],
      weights: { frontend: 50, backend: 50 },
      completed: {},
      assumedKnown: new Set(),
      allSectionsById: byId,
    });

    const ids = res.sections.map((s) => s.section.id);
    expect(new Set(ids).size).toBe(6);
    expect(res.sharedSectionCount).toBe(2); // git + http
    expect(res.savedByOverlapHours).toBe(11); // 5 + 6
    expect(res.totalBaseHours).toBe(5 + 6 + 10 + 8 + 14 + 12);
  });

  it("changes section ordering visibly when focus split shifts", () => {
    const feHeavy = mergeRoadmaps({
      roadmaps: [fe, be],
      weights: { frontend: 90, backend: 10 },
      completed: {},
      assumedKnown: new Set(),
      allSectionsById: byId,
    });
    const beHeavy = mergeRoadmaps({
      roadmaps: [fe, be],
      weights: { frontend: 10, backend: 90 },
      completed: {},
      assumedKnown: new Set(),
      allSectionsById: byId,
    });

    const feIds = feHeavy.sections.map((s) => s.section.id);
    const beIds = beHeavy.sections.map((s) => s.section.id);
    expect(feIds.indexOf("css")).toBeLessThan(feIds.indexOf("sql"));
    expect(beIds.indexOf("sql")).toBeLessThan(beIds.indexOf("css"));
  });

  it("satisfies architecture.md invariants under property-based testing", () => {
    fc.assert(
      fc.property(
        fc.array(fc.constantFrom("git", "http", "css", "sql", "react", "api")),
        fc.integer({ min: 0, max: 100 }),
        (completedList, feWeight) => {
          const completed: Record<string, string> = {};
          for (const id of completedList) completed[id] = "2026-12-16";
          const weights = { frontend: feWeight, backend: 100 - feWeight };

          const forward = mergeRoadmaps({
            roadmaps: [fe, be],
            weights,
            completed,
            assumedKnown: new Set(),
            allSectionsById: byId,
          });
          const reversed = mergeRoadmaps({
            roadmaps: [be, fe],
            weights,
            completed,
            assumedKnown: new Set(),
            allSectionsById: byId,
          });
          const uncompleted = mergeRoadmaps({
            roadmaps: [fe, be],
            weights,
            completed: {},
            assumedKnown: new Set(),
            allSectionsById: byId,
          });

          const fIds = forward.sections.map((s) => s.section.id);
          const rIds = reversed.sections.map((s) => s.section.id);
          const uIds = uncompleted.sections.map((s) => s.section.id);

          // 1. Every section appears once
          expect(new Set(fIds).size).toBe(fIds.length);

          // 2. Every prerequisite precedes its dependents
          for (let i = 0; i < forward.sections.length; i++) {
            const sec = forward.sections[i].section;
            for (const p of sec.prerequisites) {
              const pIdx = fIds.indexOf(p);
              if (pIdx !== -1) {
                expect(pIdx).toBeLessThan(i);
              }
            }
          }

          // 3. Selection order independence
          expect(fIds).toEqual(rIds);

          // 4. Completion never reorders other sections
          expect(fIds).toEqual(uIds);
        }
      ),
      { numRuns: 50 }
    );
  });
});

import { describe, expect, it } from "vitest";
import { getRoadmapOrderedSections, loadAllRoadmaps, loadAllSections } from "@/content/loader";
import { mergeRoadmaps } from "../merge";

describe("all-pairs merge over real 11 roadmaps", () => {
  const sections = loadAllSections();
  const sectionsById = new Map(sections.map((s) => [s.id, s]));
  const roadmaps = loadAllRoadmaps();

  it("loads all 11 launch roadmaps", () => {
    expect(roadmaps.length).toBe(11);
  });

  it("merges every pair of roadmaps cleanly with zero cycles or duplicates", () => {
    let pairCount = 0;
    for (let i = 0; i < roadmaps.length; i++) {
      for (let j = i + 1; j < roadmaps.length; j++) {
        pairCount++;
        const a = roadmaps[i];
        const b = roadmaps[j];
        const res = mergeRoadmaps({
          roadmaps: [
            {
              roadmap: a,
              orderedSections: getRoadmapOrderedSections(a, sectionsById),
            },
            {
              roadmap: b,
              orderedSections: getRoadmapOrderedSections(b, sectionsById),
            },
          ],
          weights: { [a.id]: 50, [b.id]: 50 },
          completed: {},
          assumedKnown: new Set(),
          allSectionsById: sectionsById,
        });

        const ids = res.sections.map((s) => s.section.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(res.totalBaseHours).toBeGreaterThan(0);
        expect(Number.isFinite(res.savedByOverlapHours)).toBe(true);

        for (let k = 0; k < res.sections.length; k++) {
          for (const prereq of res.sections[k].section.prerequisites) {
            const pIdx = ids.indexOf(prereq);
            expect(pIdx).toBeGreaterThanOrEqual(0);
            expect(pIdx).toBeLessThan(k);
          }
        }
      }
    }
    expect(pairCount).toBe(55);
  });
});

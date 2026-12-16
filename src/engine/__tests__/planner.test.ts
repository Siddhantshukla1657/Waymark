import { describe, expect, it } from "vitest";
import {
  applyMinimumPath,
  computePlanTimeline,
  getAssumedKnownCandidates,
} from "../planner";
import type { OrderedRoadmapSection, Section } from "../types";

function item(
  id: string,
  stage: Section["stage"],
  baseHours: number,
  minPath: boolean,
  prerequisites: string[] = []
): OrderedRoadmapSection {
  return {
    section: {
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
      proofOfSkill: "Complete proof task.",
      commonMistakes: ["Skipping drills."],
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
    },
    orderHint: 1,
    minPath,
    originRoadmaps: ["backend"],
  };
}

describe("time planner and minimum path", () => {
  const sample = [
    item("git", "foundations", 5, false),
    item("http", "foundations", 5, true, ["git"]),
    item("api", "core", 10, true, ["http"]),
    item("redis", "core", 10, false, ["api"]),
    item("k8s", "depth", 20, false, ["api"]),
  ];

  it("auto-includes non-minPath prerequisites required by minPath sections", () => {
    const { included, optional } = applyMinimumPath(sample, true);
    expect(included.map((s) => s.section.id)).toEqual(["git", "http", "api"]);
    expect(included[0].includedByMinPathPrereq).toBe(true);
    expect(included[0].requiredFor).toEqual(["http", "api"]);
    expect(optional.map((s) => s.section.id)).toEqual(["redis", "k8s"]);
  });

  it("computes 0.8x to 1.4x week ranges and excludes completed/assumed hours", () => {
    const res = computePlanTimeline({
      sections: sample,
      completed: { git: "2026-12-16" },
      assumedKnown: new Set(["http"]),
      hoursPerWeek: 10,
      minPathOnly: false,
      todayIso: "2026-12-16",
    });

    // Remaining: api (10) + redis (10) + k8s (20) = 40h
    expect(res.remainingHours).toBe(40);
    expect(res.lowWeeks).toBe(Math.ceil((40 * 0.8) / 10)); // 4
    expect(res.highWeeks).toBe(Math.ceil((40 * 1.4) / 10)); // 6
    expect(res.hoursByStage).toEqual({ foundations: 0, core: 20, depth: 20 });
  });

  it("detects deadline gap and offers minimum path hours per week", () => {
    const res = computePlanTimeline({
      sections: sample, // total 50h; minPath 20h
      completed: {},
      assumedKnown: new Set(),
      hoursPerWeek: 5,
      minPathOnly: false,
      deadline: "2027-01-13", // 4 weeks after 2026-12-16
      todayIso: "2026-12-16",
    });

    expect(res.deadlineInPast).toBe(false);
    expect(res.requiredHoursPerWeek).toBe(13); // ceil(50/4)
    expect(res.gapHoursPerWeek).toBe(8); // 13 - 5
    expect(res.minPathRequiredHoursPerWeek).toBe(5); // ceil(20/4)
  });

  it("flags deadlines in the past and returns zero weeks when fully done", () => {
    const past = computePlanTimeline({
      sections: sample,
      completed: {},
      assumedKnown: new Set(),
      hoursPerWeek: 8,
      minPathOnly: false,
      deadline: "2026-12-01",
      todayIso: "2026-12-16",
    });
    expect(past.deadlineInPast).toBe(true);

    const done = computePlanTimeline({
      sections: sample,
      completed: {
        git: "2026-12-16",
        http: "2026-12-16",
        api: "2026-12-16",
        redis: "2026-12-16",
        k8s: "2026-12-16",
      },
      assumedKnown: new Set(),
      hoursPerWeek: 8,
      minPathOnly: false,
    });
    expect(done.allDone).toBe(true);
    expect(done.lowWeeks).toBe(0);
    expect(done.highWeeks).toBe(0);
  });

  it("suggests assumed-known candidates by experience level", () => {
    expect(getAssumedKnownCandidates(sample, "new")).toEqual([]);
    expect(getAssumedKnownCandidates(sample, "some_experience")).toEqual([
      "git",
      "http",
    ]);
    expect(getAssumedKnownCandidates(sample, "comfortable")).toEqual([
      "git",
      "http",
      "api",
    ]);
  });
});

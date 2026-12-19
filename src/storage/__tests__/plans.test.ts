import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { DirectoryRoadmapPreview } from "@/components/home/HomeDirectory";
import { buildAllSectionsMap, computePlanSummary } from "@/engine/plan-summary";
import type { Section } from "@/engine/types";
import {
  isSubsumedAutoPlan,
  organizePlansForDisplay,
  resolveContinuePlan,
} from "../plans";
import type { StoredPlan } from "../schema";
import {
  STORAGE_KEYS,
  markSectionCompleted,
  recordSectionOpened,
  resetAllData,
  savePlanRecord,
  setLastPlan,
  setLastRoadmap,
} from "../store";

function makePlan(overrides: Partial<StoredPlan> & { id: string }): StoredPlan {
  return {
    name: overrides.id,
    roadmapIds: ["full-stack"],
    weights: { "full-stack": 100 },
    hoursPerWeek: 8,
    levels: { "full-stack": "new" },
    minPathOnly: false,
    createdAt: "2026-12-16T00:00:00Z",
    updatedAt: "2026-12-16T00:00:00Z",
    ...overrides,
  };
}

function makeSection(
  id: string,
  title: string,
  stage: Section["stage"] = "foundations",
  prerequisites: string[] = [],
  baseHours = 4
): Section {
  return {
    id,
    title,
    kind: "learn",
    stage,
    baseHours,
    prerequisites,
    summary: title,
    whyItMatters: title,
    whatToLearn: [],
    howToLearn: [],
    proofOfSkill: title,
    commonMistakes: [],
    resources: [],
    lastReviewed: "2026-12-16",
    quickNoteMarkdown: "",
  };
}

describe("plan organization and continue resolution", () => {
  it("places merged plans above singular plans and hides subsumed auto plans", () => {
    const autoFullStack = makePlan({
      id: "plan-full-stack",
      name: "Full stack",
      roadmapIds: ["full-stack"],
    });
    const autoCyber = makePlan({
      id: "plan-cybersecurity",
      name: "Cybersecurity",
      roadmapIds: ["cybersecurity"],
    });
    const standaloneBackend = makePlan({
      id: "plan-backend",
      name: "Backend",
      roadmapIds: ["backend"],
      standalone: true,
    });
    const merged = makePlan({
      id: "plan-merge-1",
      name: "Full stack + Cybersecurity",
      roadmapIds: ["full-stack", "cybersecurity"],
      weights: { "full-stack": 60, cybersecurity: 40 },
      levels: { "full-stack": "new", cybersecurity: "new" },
    });

    expect(isSubsumedAutoPlan(autoFullStack)).toBe(true);
    expect(isSubsumedAutoPlan(standaloneBackend)).toBe(false);

    const organized = organizePlansForDisplay([
      autoFullStack,
      autoCyber,
      standaloneBackend,
      merged,
    ]);
    expect(organized.map((p) => p.id)).toEqual([
      "plan-merge-1",
      "plan-backend",
    ]);
  });

  it("keeps customized singular plans visible below merged plans", () => {
    const customizedFullStack = makePlan({
      id: "plan-full-stack",
      name: "Full stack",
      roadmapIds: ["full-stack"],
      hoursPerWeek: 12,
    });
    const merged = makePlan({
      id: "plan-merge-1",
      name: "Full stack + Cybersecurity",
      roadmapIds: ["full-stack", "cybersecurity"],
      weights: { "full-stack": 50, cybersecurity: 50 },
      levels: { "full-stack": "new", cybersecurity: "new" },
    });

    const organized = organizePlansForDisplay([customizedFullStack, merged]);
    expect(organized.map((p) => p.id)).toEqual([
      "plan-merge-1",
      "plan-full-stack",
    ]);
  });

  it("resolves Continue to the merged plan instead of a legacy auto-created singular plan", () => {
    const autoFullStack = makePlan({
      id: "plan-full-stack",
      name: "Full stack",
      roadmapIds: ["full-stack"],
    });
    const merged = makePlan({
      id: "plan-merge-1",
      name: "Full stack + Cybersecurity",
      roadmapIds: ["full-stack", "cybersecurity"],
      weights: { "full-stack": 60, cybersecurity: 40 },
      levels: { "full-stack": "new", cybersecurity: "new" },
    });

    const res = resolveContinuePlan(
      [autoFullStack, merged],
      "plan-full-stack",
      "full-stack"
    );
    expect(res.plan?.id).toBe("plan-merge-1");
  });

  it("resolves Continue to standalone full-stack when chosen standalone", () => {
    const standaloneFullStack = makePlan({
      id: "plan-full-stack",
      name: "Full stack",
      roadmapIds: ["full-stack"],
      standalone: true,
    });
    const res = resolveContinuePlan(
      [standaloneFullStack],
      "plan-full-stack",
      "full-stack"
    );
    expect(res.plan?.id).toBe("plan-full-stack");
    expect(res.roadmapId).toBe("full-stack");
  });

  it("computes merged plan summary across constituent roadmaps", () => {
    const htmlSec = makeSection("semantic-html", "Semantic HTML");
    const sqlSec = makeSection("sql-fundamentals", "SQL fundamentals", "core", [
      "semantic-html",
    ]);
    const cyberSec = makeSection("cyber-foundations", "Security foundations");

    const roadmaps: DirectoryRoadmapPreview[] = [
      {
        id: "full-stack",
        title: "Full stack engineer",
        kind: "tech",
        audience: "",
        estimatedWeeksAt8h: "2–3 wk",
        live: true,
        totalHours: 8,
        sections: [htmlSec, sqlSec],
        sectionMeta: [
          { sectionId: "semantic-html", orderHint: 10, minPath: true },
          { sectionId: "sql-fundamentals", orderHint: 20, minPath: true },
        ],
      },
      {
        id: "cybersecurity",
        title: "Cybersecurity",
        kind: "tech",
        audience: "",
        estimatedWeeksAt8h: "1–2 wk",
        live: true,
        totalHours: 4,
        sections: [cyberSec],
        sectionMeta: [
          { sectionId: "cyber-foundations", orderHint: 10, minPath: true },
        ],
      },
    ];

    const merged = makePlan({
      id: "plan-merge-1",
      name: "Full stack + Cybersecurity",
      roadmapIds: ["full-stack", "cybersecurity"],
      weights: { "full-stack": 50, cybersecurity: 50 },
      levels: { "full-stack": "new", cybersecurity: "new" },
    });

    const summary = computePlanSummary(
      merged,
      new Map(roadmaps.map((r) => [r.id, r])),
      buildAllSectionsMap(roadmaps),
      { "semantic-html": "2026-12-16" },
      new Set()
    );

    expect(summary).not.toBeNull();
    expect(summary?.doneCount).toBe(1);
    expect(summary?.totalCount).toBe(3);
    expect(summary?.nextUp.primary?.id).toBe("cyber-foundations");
    expect(summary?.nextUpOriginRoadmapId).toBe("cybersecurity");
  });
});

describe("store completion tracking with merged vs standalone plans", () => {
  const originalWindow = globalThis.window;

  beforeEach(() => {
    const store = new Map<string, string>();
    (globalThis as { window?: unknown }).window = {
      localStorage: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => {
          store.set(k, v);
        },
        removeItem: (k: string) => {
          store.delete(k);
        },
      },
      addEventListener: () => {},
    };
    resetAllData();
  });

  afterEach(() => {
    (globalThis as { window?: unknown }).window = originalWindow;
  });

  it("does not spawn singular plans when progressing inside an active merged plan", () => {
    const merged = makePlan({
      id: "plan-merge-1",
      name: "Full stack + Cybersecurity",
      roadmapIds: ["full-stack", "cybersecurity"],
      weights: { "full-stack": 60, cybersecurity: 40 },
      levels: { "full-stack": "new", cybersecurity: "new" },
    });
    savePlanRecord(merged);

    const afterFirst = markSectionCompleted(
      "sql-fundamentals",
      "full-stack",
      "plan-merge-1"
    );
    const afterSecond = markSectionCompleted(
      "cyber-security-foundations",
      "cybersecurity",
      "plan-merge-1"
    );

    expect(afterFirst.plans.plans).toHaveLength(1);
    expect(afterSecond.plans.plans).toHaveLength(1);
    expect(afterSecond.plans.plans[0].id).toBe("plan-merge-1");
    expect(afterSecond.settings.lastPlanId).toBe("plan-merge-1");
  });

  it("updates lastPlanId and lastRoadmapId to full-stack when completing standalone", () => {
    const merged = makePlan({
      id: "plan-merge-1",
      name: "Full stack + Cybersecurity",
      roadmapIds: ["full-stack", "cybersecurity"],
      weights: { "full-stack": 60, cybersecurity: 40 },
      levels: { "full-stack": "new", cybersecurity: "new" },
    });
    savePlanRecord(merged);
    setLastPlan("plan-merge-1");
    setLastRoadmap("full-stack");

    const after = markSectionCompleted("sql-fundamentals", "full-stack");
    expect(after.settings.lastPlanId).toBe("plan-full-stack");
    expect(after.settings.lastRoadmapId).toBe("full-stack");
    const created = after.plans.plans.find((p) => p.id === "plan-full-stack");
    expect(created?.standalone).toBe(true);
    expect(
      JSON.parse(window.localStorage.getItem(STORAGE_KEYS.settings) || "{}")
        .lastPlanId
    ).toBe("plan-full-stack");
  });

  it("tracks last opened section and its plan across merged vs standalone contexts", () => {
    const standaloneFrontend = makePlan({
      id: "plan-frontend",
      name: "Frontend",
      roadmapIds: ["frontend"],
      weights: { frontend: 100 },
      levels: { frontend: "new" },
      standalone: true,
    });
    const merged = makePlan({
      id: "plan-merge-1",
      name: "Frontend + Backend",
      roadmapIds: ["frontend", "backend"],
      weights: { frontend: 50, backend: 50 },
      levels: { frontend: "new", backend: "new" },
    });
    savePlanRecord(standaloneFrontend);
    savePlanRecord(merged);

    // Opening a section inside the merged plan keeps lastSectionPlanId on merged
    const inMerged = recordSectionOpened("semantic-html", "plan-merge-1");
    expect(inMerged.settings.lastSectionId).toBe("semantic-html");
    expect(inMerged.settings.lastSectionPlanId).toBe("plan-merge-1");
    expect(inMerged.settings.lastPlanId).toBe("plan-merge-1");

    // Browsing a roadmap trail without opening a section does not clobber the active merged plan
    const browsed = setLastRoadmap("backend");
    expect(browsed.settings.lastPlanId).toBe("plan-merge-1");
    expect(browsed.settings.lastSectionPlanId).toBe("plan-merge-1");

    const resolvedFromMerged = resolveContinuePlan(
      browsed.plans.plans,
      browsed.settings.lastPlanId,
      browsed.settings.lastRoadmapId,
      browsed.settings.lastSectionPlanId
    );
    expect(resolvedFromMerged.plan?.id).toBe("plan-merge-1");

    // Explicitly opening a section inside standalone Frontend switches Continue to Frontend
    const inStandalone = recordSectionOpened(
      "css-layout-and-responsive",
      null,
      "frontend"
    );
    expect(inStandalone.settings.lastSectionId).toBe("css-layout-and-responsive");
    expect(inStandalone.settings.lastSectionPlanId).toBe("plan-frontend");
    expect(inStandalone.settings.lastPlanId).toBe("plan-frontend");

    const resolvedFromStandalone = resolveContinuePlan(
      inStandalone.plans.plans,
      inStandalone.settings.lastPlanId,
      inStandalone.settings.lastRoadmapId,
      inStandalone.settings.lastSectionPlanId
    );
    expect(resolvedFromStandalone.plan?.id).toBe("plan-frontend");
    expect(resolvedFromStandalone.roadmapId).toBe("frontend");
  });
});

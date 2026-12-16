import { describe, expect, it } from "vitest";
import {
  PlansStoreSchema,
  ProgressStoreSchema,
  SettingsStoreSchema,
} from "../schema";

describe("storage schemas", () => {
  it("validates progress, plans, and settings payloads", () => {
    const progress = ProgressStoreSchema.parse({
      schemaVersion: 1,
      completed: { "git-basics": "2026-12-16" },
      assumedKnown: ["terminal-and-shell"],
    });
    expect(progress.completed["git-basics"]).toBe("2026-12-16");

    const plans = PlansStoreSchema.parse({
      schemaVersion: 1,
      plans: [
        {
          id: "plan-backend",
          name: "Backend",
          roadmapIds: ["backend"],
          weights: { backend: 100 },
          hoursPerWeek: 8,
          levels: { backend: "new" },
          minPathOnly: false,
          createdAt: "2026-12-16T00:00:00Z",
          updatedAt: "2026-12-16T00:00:00Z",
        },
      ],
    });
    expect(plans.plans).toHaveLength(1);

    const settings = SettingsStoreSchema.parse({
      schemaVersion: 1,
      theme: "system",
      lastPlanId: null,
      lastRoadmapId: "backend",
    });
    expect(settings.theme).toBe("system");
  });
});

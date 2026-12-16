import { describe, expect, it } from "vitest";
import { mergeSnapshots, previewBackupJson } from "../backup";
import { decodeShareFragment, encodeShareFragment } from "../share";
import type { WaymarkSnapshot } from "../store";

const baseSnapshot: WaymarkSnapshot = {
  progress: {
    schemaVersion: 1,
    completed: { "git-basics": "2026-12-15" },
    assumedKnown: [],
  },
  plans: { schemaVersion: 1, plans: [] },
  settings: {
    schemaVersion: 1,
    theme: "system",
    lastPlanId: null,
    lastRoadmapId: "backend",
  },
  notes: { schemaVersion: 1, notes: {} },
  storageAvailable: true,
  readError: false,
};

describe("backup and share link", () => {
  it("rejects non-waymark files and newer schema versions cleanly", () => {
    const nonWaymark = previewBackupJson('{"foo":1}', baseSnapshot);
    expect(nonWaymark.valid).toBe(false);

    const newer = previewBackupJson(
      JSON.stringify({
        app: "waymark",
        schemaVersion: 99,
        exportedAt: "2027-01-01",
        progress: baseSnapshot.progress,
        plans: baseSnapshot.plans,
      }),
      baseSnapshot
    );
    expect(newer.valid).toBe(false);
    if (!newer.valid) {
      expect(newer.message).toContain("newer version");
    }
  });

  it("merges completed sections keeping the earlier completion date", () => {
    const preview = previewBackupJson(
      JSON.stringify({
        app: "waymark",
        schemaVersion: 1,
        exportedAt: "2026-12-16",
        progress: {
          schemaVersion: 1,
          completed: {
            "git-basics": "2026-12-10",
            "linux-fundamentals": "2026-12-16",
          },
          assumedKnown: [],
        },
        plans: { schemaVersion: 1, plans: [] },
      }),
      baseSnapshot
    );
    expect(preview.valid).toBe(true);
    if (preview.valid) {
      expect(preview.summary.newSectionsAddedOnMerge).toBe(1);
      const merged = mergeSnapshots(baseSnapshot, preview.backup);
      expect(merged.progress.completed["git-basics"]).toBe("2026-12-10");
      expect(merged.progress.completed["linux-fundamentals"]).toBe("2026-12-16");
    }
  });

  it("round-trips progress via compact share fragment and rejects damaged links", () => {
    const hash = encodeShareFragment(
      { "git-basics": "2026-12-16", "http-and-the-web": "2026-12-16" },
      ["terminal-and-shell"]
    );
    const decoded = decodeShareFragment(hash);
    expect(decoded.valid).toBe(true);
    if (decoded.valid) {
      expect(decoded.backup.progress.completed["http-and-the-web"]).toBe(
        "2026-12-16"
      );
      expect(decoded.backup.progress.assumedKnown).toEqual([
        "terminal-and-shell",
      ]);
    }

    const broken = decodeShareFragment("#import=not-valid-base64!!!");
    expect(broken.valid).toBe(false);
  });
});

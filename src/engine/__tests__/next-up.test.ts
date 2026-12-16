import { describe, expect, it } from "vitest";
import { computeNextUp } from "../next-up";
import type { Section } from "../types";

function sec(id: string, prerequisites: string[] = []): Section {
  return {
    id,
    title: id,
    kind: "learn",
    stage: "foundations",
    baseHours: 4,
    prerequisites,
    lastReviewed: "2026-12-16",
    summary: "Summary text for testing purposes only.",
    whyItMatters: "Why it matters text for testing purposes only.",
    whatToLearn: ["Topic 1"],
    howToLearn: [{ mode: "read", guidance: "Read documentation carefully." }],
    proofOfSkill: "Build a small proof task.",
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
    quickNoteMarkdown: "Note body",
  };
}

describe("computeNextUp", () => {
  it("picks the first ready section and up to two parallel alternatives", () => {
    const sections = [
      sec("git"),
      sec("linux"),
      sec("http", ["linux"]),
      sec("sql"),
      sec("shell"),
    ];

    const res = computeNextUp(sections, {});
    expect(res.allDone).toBe(false);
    expect(res.primary?.id).toBe("git");
    expect(res.alternatives.map((s) => s.id)).toEqual(["linux", "sql"]);
  });

  it("unlocks dependent sections after completion or assumed-known", () => {
    const sections = [
      sec("linux"),
      sec("http", ["linux"]),
      sec("api", ["http"]),
    ];

    const res = computeNextUp(sections, { linux: "2026-12-16" });
    expect(res.primary?.id).toBe("http");
    expect(res.alternatives).toEqual([]);

    const res2 = computeNextUp(
      sections,
      { linux: "2026-12-16" },
      new Set(["http"])
    );
    expect(res2.primary?.id).toBe("api");
  });

  it("handles out-of-order completions by keeping earliest ready section", () => {
    const sections = [
      sec("git"),
      sec("linux"),
      sec("http", ["linux"]),
      sec("api", ["http"]),
    ];

    const res = computeNextUp(sections, { api: "2026-12-16" });
    expect(res.primary?.id).toBe("git");
    expect(res.alternatives.map((s) => s.id)).toEqual(["linux"]);
  });

  it("reports allDone when every section is completed or assumed known", () => {
    const sections = [sec("git"), sec("linux")];
    const res = computeNextUp(
      sections,
      { git: "2026-12-16" },
      new Set(["linux"])
    );
    expect(res.allDone).toBe(true);
    expect(res.primary).toBeNull();
    expect(res.alternatives).toEqual([]);
  });
});

import { describe, expect, it } from "vitest";
import {
  findCycle,
  getDirectUnlocks,
  getTransitivePrerequisites,
  topologicalOrder,
} from "../graph";
import type { Section } from "../types";

function makeSection(
  id: string,
  stage: Section["stage"],
  prerequisites: string[] = []
): Section {
  return {
    id,
    title: id,
    kind: "learn",
    stage,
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

describe("graph utilities", () => {
  it("returns null when graph is acyclic", () => {
    const sections = [
      makeSection("a", "foundations"),
      makeSection("b", "core", ["a"]),
      makeSection("c", "depth", ["b"]),
    ];
    expect(findCycle(sections)).toBeNull();
  });

  it("detects a cycle and returns the cycle path", () => {
    const sections = [
      makeSection("a", "foundations", ["c"]),
      makeSection("b", "core", ["a"]),
      makeSection("c", "depth", ["b"]),
    ];
    const cycle = findCycle(sections);
    expect(cycle).not.toBeNull();
    expect(cycle![0]).toBe(cycle![cycle!.length - 1]);
  });

  it("orders sections topologically respecting stage and order hints", () => {
    const sections = [
      makeSection("api", "core", ["http"]),
      makeSection("http", "foundations", ["net"]),
      makeSection("git", "foundations"),
      makeSection("net", "foundations"),
    ];
    const hints = new Map([
      ["git", 0],
      ["net", 1],
      ["http", 2],
      ["api", 3],
    ]);

    const ordered = topologicalOrder(sections, hints).map((s) => s.id);
    expect(ordered).toEqual(["git", "net", "http", "api"]);
  });

  it("computes transitive prerequisites and direct unlocks", () => {
    const sections = [
      makeSection("a", "foundations"),
      makeSection("b", "foundations", ["a"]),
      makeSection("c", "core", ["b"]),
      makeSection("d", "depth", ["a"]),
    ];
    const byId = new Map(sections.map((s) => [s.id, s]));

    expect(Array.from(getTransitivePrerequisites("c", byId)).sort()).toEqual([
      "a",
      "b",
    ]);
    expect(getDirectUnlocks("a", sections).map((s) => s.id)).toEqual(["b", "d"]);
  });
});

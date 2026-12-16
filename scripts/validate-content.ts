import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import { RoadmapSchema, SectionFrontmatterSchema } from "../src/content/schema";
import { countNoteWords, countVisualBlocks } from "../src/content/markdown";
import { findCycle, topologicalOrder } from "../src/engine/graph";
import type { Roadmap, Section } from "../src/engine/types";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const SECTIONS_DIR = path.join(CONTENT_ROOT, "sections");
const ROADMAPS_DIR = path.join(CONTENT_ROOT, "roadmaps");

function fail(errors: string[]): never {
  console.error(`\nContent validation failed (${errors.length} error(s)):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

function main() {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!fs.existsSync(SECTIONS_DIR)) {
    fail([`Missing sections directory: ${SECTIONS_DIR}`]);
  }
  if (!fs.existsSync(ROADMAPS_DIR)) {
    fail([`Missing roadmaps directory: ${ROADMAPS_DIR}`]);
  }

  const sectionFiles = fs
    .readdirSync(SECTIONS_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();
  const roadmapFiles = fs
    .readdirSync(ROADMAPS_DIR)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .sort();

  const sections: Section[] = [];
  const sectionsById = new Map<string, Section>();

  for (const file of sectionFiles) {
    const filePath = path.join(SECTIONS_DIR, file);
    const raw = fs.readFileSync(filePath, "utf8");
    let parsed;
    try {
      parsed = matter(raw);
    } catch (e) {
      errors.push(`[section:${file}] Invalid frontmatter YAML: ${(e as Error).message}`);
      continue;
    }
    const res = SectionFrontmatterSchema.safeParse(parsed.data);

    if (!res.success) {
      for (const issue of res.error.issues) {
        errors.push(
          `[section:${file}] ${issue.path.join(".") || "frontmatter"}: ${issue.message}`
        );
      }
      continue;
    }

    const fm = res.data;
    const expectedFile = `${fm.id}.md`;
    if (file !== expectedFile) {
      errors.push(
        `[section:${file}] Filename must match frontmatter id "${fm.id}" (${expectedFile})`
      );
    }
    if (sectionsById.has(fm.id)) {
      errors.push(`[section:${file}] Duplicate section id "${fm.id}"`);
      continue;
    }

    const noteBody = parsed.content.trim();
    const words = countNoteWords(noteBody);
    if (words < 150 || words > 300) {
      errors.push(
        `[section:${file}] Quick note word count is ${words} (must be 150–300 words)`
      );
    }

    const { codeBlocks, tables } = countVisualBlocks(noteBody);
    if (codeBlocks + tables > 1) {
      errors.push(
        `[section:${file}] Quick note has ${codeBlocks} code block(s) and ${tables} table(s); max 1 visual block allowed`
      );
    }

    if (!/(^|\n)(#{2,3}\s*recap|\*\*recap\*\*)/i.test(noteBody)) {
      errors.push(
        `[section:${file}] Quick note must end with a Recap heading/block`
      );
    }

    const section: Section = {
      ...fm,
      quickNoteMarkdown: noteBody,
    };
    sections.push(section);
    sectionsById.set(section.id, section);
  }

  // Validate prerequisites exist
  for (const sec of sections) {
    for (const prereq of sec.prerequisites) {
      if (prereq === sec.id) {
        errors.push(`[section:${sec.id}.md] Section cannot require itself`);
      } else if (!sectionsById.has(prereq)) {
        errors.push(
          `[section:${sec.id}.md] Unknown prerequisite "${prereq}"`
        );
      }
    }
  }

  // Global cycle check
  const cycle = findCycle(sections);
  if (cycle) {
    errors.push(`Global prerequisite cycle detected: ${cycle.join(" -> ")}`);
  }

  // Validate roadmaps
  const roadmaps: Roadmap[] = [];
  const roadmapsById = new Map<string, Roadmap>();

  for (const file of roadmapFiles) {
    const filePath = path.join(ROADMAPS_DIR, file);
    const raw = fs.readFileSync(filePath, "utf8");
    let rawYaml: unknown;
    try {
      rawYaml = YAML.parse(raw);
    } catch (e) {
      errors.push(`[roadmap:${file}] Invalid YAML: ${(e as Error).message}`);
      continue;
    }

    const res = RoadmapSchema.safeParse(rawYaml);
    if (!res.success) {
      for (const issue of res.error.issues) {
        errors.push(
          `[roadmap:${file}] ${issue.path.join(".") || "root"}: ${issue.message}`
        );
      }
      continue;
    }

    const rm = res.data;
    const expectedFile = `${rm.id}.yaml`;
    if (file !== expectedFile) {
      errors.push(
        `[roadmap:${file}] Filename must match roadmap id "${rm.id}" (${expectedFile})`
      );
    }
    if (roadmapsById.has(rm.id)) {
      errors.push(`[roadmap:${file}] Duplicate roadmap id "${rm.id}"`);
      continue;
    }

    const trackIds = new Set((rm.tracks ?? []).map((t) => t.id));
    const seenInRoadmap = new Set<string>();
    const rmSections: Section[] = [];

    for (const ref of rm.sections) {
      if (seenInRoadmap.has(ref.sectionId)) {
        errors.push(
          `[roadmap:${file}] Duplicate sectionId "${ref.sectionId}"`
        );
      }
      seenInRoadmap.add(ref.sectionId);

      const sec = sectionsById.get(ref.sectionId);
      if (!sec) {
        errors.push(
          `[roadmap:${file}] Unknown sectionId "${ref.sectionId}"`
        );
      } else {
        rmSections.push(sec);
      }

      if (ref.trackId && !trackIds.has(ref.trackId)) {
        errors.push(
          `[roadmap:${file}] Section "${ref.sectionId}" references unknown trackId "${ref.trackId}"`
        );
      }
    }

    // Check internal prerequisites are included in the roadmap and minPath closure warning
    for (const ref of rm.sections) {
      const sec = sectionsById.get(ref.sectionId);
      if (!sec) continue;
      for (const prereq of sec.prerequisites) {
        if (!seenInRoadmap.has(prereq)) {
          errors.push(
            `[roadmap:${file}] Section "${sec.id}" requires "${prereq}" which is missing from this roadmap`
          );
        }
      }
      if (ref.minPath) {
        for (const prereq of sec.prerequisites) {
          const prereqRef = rm.sections.find((r) => r.sectionId === prereq);
          if (prereqRef && !prereqRef.minPath) {
            warnings.push(
              `[roadmap:${file}] minPath section "${sec.id}" has non-minPath prerequisite "${prereq}" (will be auto-included at runtime)`
            );
          }
        }
      }
    }

    // Ensure topological order succeeds
    if (rmSections.length === rm.sections.length && !cycle) {
      const hints = new Map(rm.sections.map((r) => [r.sectionId, r.orderHint]));
      topologicalOrder(rmSections, hints);
    }

    roadmaps.push(rm);
    roadmapsById.set(rm.id, rm);
  }

  if (warnings.length > 0) {
    console.warn(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.warn(`  ! ${w}`);
  }

  if (errors.length > 0) {
    fail(errors);
  }

  console.log(
    `Content valid: ${sections.length} section(s), ${roadmaps.length} roadmap(s), 0 cycles.`
  );
}

main();

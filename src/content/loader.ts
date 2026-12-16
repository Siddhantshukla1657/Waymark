import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import { RoadmapSchema, SectionFrontmatterSchema } from "./schema";
import { renderQuickNoteHtml } from "./markdown";
import type { OrderedRoadmapSection, Roadmap, Section } from "../engine/types";
import { topologicalOrder } from "../engine/graph";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const SECTIONS_DIR = path.join(CONTENT_ROOT, "sections");
const ROADMAPS_DIR = path.join(CONTENT_ROOT, "roadmaps");

export function loadAllSections(): Section[] {
  if (!fs.existsSync(SECTIONS_DIR)) return [];
  const files = fs
    .readdirSync(SECTIONS_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(SECTIONS_DIR, file), "utf8");
    const parsed = matter(raw);
    const fm = SectionFrontmatterSchema.parse(parsed.data);
    const quickNoteMarkdown = parsed.content.trim();
    return {
      ...fm,
      quickNoteMarkdown,
      quickNoteHtml: renderQuickNoteHtml(quickNoteMarkdown),
    };
  });
}

export function loadAllRoadmaps(): Roadmap[] {
  if (!fs.existsSync(ROADMAPS_DIR)) return [];
  const files = fs
    .readdirSync(ROADMAPS_DIR)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .sort();

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(ROADMAPS_DIR, file), "utf8");
    const data = YAML.parse(raw);
    return RoadmapSchema.parse(data);
  });
}

export function getRoadmapOrderedSections(
  roadmap: Roadmap,
  sectionsById: ReadonlyMap<string, Section>
): OrderedRoadmapSection[] {
  const refById = new Map(roadmap.sections.map((r) => [r.sectionId, r]));
  const hints = new Map(
    roadmap.sections.map((r) => [r.sectionId, r.orderHint])
  );
  const included: Section[] = [];

  for (const ref of roadmap.sections) {
    const sec = sectionsById.get(ref.sectionId);
    if (sec) included.push(sec);
  }

  const ordered = topologicalOrder(included, hints);
  return ordered.map((section) => {
    const ref = refById.get(section.id)!;
    return {
      section,
      orderHint: ref.orderHint,
      minPath: ref.minPath,
      trackId: ref.trackId,
      originRoadmaps: [roadmap.id],
    };
  });
}

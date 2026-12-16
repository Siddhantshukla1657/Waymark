export type SectionKind =
  | "learn"
  | "practice"
  | "project"
  | "gear"
  | "checkpoint";

export type Stage = "foundations" | "core" | "depth";

export type SectionState =
  | "not-started"
  | "next-up"
  | "completed"
  | "assumed-known";

export type ResourceType = "read" | "watch" | "build" | "drill";

export interface Resource {
  title: string;
  url: string;
  type: ResourceType;
  free: boolean;
  checkedOn: string;
}

export interface HowToLearnStep {
  mode: ResourceType;
  guidance: string;
}

export interface PracticeSpec {
  exercise: string;
  frequency: string;
  whatGoodLooksLike: string;
}

export type GearTier = "starter" | "step-up" | "serious";

export interface GearItem {
  name: string;
  tier: GearTier;
  purpose: string;
  priceBand: string;
  upgradeWhen: string;
  checkedOn: string;
}

export interface SectionFrontmatter {
  id: string;
  title: string;
  kind: SectionKind;
  stage: Stage;
  baseHours: number;
  prerequisites: string[];
  lastReviewed: string;
  summary: string;
  whyItMatters: string;
  whatToLearn?: string[];
  practice?: PracticeSpec;
  gear?: GearItem[];
  howToLearn: HowToLearnStep[];
  proofOfSkill: string;
  commonMistakes: string[];
  resources: Resource[];
}

export interface Section extends SectionFrontmatter {
  quickNoteMarkdown: string;
  quickNoteHtml?: string;
}

export type RoadmapKind = "tech" | "craft";

export interface Track {
  id: string;
  title: string;
  description: string;
}

export interface RoadmapSectionRef {
  sectionId: string;
  orderHint: number;
  minPath: boolean;
  trackId?: string;
}

export interface Roadmap {
  id: string;
  title: string;
  kind: RoadmapKind;
  audience: string;
  description: string;
  reviewedBy: string;
  lastReviewed: string;
  tracks?: Track[];
  sections: RoadmapSectionRef[];
}

export type ExperienceLevel = "new" | "some_experience" | "comfortable";

export interface Plan {
  id: string;
  name: string;
  roadmapIds: string[];
  weights: Record<string, number>;
  hoursPerWeek: number;
  levels: Record<string, ExperienceLevel>;
  selectedTracks?: Record<string, string[]>;
  deadline?: string;
  minPathOnly: boolean;
  minPathByRoadmap?: Record<string, boolean>;
  createdAt: string;
  updatedAt: string;
}

export type ProgressMap = Record<string, string>; // sectionId -> ISO date

export interface OrderedRoadmapSection {
  section: Section;
  orderHint: number;
  minPath: boolean;
  trackId?: string;
  originRoadmaps: string[];
  requiredFor?: string[];
}

export interface NextUpResult {
  primary: Section | null;
  alternatives: Section[];
  allDone: boolean;
}

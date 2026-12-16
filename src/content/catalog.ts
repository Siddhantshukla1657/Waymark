import type { RoadmapKind } from "../engine/types";

export interface PlannedRoadmapStub {
  id: string;
  title: string;
  kind: RoadmapKind;
  audience: string;
  estimatedWeeksAt8h: string;
}

export const PLANNED_ROADMAPS: PlannedRoadmapStub[] = [
  {
    id: "frontend",
    title: "Frontend engineer",
    kind: "tech",
    audience: "For building accessible, responsive interfaces and client web apps.",
    estimatedWeeksAt8h: "~22 wk",
  },
  {
    id: "backend",
    title: "Backend engineer",
    kind: "tech",
    audience: "For students and developers building APIs, databases, and server-side systems.",
    estimatedWeeksAt8h: "~24 wk",
  },
  {
    id: "full-stack",
    title: "Full stack engineer",
    kind: "tech",
    audience: "For shipping complete web products across UI, API, and deployment.",
    estimatedWeeksAt8h: "~34 wk",
  },
  {
    id: "dsa-interview",
    title: "DSA and interview prep",
    kind: "tech",
    audience: "For structured problem solving and placement or job coding rounds.",
    estimatedWeeksAt8h: "~20 wk",
  },
  {
    id: "data-analyst",
    title: "Data analyst",
    kind: "tech",
    audience: "For turning raw spreadsheets and SQL tables into clear business decisions.",
    estimatedWeeksAt8h: "~18 wk",
  },
  {
    id: "ml-ai",
    title: "ML / AI engineer",
    kind: "tech",
    audience: "For training models, building LLM workflows, and evaluating AI systems.",
    estimatedWeeksAt8h: "~28 wk",
  },
  {
    id: "devops-cloud",
    title: "DevOps and cloud",
    kind: "tech",
    audience: "For automating CI/CD, containers, cloud infrastructure, and reliability.",
    estimatedWeeksAt8h: "~22 wk",
  },
  {
    id: "ui-ux",
    title: "UI/UX design",
    kind: "tech",
    audience: "For user research, information architecture, and interface systems.",
    estimatedWeeksAt8h: "~18 wk",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    kind: "tech",
    audience: "For defensive blue-team operations and offensive red-team testing.",
    estimatedWeeksAt8h: "~26 wk",
  },
  {
    id: "photography",
    title: "Photography",
    kind: "craft",
    audience: "For mastering exposure, light, composition, and sensible gear upgrades.",
    estimatedWeeksAt8h: "~12 wk",
  },
  {
    id: "cooking",
    title: "Cooking",
    kind: "craft",
    audience: "For building core knife, heat, and flavour instincts from scratch.",
    estimatedWeeksAt8h: "~12 wk",
  },
];

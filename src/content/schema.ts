import { z } from "zod";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
const yearMonthOrDateRegex = /^\d{4}-\d{2}(-\d{2})?$/;
const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const ResourceTypeSchema = z.enum(["read", "watch", "build", "drill"]);

export const ResourceSchema = z.object({
  title: z.string().min(2).max(140),
  url: z.string().url(),
  type: ResourceTypeSchema,
  free: z.boolean(),
  checkedOn: z.string().regex(yearMonthOrDateRegex, "Use YYYY-MM or YYYY-MM-DD"),
});

export const HowToLearnStepSchema = z.object({
  mode: ResourceTypeSchema,
  guidance: z.string().min(5).max(400),
});

export const PracticeSpecSchema = z.object({
  exercise: z.string().min(10).max(600),
  frequency: z.string().min(3).max(160),
  whatGoodLooksLike: z.string().min(10).max(400),
});

export const GearItemSchema = z.object({
  name: z.string().min(2).max(140),
  tier: z.enum(["starter", "step-up", "serious"]),
  purpose: z.string().min(5).max(300),
  priceBand: z.string().min(2).max(80),
  upgradeWhen: z.string().min(5).max(300),
  checkedOn: z.string().regex(yearMonthOrDateRegex, "Use YYYY-MM or YYYY-MM-DD"),
});

export const SectionFrontmatterSchema = z
  .object({
    id: z.string().regex(slugRegex, "Section ID must be lowercase kebab-case"),
    title: z.string().min(2).max(120),
    kind: z.enum(["learn", "practice", "project", "gear", "checkpoint"]),
    stage: z.enum(["foundations", "core", "depth"]),
    baseHours: z.number().positive().max(120),
    prerequisites: z.array(z.string().regex(slugRegex)),
    lastReviewed: z.string().regex(isoDateRegex, "Use YYYY-MM-DD"),
    summary: z.string().min(15).max(350),
    whyItMatters: z.string().min(20).max(800),
    whatToLearn: z.array(z.string().min(3).max(240)).min(1).max(10).optional(),
    practice: PracticeSpecSchema.optional(),
    gear: z.array(GearItemSchema).min(1).max(12).optional(),
    howToLearn: z.array(HowToLearnStepSchema).min(1).max(4),
    proofOfSkill: z.string().min(15).max(500),
    commonMistakes: z.array(z.string().min(5).max(300)).min(1).max(8),
    resources: z.array(ResourceSchema).min(1).max(5),
  })
  .superRefine((data, ctx) => {
    if (data.kind === "practice" && !data.practice) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["practice"],
        message: "Practice sections must define a practice block",
      });
    }
    if (data.kind === "gear" && (!data.gear || data.gear.length === 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["gear"],
        message: "Gear sections must define at least one gear item",
      });
    }
    if (
      (data.kind === "learn" ||
        data.kind === "project" ||
        data.kind === "checkpoint") &&
      (!data.whatToLearn || data.whatToLearn.length === 0)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["whatToLearn"],
        message: `${data.kind} sections must define whatToLearn`,
      });
    }
  });

export const TrackSchema = z.object({
  id: z.string().regex(slugRegex),
  title: z.string().min(2).max(80),
  description: z.string().min(10).max(240),
});

export const RoadmapSectionRefSchema = z.object({
  sectionId: z.string().regex(slugRegex),
  orderHint: z.number().int().nonnegative(),
  minPath: z.boolean(),
  trackId: z.string().regex(slugRegex).optional(),
});

export const RoadmapSchema = z.object({
  id: z.string().regex(slugRegex, "Roadmap ID must be lowercase kebab-case"),
  title: z.string().min(2).max(80),
  kind: z.enum(["tech", "craft"]),
  audience: z.string().min(5).max(140),
  description: z.string().min(15).max(500),
  reviewedBy: z.string().min(2).max(120),
  lastReviewed: z.string().regex(isoDateRegex, "Use YYYY-MM-DD"),
  tracks: z.array(TrackSchema).optional(),
  sections: z.array(RoadmapSectionRefSchema).min(1),
});

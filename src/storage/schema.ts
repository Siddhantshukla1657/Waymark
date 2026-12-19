import { z } from "zod";

export const CURRENT_SCHEMA_VERSION = 1;

export const ThemePreferenceSchema = z.enum(["system", "light", "dark"]);
export type ThemePreference = z.infer<typeof ThemePreferenceSchema>;

export const ProgressStoreSchema = z.object({
  schemaVersion: z.number().int().min(1),
  completed: z.record(z.string(), z.string()), // sectionId -> YYYY-MM-DD
  assumedKnown: z.array(z.string()),
});
export type ProgressStore = z.infer<typeof ProgressStoreSchema>;

export const ExperienceLevelSchema = z.enum([
  "new",
  "some_experience",
  "comfortable",
]);

export const StoredPlanSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(80),
  roadmapIds: z.array(z.string()).min(1).max(5),
  weights: z.record(z.string(), z.number().min(0).max(100)),
  hoursPerWeek: z.number().min(1).max(80),
  levels: z.record(z.string(), ExperienceLevelSchema),
  selectedTracks: z.record(z.string(), z.array(z.string())).optional(),
  deadline: z.string().optional(),
  minPathOnly: z.boolean(),
  minPathByRoadmap: z.record(z.string(), z.boolean()).optional(),
  standalone: z.boolean().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type StoredPlan = z.infer<typeof StoredPlanSchema>;

export const PlansStoreSchema = z.object({
  schemaVersion: z.number().int().min(1),
  plans: z.array(StoredPlanSchema),
});
export type PlansStore = z.infer<typeof PlansStoreSchema>;

export const SettingsStoreSchema = z.object({
  schemaVersion: z.number().int().min(1),
  theme: ThemePreferenceSchema,
  lastPlanId: z.string().nullable(),
  lastRoadmapId: z.string().nullable(),
  lastSectionId: z.string().nullable().optional(),
  lastSectionPlanId: z.string().nullable().optional(),
  shortcutsEnabled: z.boolean().optional(),
  lastExportedAt: z.string().optional(),
});
export type SettingsStore = z.infer<typeof SettingsStoreSchema>;

export const NotesStoreSchema = z.object({
  schemaVersion: z.number().int().min(1),
  notes: z.record(z.string(), z.string().max(25000)),
});
export type NotesStore = z.infer<typeof NotesStoreSchema>;

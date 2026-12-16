import { z } from "zod";
import {
  CURRENT_SCHEMA_VERSION,
  NotesStoreSchema,
  PlansStoreSchema,
  ProgressStoreSchema,
  SettingsStoreSchema,
  type NotesStore,
  type PlansStore,
  type ProgressStore,
  type SettingsStore,
} from "./schema";
import { STORAGE_KEYS, loadSnapshot, type WaymarkSnapshot } from "./store";

export const MAX_IMPORT_BYTES = 5 * 1024 * 1024; // 5 MB

export const WaymarkBackupSchema = z.object({
  app: z.literal("waymark"),
  schemaVersion: z.number().int().min(1),
  exportedAt: z.string(),
  progress: ProgressStoreSchema,
  plans: PlansStoreSchema,
  settings: SettingsStoreSchema.optional(),
  notes: NotesStoreSchema.optional(),
});

export type WaymarkBackup = z.infer<typeof WaymarkBackupSchema>;

export interface ImportPreview {
  valid: true;
  backup: WaymarkBackup;
  summary: {
    completedInBackup: number;
    newSectionsAddedOnMerge: number;
    plansInBackup: number;
    notesInBackup: number;
  };
}

export interface ImportError {
  valid: false;
  message: string;
}

export function createBackupPayload(snapshot: WaymarkSnapshot): WaymarkBackup {
  return {
    app: "waymark",
    schemaVersion: CURRENT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    progress: snapshot.progress,
    plans: snapshot.plans,
    settings: snapshot.settings,
    notes: snapshot.notes,
  };
}

export function previewBackupJson(
  rawText: string,
  current: WaymarkSnapshot
): ImportPreview | ImportError {
  if (rawText.length > MAX_IMPORT_BYTES) {
    return {
      valid: false,
      message: "This file is too large (limit 5 MB).",
    };
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return {
      valid: false,
      message:
        "This file isn't a Waymark backup. Choose a file exported from Backup.",
    };
  }

  if (
    !parsedJson ||
    typeof parsedJson !== "object" ||
    (parsedJson as { app?: unknown }).app !== "waymark"
  ) {
    return {
      valid: false,
      message:
        "This file isn't a Waymark backup. Choose a file exported from Backup.",
    };
  }

  const version = (parsedJson as { schemaVersion?: unknown }).schemaVersion;
  if (typeof version === "number" && version > CURRENT_SCHEMA_VERSION) {
    return {
      valid: false,
      message:
        "This backup was made with a newer version of Waymark. Reload the page to update, then try again.",
    };
  }

  const result = WaymarkBackupSchema.safeParse(parsedJson);
  if (!result.success) {
    const first = result.error.issues[0];
    const fieldName = first?.path.join(".") || "root";
    return {
      valid: false,
      message: `Backup file is damaged at field "${fieldName}": ${first?.message ?? "invalid format"}.`,
    };
  }

  const backup = result.data;
  const completedKeys = Object.keys(backup.progress.completed);
  const newSections = completedKeys.filter(
    (id) =>
      !Object.prototype.hasOwnProperty.call(current.progress.completed, id)
  ).length;

  return {
    valid: true,
    backup,
    summary: {
      completedInBackup: completedKeys.length,
      newSectionsAddedOnMerge: newSections,
      plansInBackup: backup.plans.plans.length,
      notesInBackup: Object.keys(backup.notes?.notes ?? {}).length,
    },
  };
}

export function mergeSnapshots(
  current: WaymarkSnapshot,
  backup: WaymarkBackup
): {
  progress: ProgressStore;
  plans: PlansStore;
  settings: SettingsStore;
  notes: NotesStore;
} {
  // Merge completed keeping the earlier completion date (feature.md #10)
  const mergedCompleted: Record<string, string> = {
    ...current.progress.completed,
  };
  for (const [id, date] of Object.entries(backup.progress.completed)) {
    const existing = mergedCompleted[id];
    if (!existing || date < existing) {
      mergedCompleted[id] = date;
    }
  }

  const assumedSet = new Set([
    ...current.progress.assumedKnown,
    ...backup.progress.assumedKnown,
  ]);
  for (const id of Object.keys(mergedCompleted)) {
    assumedSet.delete(id);
  }

  const planById = new Map(current.plans.plans.map((p) => [p.id, p]));
  for (const p of backup.plans.plans) {
    if (!planById.has(p.id)) {
      planById.set(p.id, p);
    }
  }

  const mergedNotes: Record<string, string> = {
    ...(backup.notes?.notes ?? {}),
    ...current.notes.notes,
  };

  return {
    progress: {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      completed: mergedCompleted,
      assumedKnown: Array.from(assumedSet),
    },
    plans: {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      plans: Array.from(planById.values()),
    },
    settings: current.settings,
    notes: {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      notes: mergedNotes,
    },
  };
}

export function applyBackupImport(
  backup: WaymarkBackup,
  mode: "replace" | "merge"
): WaymarkSnapshot {
  const current = loadSnapshot();
  const payload =
    mode === "replace"
      ? {
          progress: backup.progress,
          plans: backup.plans,
          settings: backup.settings ?? current.settings,
          notes: backup.notes ?? {
            schemaVersion: CURRENT_SCHEMA_VERSION,
            notes: {},
          },
        }
      : mergeSnapshots(current, backup);

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.progress,
        JSON.stringify(payload.progress)
      );
      window.localStorage.setItem(
        STORAGE_KEYS.plans,
        JSON.stringify(payload.plans)
      );
      window.localStorage.setItem(
        STORAGE_KEYS.settings,
        JSON.stringify(payload.settings)
      );
      window.localStorage.setItem(
        STORAGE_KEYS.notes,
        JSON.stringify(payload.notes)
      );
    } catch {
      // Storage unavailable
    }
  }

  return loadSnapshot();
}

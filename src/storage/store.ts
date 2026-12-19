import { isSubsumedAutoPlan, organizePlansForDisplay } from "./plans";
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
  type StoredPlan,
  type ThemePreference,
} from "./schema";

export const STORAGE_KEYS = {
  progress: "waymark:v1:progress",
  plans: "waymark:v1:plans",
  settings: "waymark:v1:settings",
  notes: "waymark:v1:notes",
} as const;

export interface WaymarkSnapshot {
  progress: ProgressStore;
  plans: PlansStore;
  settings: SettingsStore;
  notes: NotesStore;
  storageAvailable: boolean;
  readError: boolean;
}

function defaultProgress(): ProgressStore {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    completed: {},
    assumedKnown: [],
  };
}

function defaultPlans(): PlansStore {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    plans: [],
  };
}

function defaultSettings(): SettingsStore {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    theme: "system",
    lastPlanId: null,
    lastRoadmapId: null,
    lastSectionId: null,
    lastSectionPlanId: null,
  };
}

function defaultNotes(): NotesStore {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    notes: {},
  };
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function detectStorageAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const probe = "__waymark_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

// In-memory fallback so the session stays usable if storage is disabled (private mode)
let memorySnapshot: WaymarkSnapshot = {
  progress: defaultProgress(),
  plans: defaultPlans(),
  settings: defaultSettings(),
  notes: defaultNotes(),
  storageAvailable: true,
  readError: false,
};

type Listener = (snapshot: WaymarkSnapshot) => void;
const listeners = new Set<Listener>();
let storageListenerAttached = false;

function readKey<T>(
  key: string,
  parse: (raw: unknown) => T,
  fallback: () => T
): { value: T; error: boolean } {
  if (typeof window === "undefined") {
    return { value: fallback(), error: false };
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return { value: fallback(), error: false };
    const parsed = JSON.parse(raw);
    return { value: parse(parsed), error: false };
  } catch {
    return { value: fallback(), error: true };
  }
}

export function loadSnapshot(): WaymarkSnapshot {
  if (typeof window === "undefined") {
    return memorySnapshot;
  }

  const available = detectStorageAvailable();
  if (!available) {
    memorySnapshot = {
      ...memorySnapshot,
      storageAvailable: false,
    };
    return memorySnapshot;
  }

  const p = readKey(
    STORAGE_KEYS.progress,
    (v) => ProgressStoreSchema.parse(v),
    defaultProgress
  );
  const pl = readKey(
    STORAGE_KEYS.plans,
    (v) => PlansStoreSchema.parse(v),
    defaultPlans
  );
  const st = readKey(
    STORAGE_KEYS.settings,
    (v) => SettingsStoreSchema.parse(v),
    defaultSettings
  );
  const nt = readKey(
    STORAGE_KEYS.notes,
    (v) => NotesStoreSchema.parse(v),
    defaultNotes
  );

  memorySnapshot = {
    progress: p.value,
    plans: pl.value,
    settings: st.value,
    notes: nt.value,
    storageAvailable: true,
    readError: p.error || pl.error || st.error || nt.error,
  };

  return memorySnapshot;
}

function writeKey(key: string, value: unknown): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function emit(next: WaymarkSnapshot) {
  memorySnapshot = next;
  for (const listener of listeners) {
    listener(next);
  }
}

export function subscribeStorage(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== "undefined" && !storageListenerAttached) {
    storageListenerAttached = true;
    window.addEventListener("storage", (e) => {
      if (
        e.key &&
        Object.values(STORAGE_KEYS).includes(
          e.key as (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]
        )
      ) {
        emit(loadSnapshot());
      }
    });
  }

  return () => {
    listeners.delete(listener);
  };
}

export function requestPersistentStorage(): void {
  if (typeof navigator !== "undefined" && navigator.storage?.persist) {
    navigator.storage.persist().catch(() => {
      // Ignore browser denials gracefully
    });
  }
}

export function markSectionCompleted(
  sectionId: string,
  roadmapId?: string,
  activePlanId?: string
): WaymarkSnapshot {
  const current = loadSnapshot();
  const nextCompleted = {
    ...current.progress.completed,
    [sectionId]: current.progress.completed[sectionId] ?? todayIso(),
  };
  const nextAssumed = current.progress.assumedKnown.filter(
    (id) => id !== sectionId
  );
  const nextProgress: ProgressStore = {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    completed: nextCompleted,
    assumedKnown: nextAssumed,
  };

  let nextPlans = current.plans;
  let nextSettings = current.settings;

  const activePlan = activePlanId
    ? current.plans.plans.find((p) => p.id === activePlanId)
    : undefined;

  if (activePlan) {
    // Progressing inside an explicit/merged plan keeps that plan active and
    // never spawns stray singular plans for its constituent roadmaps.
    const now = new Date().toISOString();
    nextPlans = {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      plans: current.plans.plans.map((p) =>
        p.id === activePlan.id ? { ...p, updatedAt: now } : p
      ),
    };
    nextSettings = {
      ...current.settings,
      lastPlanId: activePlan.id,
      lastSectionId: sectionId,
      lastSectionPlanId: activePlan.id,
      ...(activePlan.roadmapIds.length === 1 && roadmapId
        ? { lastRoadmapId: roadmapId }
        : {}),
    };
  } else if (roadmapId) {
    const now = new Date().toISOString();
    const existingSingular = current.plans.plans.find(
      (p) => p.roadmapIds.length === 1 && p.roadmapIds[0] === roadmapId
    );
    if (!existingSingular) {
      // Auto-create a standalone default plan on first completion for a roadmap (feature.md #11)
      const autoPlan: StoredPlan = {
        id: `plan-${roadmapId}`,
        name: roadmapId.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase()),
        roadmapIds: [roadmapId],
        weights: { [roadmapId]: 100 },
        hoursPerWeek: 8,
        levels: { [roadmapId]: "new" },
        minPathOnly: false,
        standalone: true,
        createdAt: now,
        updatedAt: now,
      };
      nextPlans = {
        schemaVersion: CURRENT_SCHEMA_VERSION,
        plans: [autoPlan, ...current.plans.plans],
      };
      nextSettings = {
        ...current.settings,
        lastPlanId: autoPlan.id,
        lastRoadmapId: roadmapId,
        lastSectionId: sectionId,
        lastSectionPlanId: autoPlan.id,
      };
    } else {
      nextPlans = {
        schemaVersion: CURRENT_SCHEMA_VERSION,
        plans: current.plans.plans.map((p) =>
          p.id === existingSingular.id
            ? { ...p, standalone: true, updatedAt: now }
            : p
        ),
      };
      nextSettings = {
        ...current.settings,
        lastPlanId: existingSingular.id,
        lastRoadmapId: roadmapId,
        lastSectionId: sectionId,
        lastSectionPlanId: existingSingular.id,
      };
    }
  }

  const okP = writeKey(STORAGE_KEYS.progress, nextProgress);
  const okPl =
    nextPlans !== current.plans
      ? writeKey(STORAGE_KEYS.plans, nextPlans)
      : true;
  const okSt =
    nextSettings !== current.settings
      ? writeKey(STORAGE_KEYS.settings, nextSettings)
      : true;

  if (okP) {
    requestPersistentStorage();
  }

  const next: WaymarkSnapshot = {
    ...current,
    progress: nextProgress,
    plans: nextPlans,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && okP && okPl && okSt,
  };
  emit(next);
  return next;
}

export function unmarkSectionCompleted(sectionId: string): WaymarkSnapshot {
  const current = loadSnapshot();
  const nextCompleted = { ...current.progress.completed };
  delete nextCompleted[sectionId];

  const nextProgress: ProgressStore = {
    ...current.progress,
    completed: nextCompleted,
  };
  const ok = writeKey(STORAGE_KEYS.progress, nextProgress);
  const next: WaymarkSnapshot = {
    ...current,
    progress: nextProgress,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function restoreSectionDate(
  sectionId: string,
  isoDate: string
): WaymarkSnapshot {
  const current = loadSnapshot();
  const nextProgress: ProgressStore = {
    ...current.progress,
    completed: {
      ...current.progress.completed,
      [sectionId]: isoDate,
    },
  };
  const ok = writeKey(STORAGE_KEYS.progress, nextProgress);
  const next: WaymarkSnapshot = {
    ...current,
    progress: nextProgress,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function setThemePreference(theme: ThemePreference): WaymarkSnapshot {
  const current = loadSnapshot();
  const nextSettings: SettingsStore = {
    ...current.settings,
    theme,
  };
  const ok = writeKey(STORAGE_KEYS.settings, nextSettings);

  if (typeof document !== "undefined") {
    const root = document.documentElement;
    if (theme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
  }

  const next: WaymarkSnapshot = {
    ...current,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function setLastRoadmap(roadmapId: string): WaymarkSnapshot {
  const current = loadSnapshot();
  // Browsing a roadmap trail without opening a section should not clobber an active merged plan
  if (current.settings.lastPlanId) {
    const activePlan = current.plans.plans.find(
      (p) => p.id === current.settings.lastPlanId
    );
    if (activePlan && activePlan.roadmapIds.length >= 2) {
      return current;
    }
  }
  if (current.settings.lastRoadmapId === roadmapId) return current;
  const nextSettings: SettingsStore = {
    ...current.settings,
    lastRoadmapId: roadmapId,
  };
  const ok = writeKey(STORAGE_KEYS.settings, nextSettings);
  const next: WaymarkSnapshot = {
    ...current,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function setLastPlan(planId: string): WaymarkSnapshot {
  const current = loadSnapshot();
  const target = current.plans.plans.find((p) => p.id === planId);
  if (!target) return current;
  const keepLastSection = current.settings.lastSectionPlanId === planId;
  if (current.settings.lastPlanId === planId && keepLastSection) {
    return current;
  }
  const nextSettings: SettingsStore = {
    ...current.settings,
    lastPlanId: planId,
    ...(target.roadmapIds.length === 1
      ? { lastRoadmapId: target.roadmapIds[0] }
      : {}),
    ...(keepLastSection
      ? {}
      : { lastSectionId: null, lastSectionPlanId: planId }),
  };
  const ok = writeKey(STORAGE_KEYS.settings, nextSettings);
  const next: WaymarkSnapshot = {
    ...current,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function recordSectionOpened(
  sectionId: string,
  planId: string | null,
  roadmapId?: string
): WaymarkSnapshot {
  const current = loadSnapshot();
  const explicitPlan = planId
    ? current.plans.plans.find((p) => p.id === planId)
    : undefined;

  let resolvedPlanId: string | null = explicitPlan?.id ?? null;
  let resolvedRoadmapId = current.settings.lastRoadmapId;

  if (explicitPlan) {
    if (explicitPlan.roadmapIds.length === 1) {
      resolvedRoadmapId = explicitPlan.roadmapIds[0];
    }
  } else if (roadmapId) {
    resolvedRoadmapId = roadmapId;
    const standalone = current.plans.plans.find(
      (p) =>
        p.roadmapIds.length === 1 &&
        p.roadmapIds[0] === roadmapId &&
        !isSubsumedAutoPlan(p)
    );
    resolvedPlanId = standalone?.id ?? null;
  }

  if (
    current.settings.lastSectionId === sectionId &&
    current.settings.lastSectionPlanId === resolvedPlanId &&
    current.settings.lastPlanId === resolvedPlanId &&
    current.settings.lastRoadmapId === resolvedRoadmapId
  ) {
    return current;
  }

  const nextSettings: SettingsStore = {
    ...current.settings,
    lastPlanId: resolvedPlanId,
    lastRoadmapId: resolvedRoadmapId,
    lastSectionId: sectionId,
    lastSectionPlanId: resolvedPlanId,
  };
  const ok = writeKey(STORAGE_KEYS.settings, nextSettings);
  const next: WaymarkSnapshot = {
    ...current,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function savePlanRecord(plan: StoredPlan): WaymarkSnapshot {
  const current = loadSnapshot();
  const exists = current.plans.plans.some((p) => p.id === plan.id);
  const updatedPlans = exists
    ? current.plans.plans.map((p) => (p.id === plan.id ? plan : p))
    : [plan, ...current.plans.plans];

  const nextPlans: PlansStore = {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    plans: updatedPlans,
  };
  const nextSettings: SettingsStore = {
    ...current.settings,
    lastPlanId: plan.id,
    lastRoadmapId:
      plan.roadmapIds.length === 1
        ? plan.roadmapIds[0]
        : current.settings.lastRoadmapId,
    lastSectionId:
      current.settings.lastSectionPlanId === plan.id
        ? current.settings.lastSectionId ?? null
        : null,
    lastSectionPlanId: plan.id,
  };

  const okPl = writeKey(STORAGE_KEYS.plans, nextPlans);
  const okSt = writeKey(STORAGE_KEYS.settings, nextSettings);
  const next: WaymarkSnapshot = {
    ...current,
    plans: nextPlans,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && okPl && okSt,
  };
  emit(next);
  return next;
}

export function deletePlanRecord(planId: string): WaymarkSnapshot {
  const current = loadSnapshot();
  const remainingPlans = current.plans.plans.filter((p) => p.id !== planId);
  const nextPlans: PlansStore = {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    plans: remainingPlans,
  };
  const organizedRemaining = organizePlansForDisplay(remainingPlans);
  const isDeletingLastSectionPlan =
    current.settings.lastSectionPlanId === planId;
  const nextSettings: SettingsStore = {
    ...current.settings,
    lastPlanId:
      current.settings.lastPlanId === planId
        ? (organizedRemaining[0]?.id ?? null)
        : current.settings.lastPlanId,
    lastSectionId: isDeletingLastSectionPlan
      ? null
      : (current.settings.lastSectionId ?? null),
    lastSectionPlanId: isDeletingLastSectionPlan
      ? (organizedRemaining[0]?.id ?? null)
      : (current.settings.lastSectionPlanId ?? null),
  };
  const okPl = writeKey(STORAGE_KEYS.plans, nextPlans);
  const okSt = writeKey(STORAGE_KEYS.settings, nextSettings);
  const next: WaymarkSnapshot = {
    ...current,
    plans: nextPlans,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && okPl && okSt,
  };
  emit(next);
  return next;
}

export function setAssumedKnownList(sectionIds: string[]): WaymarkSnapshot {
  const current = loadSnapshot();
  const unique = Array.from(new Set(sectionIds)).filter(
    (id) => !Object.prototype.hasOwnProperty.call(current.progress.completed, id)
  );
  const nextProgress: ProgressStore = {
    ...current.progress,
    assumedKnown: unique,
  };
  const ok = writeKey(STORAGE_KEYS.progress, nextProgress);
  const next: WaymarkSnapshot = {
    ...current,
    progress: nextProgress,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function savePersonalNote(
  sectionId: string,
  text: string
): WaymarkSnapshot {
  const current = loadSnapshot();
  const nextNotesMap = { ...current.notes.notes };
  if (text.trim().length === 0) {
    delete nextNotesMap[sectionId];
  } else {
    nextNotesMap[sectionId] = text.slice(0, 20000);
  }
  const nextNotes: NotesStore = {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    notes: nextNotesMap,
  };
  const ok = writeKey(STORAGE_KEYS.notes, nextNotes);
  const next: WaymarkSnapshot = {
    ...current,
    notes: nextNotes,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function setShortcutsPreference(enabled: boolean): WaymarkSnapshot {
  const current = loadSnapshot();
  const nextSettings: SettingsStore = {
    ...current.settings,
    shortcutsEnabled: enabled,
  };
  const ok = writeKey(STORAGE_KEYS.settings, nextSettings);
  const next: WaymarkSnapshot = {
    ...current,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function recordExportDate(isoDate = todayIso()): WaymarkSnapshot {
  const current = loadSnapshot();
  const nextSettings: SettingsStore = {
    ...current.settings,
    lastExportedAt: isoDate,
  };
  const ok = writeKey(STORAGE_KEYS.settings, nextSettings);
  const next: WaymarkSnapshot = {
    ...current,
    settings: nextSettings,
    storageAvailable: current.storageAvailable && ok,
  };
  emit(next);
  return next;
}

export function refreshFromStorage(): WaymarkSnapshot {
  const next = loadSnapshot();
  emit(next);
  return next;
}

export function resetAllData(): WaymarkSnapshot {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.progress);
      window.localStorage.removeItem(STORAGE_KEYS.plans);
      window.localStorage.removeItem(STORAGE_KEYS.settings);
      window.localStorage.removeItem(STORAGE_KEYS.notes);
    } catch {
      // Ignore
    }
  }
  const next: WaymarkSnapshot = {
    progress: defaultProgress(),
    plans: defaultPlans(),
    settings: defaultSettings(),
    notes: defaultNotes(),
    storageAvailable: detectStorageAvailable(),
    readError: false,
  };
  emit(next);
  return next;
}

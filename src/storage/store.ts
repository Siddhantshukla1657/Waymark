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
  roadmapId?: string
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

  // Auto-create a default plan on first completion for a roadmap (feature.md #11)
  if (
    roadmapId &&
    !current.plans.plans.some(
      (p) => p.roadmapIds.length === 1 && p.roadmapIds[0] === roadmapId
    )
  ) {
    const now = new Date().toISOString();
    const autoPlan: StoredPlan = {
      id: `plan-${roadmapId}`,
      name: roadmapId.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase()),
      roadmapIds: [roadmapId],
      weights: { [roadmapId]: 100 },
      hoursPerWeek: 8,
      levels: { [roadmapId]: "new" },
      minPathOnly: false,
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
    };
  } else if (roadmapId) {
    nextSettings = {
      ...current.settings,
      lastRoadmapId: roadmapId,
    };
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
    lastRoadmapId: plan.roadmapIds[0] ?? current.settings.lastRoadmapId,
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
  const nextPlans: PlansStore = {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    plans: current.plans.plans.filter((p) => p.id !== planId),
  };
  const nextSettings: SettingsStore = {
    ...current.settings,
    lastPlanId:
      current.settings.lastPlanId === planId
        ? (nextPlans.plans[0]?.id ?? null)
        : current.settings.lastPlanId,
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

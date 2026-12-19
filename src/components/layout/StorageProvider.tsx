"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  deletePlanRecord,
  loadSnapshot,
  markSectionCompleted,
  recordExportDate,
  recordSectionOpened,
  refreshFromStorage,
  resetAllData,
  restoreSectionDate,
  savePersonalNote,
  savePlanRecord,
  setAssumedKnownList,
  setLastPlan,
  setLastRoadmap,
  setShortcutsPreference,
  setThemePreference,
  subscribeStorage,
  unmarkSectionCompleted,
  type WaymarkSnapshot,
} from "@/storage/store";
import type { StoredPlan, ThemePreference } from "@/storage/schema";

interface ToastState {
  message: string;
  undoLabel?: string;
  onUndo?: () => void;
}

interface WaymarkContextValue {
  snapshot: WaymarkSnapshot;
  hydrated: boolean;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  markCompleted: (
    sectionId: string,
    sectionTitle: string,
    roadmapId?: string,
    nextUpTitle?: string | null,
    activePlanId?: string
  ) => void;
  unmarkCompleted: (sectionId: string, sectionTitle: string) => void;
  setTheme: (theme: ThemePreference) => void;
  setShortcutsEnabled: (enabled: boolean) => void;
  markExported: () => void;
  recordRoadmapVisit: (roadmapId: string) => void;
  recordPlanVisit: (planId: string) => void;
  recordSectionOpen: (
    sectionId: string,
    planId: string | null,
    roadmapId?: string
  ) => void;
  savePlan: (plan: StoredPlan) => void;
  deletePlan: (planId: string) => void;
  setAssumedKnown: (sectionIds: string[]) => void;
  saveNote: (sectionId: string, text: string) => void;
  refreshSnapshot: () => void;
  resetAll: () => void;
}

const WaymarkContext = createContext<WaymarkContextValue | null>(null);

const INITIAL_SNAPSHOT: WaymarkSnapshot = {
  progress: { schemaVersion: 1, completed: {}, assumedKnown: [] },
  plans: { schemaVersion: 1, plans: [] },
  settings: {
    schemaVersion: 1,
    theme: "system",
    lastPlanId: null,
    lastRoadmapId: null,
    lastSectionId: null,
    lastSectionPlanId: null,
    shortcutsEnabled: true,
  },
  notes: { schemaVersion: 1, notes: {} },
  storageAvailable: true,
  readError: false,
};

export function StorageProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<WaymarkSnapshot>(INITIAL_SNAPSHOT);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [toastPaused, setToastPaused] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSnapshot(loadSnapshot());
    setHydrated(true);
    return subscribeStorage((next) => setSnapshot(next));
  }, []);

  // Toast 8s auto-dismiss that pauses on hover and focus (ui-design.md §5.5)
  useEffect(() => {
    if (!toast || toastPaused) return;
    toastTimerRef.current = window.setTimeout(() => setToast(null), 8000);
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
    };
  }, [toast, toastPaused]);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const markCompleted = useCallback(
    (
      sectionId: string,
      sectionTitle: string,
      roadmapId?: string,
      nextUpTitle?: string | null,
      activePlanId?: string
    ) => {
      const next = markSectionCompleted(sectionId, roadmapId, activePlanId);
      setSnapshot(next);
      const suffix = nextUpTitle ? ` Next up: ${nextUpTitle}.` : "";
      setToast({
        message: `Marked as completed.${suffix}`,
        undoLabel: "Undo",
        onUndo: () => {
          const reverted = unmarkSectionCompleted(sectionId);
          setSnapshot(reverted);
          setToast(null);
        },
      });
    },
    []
  );

  const unmarkCompleted = useCallback(
    (sectionId: string, sectionTitle: string) => {
      const prevDate = snapshot.progress.completed[sectionId];
      const next = unmarkSectionCompleted(sectionId);
      setSnapshot(next);
      setToast({
        message: `Removed completion for "${sectionTitle}".`,
        undoLabel: prevDate ? "Undo" : undefined,
        onUndo: prevDate
          ? () => {
              const reverted = restoreSectionDate(sectionId, prevDate);
              setSnapshot(reverted);
              setToast(null);
            }
          : undefined,
      });
    },
    [snapshot.progress.completed]
  );

  const setTheme = useCallback((theme: ThemePreference) => {
    const next = setThemePreference(theme);
    setSnapshot(next);
  }, []);

  const setShortcutsEnabled = useCallback((enabled: boolean) => {
    const next = setShortcutsPreference(enabled);
    setSnapshot(next);
  }, []);

  const markExported = useCallback(() => {
    const next = recordExportDate();
    setSnapshot(next);
  }, []);

  const recordRoadmapVisit = useCallback((roadmapId: string) => {
    const next = setLastRoadmap(roadmapId);
    setSnapshot(next);
  }, []);

  const recordPlanVisit = useCallback((planId: string) => {
    const next = setLastPlan(planId);
    setSnapshot(next);
  }, []);

  const recordSectionOpen = useCallback(
    (sectionId: string, planId: string | null, roadmapId?: string) => {
      const next = recordSectionOpened(sectionId, planId, roadmapId);
      setSnapshot(next);
    },
    []
  );

  const savePlan = useCallback((plan: StoredPlan) => {
    const next = savePlanRecord(plan);
    setSnapshot(next);
  }, []);

  const deletePlan = useCallback(
    (planId: string) => {
      const removed = snapshot.plans.plans.find((p) => p.id === planId);
      const next = deletePlanRecord(planId);
      setSnapshot(next);
      if (removed) {
        setToast({
          message: `Deleted plan "${removed.name}". Progress was kept.`,
          undoLabel: "Undo",
          onUndo: () => {
            const restored = savePlanRecord(removed);
            setSnapshot(restored);
            setToast(null);
          },
        });
      }
    },
    [snapshot.plans.plans]
  );

  const setAssumedKnown = useCallback((sectionIds: string[]) => {
    const next = setAssumedKnownList(sectionIds);
    setSnapshot(next);
  }, []);

  const saveNote = useCallback((sectionId: string, text: string) => {
    const next = savePersonalNote(sectionId, text);
    setSnapshot(next);
  }, []);

  const refreshSnapshot = useCallback(() => {
    setSnapshot(refreshFromStorage());
  }, []);

  const resetAll = useCallback(() => {
    setSnapshot(resetAllData());
    setToast({ message: "All local Waymark data has been cleared." });
  }, []);

  return (
    <WaymarkContext.Provider
      value={{
        snapshot,
        hydrated,
        searchOpen,
        openSearch,
        closeSearch,
        markCompleted,
        unmarkCompleted,
        setTheme,
        setShortcutsEnabled,
        markExported,
        recordRoadmapVisit,
        recordPlanVisit,
        recordSectionOpen,
        savePlan,
        deletePlan,
        setAssumedKnown,
        saveNote,
        refreshSnapshot,
        resetAll,
      }}
    >
      {hydrated && !snapshot.storageAvailable && (
        <div
          role="status"
          className="no-print border-b border-line bg-panel px-4 py-2 text-[14px] leading-[20px] text-ink"
        >
          Progress can&apos;t be saved in this browser. Export a file before you
          leave.
        </div>
      )}
      {hydrated && snapshot.readError && (
        <div
          role="alert"
          className="no-print border-b border-line bg-panel px-4 py-2 text-[14px] leading-[20px] text-alert"
        >
          Some saved browser data could not be read cleanly. Your session uses
          safe defaults.
        </div>
      )}
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          onMouseEnter={() => setToastPaused(true)}
          onMouseLeave={() => setToastPaused(false)}
          onFocus={() => setToastPaused(true)}
          onBlur={() => setToastPaused(false)}
          className="no-print animate-toast-enter fixed bottom-[76px] left-4 right-4 z-50 flex min-h-[48px] items-center justify-between gap-4 rounded-[8px] bg-ink px-4 py-3 text-[14px] leading-[20px] text-paper sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md"
        >
          <span>{toast.message}</span>
          {toast.onUndo && toast.undoLabel && (
            <button
              type="button"
              onClick={toast.onUndo}
              className="shrink-0 text-[14px] font-medium text-paper underline underline-offset-4 hover:opacity-80"
            >
              {toast.undoLabel}
            </button>
          )}
        </div>
      )}
    </WaymarkContext.Provider>
  );
}

export function useWaymark() {
  const ctx = useContext(WaymarkContext);
  if (!ctx) {
    throw new Error("useWaymark must be used inside StorageProvider");
  }
  return ctx;
}

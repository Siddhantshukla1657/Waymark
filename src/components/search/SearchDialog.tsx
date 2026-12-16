"use client";

import React, { useEffect, useRef } from "react";
import { useWaymark } from "@/components/layout/StorageProvider";
import { SearchClient, type SearchIndexItem } from "./SearchClient";

interface SearchDialogProps {
  items: SearchIndexItem[];
  roadmaps: { id: string; title: string }[];
}

/**
 * Global search dialog (ui-design.md §6.7):
 * Opens from header or `/` shortcut. 640px wide, --paper, 8px radius,
 * positioned 15% from top over --scrim.
 */
export function SearchDialog({ items, roadmaps }: SearchDialogProps) {
  const { searchOpen, openSearch, closeSearch, snapshot } = useWaymark();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shortcutsEnabled = snapshot.settings.shortcutsEnabled !== false;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && searchOpen) {
        e.preventDefault();
        closeSearch();
        return;
      }
      if (!shortcutsEnabled) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "/" && !searchOpen) {
        e.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, openSearch, closeSearch, shortcutsEnabled]);

  if (!searchOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-scrim px-4 pt-[15vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          closeSearch();
        }
      }}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search sections"
        className="w-full max-w-[640px] overflow-hidden rounded-[8px] border border-line-strong bg-paper"
      >
        <SearchClient
          items={items}
          roadmaps={roadmaps}
          variant="dialog"
          onNavigate={closeSearch}
        />
      </div>
    </div>
  );
}

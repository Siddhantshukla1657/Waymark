"use client";

import { useState } from "react";
import { useWaymark } from "@/components/layout/StorageProvider";
import { Icon } from "@/components/ui/Icons";

export function PersonalNotesBox({
  sectionId,
  sectionTitle,
}: {
  sectionId: string;
  sectionTitle: string;
}) {
  const { snapshot, hydrated, saveNote } = useWaymark();
  const [open, setOpen] = useState(false);

  const savedText = hydrated ? (snapshot.notes.notes[sectionId] ?? "") : "";
  const [draft, setDraft] = useState<string | null>(null);
  const value = draft ?? savedText;

  return (
    <section className="pt-8">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-[44px] items-center gap-2 text-left"
        >
          <Icon
            name="chevron-right"
            size={18}
            className={`text-ink-soft transition-transform duration-160 ${
              open ? "rotate-90" : ""
            }`}
          />
          <span className="type-h3 text-ink">
            Personal notes{savedText ? " (saved)" : ""}
          </span>
        </button>
        <span className="type-small text-ink-soft tabular-nums">
          {value.length} / 20,000
        </span>
      </div>

      {open && (
        <div className="mt-3 space-y-2">
          <label htmlFor={`my-note-${sectionId}`} className="sr-only">
            Personal notes for {sectionTitle}
          </label>
          <textarea
            id={`my-note-${sectionId}`}
            rows={5}
            maxLength={20000}
            placeholder="Jot down what confused you or links to revisit (stored locally in this browser)..."
            value={value}
            onChange={(e) => {
              const next = e.target.value;
              setDraft(next);
              saveNote(sectionId, next);
            }}
            className="w-full rounded-[4px] border border-line-strong bg-paper p-3 text-[15px] leading-[22px] text-ink"
          />
          {hydrated && !snapshot.storageAvailable && (
            <p className="type-small text-alert">
              Browser storage is unavailable. Copy your note or export via
              Backup before leaving.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

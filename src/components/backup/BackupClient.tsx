"use client";

import { useEffect, useState } from "react";
import { useWaymark } from "@/components/layout/StorageProvider";
import { Icon } from "@/components/ui/Icons";
import {
  Dialog,
  primaryButtonClass,
  secondaryButtonClass,
  textButtonClass,
} from "@/components/ui/Controls";
import {
  applyBackupImport,
  createBackupPayload,
  previewBackupJson,
  type ImportPreview,
} from "@/storage/backup";
import { decodeShareFragment, encodeShareFragment } from "@/storage/share";

export function BackupClient() {
  const {
    snapshot,
    hydrated,
    refreshSnapshot,
    resetAll,
    markExported,
  } = useWaymark();

  const [importPreview, setImportPreview] = useState<ImportPreview | null>(
    null
  );
  const [importMode, setImportMode] = useState<"merge" | "replace">("merge");
  const [importError, setImportError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Detect #import=... fragment when arriving from a share link
  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    if (!window.location.hash.includes("import=")) return;

    const decoded = decodeShareFragment(window.location.hash);
    if (!decoded.valid) {
      setImportError(decoded.message);
      setImportPreview(null);
      return;
    }

    const completedKeys = Object.keys(decoded.backup.progress.completed);
    const newCount = completedKeys.filter(
      (id) =>
        !Object.prototype.hasOwnProperty.call(snapshot.progress.completed, id)
    ).length;

    setImportError(null);
    setImportPreview({
      valid: true,
      backup: decoded.backup,
      summary: {
        completedInBackup: completedKeys.length,
        newSectionsAddedOnMerge: newCount,
        plansInBackup: decoded.backup.plans.plans.length,
        notesInBackup: Object.keys(decoded.backup.notes?.notes ?? {}).length,
      },
    });
  }, [hydrated, snapshot.progress.completed]);

  function handleExport() {
    const payload = createBackupPayload(snapshot);
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const today = new Date().toISOString().slice(0, 10);
    const a = document.createElement("a");
    a.href = url;
    a.download = `waymark-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    markExported();
    setStatusMessage("Exported backup file.");
  }

  async function processBackupFile(file: File) {
    setStatusMessage(null);
    const text = await file.text();
    const result = previewBackupJson(text, snapshot);
    if (!result.valid) {
      setImportPreview(null);
      setImportError(result.message);
      return;
    }
    setImportError(null);
    setImportPreview(result);
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) await processBackupFile(file);
  }

  function handleApplyImport() {
    if (!importPreview) return;
    applyBackupImport(importPreview.backup, importMode);
    refreshSnapshot();
    const added = importPreview.summary.newSectionsAddedOnMerge;
    setImportPreview(null);
    setStatusMessage(
      importMode === "merge"
        ? `Merged backup (${added} new section(s) added).`
        : "Replaced local data with backup."
    );
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  async function handleCopyShareLink() {
    if (typeof window === "undefined") return;
    const fragment = encodeShareFragment(
      snapshot.progress.completed,
      snapshot.progress.assumedKnown
    );
    const fullUrl = `${window.location.origin}/backup/${fragment}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 3000);
    } catch {
      setStatusMessage(`Share link ready: ${fullUrl}`);
    }
  }

  const completedCount = hydrated
    ? Object.keys(snapshot.progress.completed).length
    : 0;
  const planCount = hydrated ? snapshot.plans.plans.length : 0;
  const lastExported = hydrated ? snapshot.settings.lastExportedAt : undefined;

  return (
    <div className="mx-auto max-w-[720px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <header className="space-y-3 border-b border-line pb-8">
        <h1 className="type-display text-ink">Backup</h1>
        <p className="type-body text-ink">
          Your progress is stored in this browser only. Export a file to keep a
          copy.
        </p>
        <p className="type-small text-ink-soft tabular-nums">
          {completedCount} completed{" "}
          {completedCount === 1 ? "section" : "sections"} and {planCount}{" "}
          {planCount === 1 ? "plan" : "plans"} stored locally.
        </p>
      </header>

      {statusMessage && (
        <div
          role="status"
          className="mt-6 rounded-[4px] border-l-[3px] border-done bg-panel px-4 py-3 text-[15px] text-ink"
        >
          {statusMessage}
        </div>
      )}

      {/* 1. Keep a copy (ui-design.md §6.6) */}
      <section aria-labelledby="export-heading" className="space-y-4 py-12">
        <h2 id="export-heading" className="type-h2 text-ink">
          Keep a copy
        </h2>
        <p className="type-body text-ink-soft">
          Downloads one JSON file with your completed sections, assumed-known
          list, plans, and notes.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleExport}
            className={`${primaryButtonClass} gap-2`}
          >
            <Icon name="download" size={18} />
            <span>Export backup</span>
          </button>
          {lastExported && (
            <span className="type-small text-ink-soft tabular-nums">
              Last exported on {lastExported}
            </span>
          )}
        </div>
      </section>

      {/* 2. Restore (file chooser + 120px dashed drop zone) */}
      <section
        aria-labelledby="import-heading"
        className="space-y-4 border-t border-line py-12"
      >
        <h2 id="import-heading" className="type-h2 text-ink">
          Restore
        </h2>
        <p className="type-body text-ink-soft">
          Choose or drop a previously exported JSON file. You can review what
          will change before anything is applied.
        </p>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={async (e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) await processBackupFile(file);
          }}
          className={`flex h-[120px] flex-col items-center justify-center gap-2 rounded-[8px] border-[1.5px] border-dashed px-4 text-center transition-colors duration-120 ${
            isDragging
              ? "border-ink bg-panel"
              : "border-line-strong bg-paper hover:bg-panel/60"
          }`}
        >
          <Icon name="upload" size={20} className="text-ink-soft" />
          <label
            htmlFor="backup-file-input"
            className="cursor-pointer text-[15px] font-medium text-link hover:underline"
          >
            Choose a backup file or drop it here
          </label>
          <input
            id="backup-file-input"
            type="file"
            accept=".json,application/json"
            onChange={handleFileSelect}
            className="sr-only"
          />
        </div>

        {importError && (
          <p
            role="alert"
            className="type-small flex items-center gap-1.5 text-alert"
          >
            <Icon name="info" size={16} />
            <span>{importError}</span>
          </p>
        )}
      </section>

      {/* 3. Share progress */}
      <section
        aria-labelledby="share-heading"
        className="space-y-4 border-t border-line py-12"
      >
        <h2 id="share-heading" className="type-h2 text-ink">
          Share progress
        </h2>
        <p className="type-body text-ink-soft">
          Copies a link carrying your completed sections inside the address
          fragment. Nothing is uploaded to any server.
        </p>
        <button
          type="button"
          onClick={handleCopyShareLink}
          disabled={!hydrated || completedCount === 0}
          className={`${secondaryButtonClass} gap-2`}
        >
          <Icon name="link" size={18} />
          <span>{copiedShare ? "Copied link" : "Copy link"}</span>
        </button>
      </section>

      {/* 4. Reset */}
      <section
        aria-labelledby="reset-heading"
        className="space-y-3 border-t border-line py-12"
      >
        <h2 id="reset-heading" className="type-h2 text-ink">
          Reset
        </h2>
        <p className="type-body text-ink-soft">
          Clears all progress, saved plans, personal notes, and settings from
          this browser.
        </p>
        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex min-h-[24px] items-center text-[16px] font-medium text-alert hover:underline"
        >
          Reset all local data
        </button>
      </section>

      {/* Import Preview Dialog (ui-design.md §6.6) */}
      <Dialog
        open={Boolean(importPreview)}
        onClose={() => setImportPreview(null)}
        titleId="import-preview-title"
      >
        {importPreview && (
          <div className="space-y-6">
            <h2 id="import-preview-title" className="type-h2 text-ink">
              Import backup
            </h2>

            <dl className="divide-y divide-line border-y border-line text-[15px] tabular-nums">
              <div className="flex justify-between py-2.5">
                <dt className="text-ink-soft">Sections completed</dt>
                <dd className="font-semibold text-ink">
                  {importPreview.summary.completedInBackup}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-ink-soft">Plans</dt>
                <dd className="font-semibold text-ink">
                  {importPreview.summary.plansInBackup}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-ink-soft">Notes</dt>
                <dd className="font-semibold text-ink">
                  {importPreview.summary.notesInBackup}
                </dd>
              </div>
            </dl>

            <fieldset className="space-y-3">
              <legend className="type-small font-semibold text-ink">
                How should this backup be applied?
              </legend>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="radio"
                  name="import-mode"
                  checked={importMode === "merge"}
                  onChange={() => setImportMode("merge")}
                  className="mt-1 h-4 w-4 accent-ink"
                />
                <span className="type-body text-ink">
                  Merge with what&apos;s here (keeps the earlier completion date)
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="radio"
                  name="import-mode"
                  checked={importMode === "replace"}
                  onChange={() => setImportMode("replace")}
                  className="mt-1 h-4 w-4 accent-ink"
                />
                <span className="type-body text-ink">
                  Replace what&apos;s here
                </span>
              </label>
            </fieldset>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleApplyImport}
                className={primaryButtonClass}
              >
                Import
              </button>
              <button
                type="button"
                onClick={() => setImportPreview(null)}
                className={secondaryButtonClass}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </Dialog>

      {/* Reset Confirmation Dialog: requires explicit choice, Esc disabled (ui-design.md §5.5) */}
      <Dialog
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        titleId="reset-confirm-title"
        disableEscape
      >
        <div className="space-y-5">
          <h2 id="reset-confirm-title" className="type-h2 text-ink">
            Reset all local data?
          </h2>
          <p className="type-body text-ink-soft">
            Export a backup first if you might want this progress later.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleExport}
              className={secondaryButtonClass}
            >
              Export first
            </button>
            <button
              type="button"
              onClick={() => {
                resetAll();
                setConfirmResetOpen(false);
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-alert px-[20px] py-2 text-[16px] font-medium text-paper hover:opacity-90"
            >
              Reset all data
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetOpen(false)}
              className={`${textButtonClass} ml-auto text-ink-soft`}
            >
              Cancel
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

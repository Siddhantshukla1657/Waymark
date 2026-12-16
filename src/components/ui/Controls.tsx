"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Icon, type IconName } from "./Icons";

/* ── Buttons (ui-design.md §5.3) ─────────────────────────────────────── */

export const primaryButtonClass =
  "inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-ink px-[20px] py-2 text-[16px] font-medium leading-[24px] text-paper transition-colors duration-120 hover:bg-ink-hover active:translate-y-[1px] active:bg-ink disabled:cursor-not-allowed disabled:bg-ink/40 disabled:active:translate-y-0";

export const secondaryButtonClass =
  "inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-ink bg-transparent px-[16px] py-2 text-[16px] font-medium leading-[24px] text-ink transition-colors duration-120 hover:bg-panel-hover active:bg-panel-press disabled:cursor-not-allowed disabled:border-line-strong disabled:text-ink-soft disabled:hover:bg-transparent";

export const textButtonClass =
  "inline-flex min-h-[24px] items-center text-[16px] font-medium leading-[24px] text-link transition-opacity duration-120 hover:underline active:opacity-80 disabled:cursor-not-allowed disabled:text-ink-soft disabled:no-underline";

export const iconButtonClass =
  "inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[4px] text-ink transition-colors duration-120 hover:bg-panel-hover active:bg-panel-press disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

/* ── Tooltip (ui-design.md §5.5) ─────────────────────────────────────── */

export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: React.ReactElement;
}) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<number | null>(null);
  const id = useId();

  function scheduleOpen() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setOpen(true), 400);
  }

  function closeNow() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    setOpen(false);
  }

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={scheduleOpen}
      onMouseLeave={closeNow}
      onFocus={() => setOpen(true)}
      onBlur={closeNow}
    >
      {children}
      {open && (
        <span
          id={id}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-ink px-2 py-1 text-[14px] leading-[20px] text-paper"
        >
          {label}
        </span>
      )}
    </span>
  );
}

/* ── Icon Button ─────────────────────────────────────────────────────── */

export function IconButton({
  icon,
  label,
  onClick,
  disabled,
  className = "",
  tooltip = true,
}: {
  icon: IconName;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  tooltip?: boolean;
}) {
  const btn = (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`${iconButtonClass} ${className}`.trim()}
    >
      <Icon name={icon} size={20} />
    </button>
  );
  return tooltip ? <Tooltip label={label}>{btn}</Tooltip> : btn;
}

/* ── Switch (ui-design.md §5.4) ──────────────────────────────────────── */

export function Switch({
  id,
  label,
  checked,
  onChange,
}: {
  id?: string;
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  const autoId = useId();
  const controlId = id ?? autoId;

  return (
    <div className="inline-flex items-center gap-3">
      <label
        htmlFor={controlId}
        className="cursor-pointer text-[16px] font-medium leading-[24px] text-ink select-none"
      >
        {label}
      </label>
      <button
        id={controlId}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-[4px] p-[2px] transition-colors duration-120 ${
          checked ? "bg-ink" : "bg-line-strong"
        }`}
      >
        <span
          className={`inline-flex h-[20px] w-[20px] items-center justify-center rounded-[2px] bg-paper text-ink transition-transform duration-120 ${
            checked ? "translate-x-[20px]" : "translate-x-0"
          }`}
        >
          {checked && (
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 6.2L5 8.7L9.5 3.7"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
              />
            </svg>
          )}
        </span>
      </button>
      <span className="min-w-[26px] text-[14px] leading-[20px] text-ink-soft">
        {checked ? "On" : "Off"}
      </span>
    </div>
  );
}

/* ── Checkbox (ui-design.md §5.4) ────────────────────────────────────── */

export function Checkbox({
  id,
  checked,
  onChange,
  ariaLabel,
  className = "",
}: {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex h-[20px] w-[20px] shrink-0 ${className}`.trim()}>
      <input
        id={id}
        type="checkbox"
        aria-label={ariaLabel}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex h-[20px] w-[20px] items-center justify-center rounded-[2px] border-[1.75px] transition-colors duration-120 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-link ${
          checked
            ? "border-ink bg-ink text-paper"
            : "border-ink bg-paper text-transparent"
        }`}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M3 7.3L5.7 10L11 4.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      </span>
    </span>
  );
}

/* ── Segmented Control (ui-design.md §5.4) ───────────────────────────── */

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex min-h-[44px] flex-wrap overflow-hidden rounded-[4px] border border-line-strong bg-paper"
    >
      {options.map((opt, idx) => {
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(opt.value)}
            className={`min-h-[42px] px-3.5 py-2 text-[14px] font-medium leading-[20px] transition-colors duration-120 ${
              idx > 0 ? "border-l border-line-strong" : ""
            } ${
              selected
                ? "bg-ink text-paper"
                : "bg-paper text-ink hover:bg-panel-hover"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ── Number Stepper (ui-design.md §5.4) ──────────────────────────────── */

export function NumberStepper({
  id,
  value,
  min = 1,
  max = 80,
  step = 1,
  unitLabel,
  error,
  errorId,
  onChange,
}: {
  id: string;
  value: string;
  min?: number;
  max?: number;
  step?: number;
  unitLabel?: string;
  error?: string | null;
  errorId?: string;
  onChange: (nextVal: string) => void;
}) {
  const numeric = Number(value);
  const canDec = !Number.isNaN(numeric) && numeric - step >= min;
  const canInc = !Number.isNaN(numeric) && numeric + step <= max;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div
          className={`inline-flex h-[44px] items-stretch overflow-hidden rounded-[4px] bg-paper ${
            error ? "border-2 border-alert" : "border border-line-strong"
          }`}
        >
          <button
            type="button"
            aria-label="Decrease hours per week"
            disabled={!canDec}
            onClick={() =>
              onChange(String(Math.max(min, (numeric || min) - step)))
            }
            className="inline-flex h-full w-[44px] items-center justify-center border-r border-line-strong text-ink transition-colors duration-120 hover:bg-panel-hover active:bg-panel-press disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <Icon name="minus" size={18} />
          </button>
          <input
            id={id}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error && errorId ? errorId : undefined}
            className="h-full w-[64px] bg-transparent px-2 text-center text-[16px] font-medium text-ink tabular-nums focus:outline-none"
          />
          <button
            type="button"
            aria-label="Increase hours per week"
            disabled={!canInc}
            onClick={() =>
              onChange(String(Math.min(max, (numeric || min) + step)))
            }
            className="inline-flex h-full w-[44px] items-center justify-center border-l border-line-strong text-ink transition-colors duration-120 hover:bg-panel-hover active:bg-panel-press disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <Icon name="plus" size={18} />
          </button>
        </div>
        {unitLabel && (
          <span className="text-[14px] leading-[20px] text-ink-soft">
            {unitLabel}
          </span>
        )}
      </div>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-[14px] leading-[20px] text-alert"
        >
          <Icon name="info" size={16} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

/* ── Accessible Modal Dialog (ui-design.md §5.5) ───────────────────────── */

export function Dialog({
  open,
  onClose,
  titleId,
  disableEscape = false,
  maxWidthClass = "max-w-[560px]",
  children,
}: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  disableEscape?: boolean;
  maxWidthClass?: string;
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const timer = window.setTimeout(() => {
      const el = containerRef.current;
      if (!el) return;
      const focusable = el.querySelector<HTMLElement>(
        'input, button, select, textarea, a[href], [tabindex]:not([tabindex="-1"])'
      );
      (focusable ?? el).focus();
    }, 10);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !disableEscape) {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && containerRef.current) {
        const items = Array.from(
          containerRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose, disableEscape]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-scrim p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !disableEscape) {
          onClose();
        }
      }}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`w-full ${maxWidthClass} rounded-[8px] border border-line-strong bg-paper p-6 sm:p-8`}
      >
        {children}
      </div>
    </div>
  );
}

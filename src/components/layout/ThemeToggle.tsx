"use client";

import { useWaymark } from "./StorageProvider";
import type { ThemePreference } from "@/storage/schema";
import { Icon, type IconName } from "@/components/ui/Icons";

const OPTIONS: { value: ThemePreference; label: string; icon: IconName }[] = [
  { value: "system", label: "System", icon: "system-theme" },
  { value: "light", label: "Light", icon: "sun" },
  { value: "dark", label: "Dark", icon: "moon" },
];

export function ThemeToggle({ fullWidth = false }: { fullWidth?: boolean }) {
  const { snapshot, hydrated, setTheme } = useWaymark();
  const active = hydrated ? snapshot.settings.theme : "system";

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`inline-flex items-center overflow-hidden rounded-[4px] border border-line-strong bg-paper ${
        fullWidth ? "w-full" : ""
      }`}
    >
      {OPTIONS.map((opt, idx) => {
        const selected = active === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={selected}
            onClick={() => setTheme(opt.value)}
            className={`inline-flex min-h-[36px] items-center justify-center whitespace-nowrap text-[14px] leading-[20px] transition-colors duration-120 ${
              fullWidth ? "flex-auto gap-1 px-1.5 py-1.5" : "gap-1.5 px-2.5 py-1.5"
            } ${idx > 0 ? "border-l border-line-strong" : ""} ${
              selected
                ? "bg-ink font-medium text-paper"
                : "text-ink-soft hover:bg-panel-hover hover:text-ink"
            }`}
          >
            <Icon name={opt.icon} size={fullWidth ? 14 : 16} />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

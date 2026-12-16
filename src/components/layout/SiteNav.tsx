"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { useWaymark } from "./StorageProvider";
import { Wordmark } from "@/components/ui/Blaze";
import { Icon, type IconName } from "@/components/ui/Icons";
import { IconButton } from "@/components/ui/Controls";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/roadmaps/") {
    return pathname === "/roadmaps" || pathname.startsWith("/roadmaps/");
  }
  return pathname === href || pathname === href.slice(0, -1) || pathname.startsWith(href);
}

const DESKTOP_LINKS = [
  { href: "/roadmaps/", label: "Roadmaps" },
  { href: "/merge/", label: "Merge" },
  { href: "/plans/", label: "My plans" },
  { href: "/backup/", label: "Backup" },
];

const MOBILE_BAR_ITEMS: { href: string; label: string; icon: IconName }[] = [
  { href: "/roadmaps/", label: "Roadmaps", icon: "roadmaps" },
  { href: "/plans/", label: "My plans", icon: "plans" },
  { href: "/merge/", label: "Merge", icon: "merge" },
  { href: "/backup/", label: "Backup", icon: "backup" },
];

export function TopNav() {
  const pathname = usePathname() || "/";
  const { openSearch } = useWaymark();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <>
      <header
        data-site-nav
        className="no-print border-b border-line bg-paper"
      >
        <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Tablet 640-959px menu button opening 248px left drawer (ui-design.md §9) */}
            <div className="hidden sm:block lg:hidden">
              <IconButton
                icon="menu"
                label="Open navigation menu"
                onClick={() => setDrawerOpen(true)}
              />
            </div>

            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-[4px] pr-2 hover:opacity-90"
            >
              <Wordmark size="header" />
            </Link>
          </div>

          {/* Desktop 960px+ navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex"
          >
            {DESKTOP_LINKS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center text-[16px] leading-[24px] underline-offset-4 hover:underline ${
                    active ? "font-semibold text-ink underline" : "font-medium text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-2 text-[16px] font-medium leading-[24px] text-ink transition-colors duration-120 hover:bg-panel-hover"
            >
              <Icon name="search" size={18} />
              <span>Search</span>
            </button>
            <ThemeToggle />
          </nav>

          {/* Under 960px right controls: Search + theme/menu */}
          <div className="flex items-center gap-1 lg:hidden">
            <IconButton
              icon="search"
              label="Search sections"
              onClick={openSearch}
            />
            <div className="sm:hidden">
              <IconButton
                icon="menu"
                label="Open theme and settings menu"
                onClick={() => setDrawerOpen(true)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Left drawer (248px) for 640-959px navigation & mobile theme menu (ui-design.md §8 & §9) */}
      {drawerOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex bg-scrim lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <aside
            aria-label="Navigation menu"
            className="flex h-full w-[248px] flex-col justify-between border-r border-line-strong bg-panel p-6"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Link href="/" onClick={() => setDrawerOpen(false)}>
                  <Wordmark size="header" />
                </Link>
                <IconButton
                  icon="close"
                  label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                />
              </div>

              <nav aria-label="Drawer navigation" className="space-y-1">
                {DESKTOP_LINKS.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex min-h-[44px] items-center px-3 text-[16px] font-medium ${
                        active
                          ? "border-l-[3px] border-ink bg-panel-hover text-ink"
                          : "text-ink-soft hover:bg-panel-hover hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openSearch();
                  }}
                  className="flex min-h-[44px] w-full items-center gap-2 px-3 text-left text-[16px] font-medium text-ink-soft hover:bg-panel-hover hover:text-ink"
                >
                  <Icon name="search" size={18} />
                  <span>Search</span>
                </button>
              </nav>
            </div>

            <div className="space-y-2 border-t border-line pt-4">
              <span className="block text-[14px] text-ink-soft">Theme</span>
              <ThemeToggle fullWidth />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

/**
 * Mobile bottom bar under 640px (ui-design.md §9):
 * 64px tall, four items (Roadmaps, My plans, Merge, Backup) with 24px icons
 * and 12px Barlow 500 labels; selected item has a 3px --ink bar above it.
 */
export function MobileBottomBar() {
  const pathname = usePathname() || "/";

  return (
    <nav
      aria-label="Mobile navigation"
      className="no-print fixed bottom-0 left-0 right-0 z-40 grid h-[64px] grid-cols-4 border-t border-line bg-panel pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      {MOBILE_BAR_ITEMS.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex flex-col items-center justify-center gap-1 px-1 text-[12px] font-medium leading-[16px] ${
              active ? "text-ink" : "text-ink-soft"
            }`}
          >
            {active && (
              <span
                aria-hidden="true"
                className="absolute top-0 left-3 right-3 h-[3px] bg-ink"
              />
            )}
            <Icon name={item.icon} size={24} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

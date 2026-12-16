import { describe, expect, it } from "vitest";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b];
}

function linearize(c: number): number {
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map(linearize);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe("design.md WCAG 2.2 AA contrast tokens", () => {
  const light = {
    paper: "#F2F5F1",
    panel: "#E7ECE5",
    ink: "#14342B",
    inkSoft: "#4D5F58",
    done: "#2F6B47",
    next: "#F2B705",
    link: "#1F5FA8",
    alert: "#B3382C",
  };

  const dark = {
    paper: "#0F2620",
    panel: "#163229",
    ink: "#E9F0EA",
    inkSoft: "#A3B8AE",
    done: "#7BD3A0",
    next: "#F2B705",
    link: "#7FB2F0",
    alert: "#FF9A8F",
  };

  it("satisfies >= 4.5:1 text contrast in light theme", () => {
    expect(contrastRatio(light.ink, light.paper)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(light.ink, light.panel)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(light.inkSoft, light.paper)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(light.inkSoft, light.panel)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(light.link, light.paper)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(light.alert, light.paper)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(light.ink, light.next)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(light.done, light.paper)).toBeGreaterThanOrEqual(4.5);
  });

  it("satisfies >= 4.5:1 text contrast in dark theme", () => {
    expect(contrastRatio(dark.ink, dark.paper)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(dark.ink, dark.panel)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(dark.inkSoft, dark.paper)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(dark.inkSoft, dark.panel)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(dark.link, dark.paper)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(dark.alert, dark.paper)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(light.ink, dark.next)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(dark.done, dark.paper)).toBeGreaterThanOrEqual(4.5);
  });
});

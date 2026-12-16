"use client";

import { useState } from "react";
import { textButtonClass } from "@/components/ui/Controls";

interface SuggestFixControlProps {
  sectionId: string;
  sectionTitle: string;
  roadmapId: string;
  lastReviewed: string;
}

export function SuggestFixControl({
  sectionId,
  sectionTitle,
  roadmapId,
  lastReviewed,
}: SuggestFixControlProps) {
  const [copied, setCopied] = useState(false);

  const reportBody = [
    `Section: ${sectionTitle} (${sectionId})`,
    `Roadmap: ${roadmapId}`,
    `Last reviewed: ${lastReviewed}`,
    `URL: ${typeof window !== "undefined" ? window.location.href : `/roadmaps/${roadmapId}/${sectionId}/`}`,
    "",
    "What needs fixing (broken link, stale price, unclear note):",
  ].join("\n");

  async function handleCopyReport() {
    try {
      await navigator.clipboard.writeText(reportBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      const mailtoHref = `mailto:feedback@waymark.local?subject=${encodeURIComponent(
        `[Waymark Fix] ${sectionId}`
      )}&body=${encodeURIComponent(reportBody)}`;
      window.location.href = mailtoHref;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopyReport}
      className={`${textButtonClass} text-[14px]`}
    >
      {copied ? "Copied fix details" : "Suggest a fix"}
    </button>
  );
}

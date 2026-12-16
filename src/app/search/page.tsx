import type { Metadata } from "next";
import { SearchClient } from "@/components/search/SearchClient";
import { getSearchIndex } from "@/content/queries";

export const metadata: Metadata = {
  description: "Search across all sections, quick notes, and roadmaps on Waymark.",
};

export default function SearchPage() {
  const { items, roadmaps } = getSearchIndex();
  return <SearchClient items={items} roadmaps={roadmaps} variant="page" />;
}

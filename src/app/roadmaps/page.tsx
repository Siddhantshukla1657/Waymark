import type { Metadata } from "next";
import { HomeDirectory } from "@/components/home/HomeDirectory";
import { getDirectoryPreviews } from "@/content/queries";

export const metadata: Metadata = {
  description: "Browse all learning trails on Waymark.",
};

export default function RoadmapsPage() {
  const previews = getDirectoryPreviews();
  return (
    <>
      <div className="mx-auto max-w-[1200px] px-4 pt-8 sm:px-6 md:px-8 lg:pt-12">
        <h1 className="type-display text-ink">Roadmaps</h1>
        <p className="mt-3 max-w-[54ch] text-[18px] leading-[28px] text-ink-soft">
          Ordered paths with written quick notes, proof tasks, and time
          estimates at 8 hours a week.
        </p>
      </div>
      <HomeDirectory roadmaps={previews} showHero={false} />
    </>
  );
}

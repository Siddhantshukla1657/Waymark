import type { Metadata } from "next";
import { PlansClient } from "@/components/plans/PlansClient";
import { getDirectoryPreviews } from "@/content/queries";

export const metadata: Metadata = {
  description: "Resume, rename, duplicate, or manage your saved Waymark plans.",
};

export default function PlansPage() {
  const previews = getDirectoryPreviews();
  return <PlansClient roadmaps={previews} />;
}

import { HomeDirectory } from "@/components/home/HomeDirectory";
import { getDirectoryPreviews } from "@/content/queries";

export default function HomePage() {
  const previews = getDirectoryPreviews();
  return <HomeDirectory roadmaps={previews} showHero />;
}

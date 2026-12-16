import { loadAllRoadmaps, loadAllSections } from "../src/content/loader";

function main() {
  const sections = loadAllSections();
  const roadmaps = loadAllRoadmaps();

  const now = Date.now();
  const staleThresholdDays = 365;

  const staleSections = sections.filter((s) => {
    const ms = Date.parse(`${s.lastReviewed}T00:00:00Z`);
    return !Number.isNaN(ms) && (now - ms) / (1000 * 60 * 60 * 24) > staleThresholdDays;
  });

  const draftRoadmaps = roadmaps.filter((r) =>
    r.reviewedBy.toLowerCase().includes("draft")
  );

  console.log(`Total sections: ${sections.length}`);
  console.log(`Total roadmaps: ${roadmaps.length}`);
  console.log(`Sections older than 12 months: ${staleSections.length}`);
  for (const s of staleSections) {
    console.log(`  - ${s.id} (lastReviewed: ${s.lastReviewed})`);
  }
  console.log(`Roadmaps awaiting practitioner review: ${draftRoadmaps.length}`);
  for (const r of draftRoadmaps) {
    console.log(`  - ${r.id} (${r.reviewedBy})`);
  }
}

main();

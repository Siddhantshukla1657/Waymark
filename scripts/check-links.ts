import { loadAllSections } from "../src/content/loader";

async function checkUrl(url: string): Promise<{ url: string; status: number | string }> {
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
      headers: { "User-Agent": "WaymarkLinkChecker/1.0" },
    });
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(8000),
        headers: { "User-Agent": "WaymarkLinkChecker/1.0" },
      });
      return { url, status: getRes.status };
    }
    return { url, status: res.status };
  } catch (err) {
    return { url, status: (err as Error).message };
  }
}

async function main() {
  const sections = loadAllSections();
  const urls = Array.from(
    new Set(sections.flatMap((s) => s.resources.map((r) => r.url)))
  ).sort();

  console.log(`Checking ${urls.length} unique resource URL(s)...`);
  const broken: { url: string; status: number | string }[] = [];

  for (let i = 0; i < urls.length; i += 8) {
    const batch = urls.slice(i, i + 8);
    const results = await Promise.all(batch.map(checkUrl));
    for (const r of results) {
      if (typeof r.status !== "number" || r.status >= 400) {
        broken.push(r);
      }
    }
  }

  if (broken.length > 0) {
    console.warn(`\nFlagged URLs (${broken.length}):`);
    for (const b of broken) {
      console.warn(`  ! ${b.status} -> ${b.url}`);
    }
    process.exitCode = 1;
  } else {
    console.log("All unique resource URLs returned < 400.");
  }
}

main();

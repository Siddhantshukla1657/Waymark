<p align="center">
  <img src="./public/Waymark_Full_Logo.png" alt="Waymark logo" width="280" />
</p>

# Waymark

Waymark is a static, local-first learning trail application built with Next.js, Tailwind CSS, and TypeScript. A learner picks a career or craft goal and gets an ordered sequence of sections grouped into **Foundations**, **Core**, and **Depth**, complete with plain-language quick notes, proof-of-skill tasks, realistic timeline ranges, and a deterministic **Next up** recommendation.

Every section has a single global identity and global prerequisite list. Roadmaps reference those shared sections rather than duplicating them, allowing progress to carry across roadmaps automatically and enabling 2 to 5 roadmaps to be merged into a single deduplicated, prerequisite-valid plan. All student data lives exclusively in the browser (`localStorage`) with zero accounts, zero servers, and zero runtime language-model calls.

---

## Table of Contents

- [Screenshots](#screenshots)
- [Core Principles](#core-principles)
- [System Architecture](#system-architecture)
- [Data Model and Global Graph](#data-model-and-global-graph)
- [Roadmap Library (16 Paths, 208 Sections)](#roadmap-library-16-paths-208-sections)
- [Features and Functionality](#features-and-functionality)
- [Pure Engine Internals](#pure-engine-internals)
- [Browser Storage, Backup, and Share Links](#browser-storage-backup-and-share-links)
- [Visual Design System and Accessibility](#visual-design-system-and-accessibility)
- [Routes and Page Map](#routes-and-page-map)
- [Project Structure](#project-structure)
- [Getting Started and Scripts](#getting-started-and-scripts)
- [Testing and Quality Gates](#testing-and-quality-gates)

---

## Screenshots

### Roadmap Library & Live Trail Preview
Browse all 16 roadmaps by category with weekly pacing estimates and a live sticky trail preview on hover or focus:

![Waymark Roadmap Library and Live Trail Preview](./screenshots/home-directory.png)

### Trail View & Section Detail Panel
Three-column desktop workspace showing collapsible stages, completion and **Next up** blaze markers, and the right-hand section detail panel:

![Waymark Trail View and Section Detail Panel](./screenshots/trail-and-detail.png)

### Roadmap Merge & Focus Split
Combine 2 to 5 roadmaps into a single deduplicated plan with auto-normalizing focus split sliders and live overlap savings:

![Waymark Roadmap Merge Builder](./screenshots/merge-builder.png)

### Dark Theme & Sub-Role Tracks
First-paint light/dark theming alongside side-by-side specialization tracks (such as Cybersecurity Red team and Blue team):

![Waymark Dark Theme and Cybersecurity Specialization Tracks](./screenshots/cybersecurity-dark.png)

### Global Search & Filtering
Instant search across all 208 sections with roadmap, kind, stage, and completion filters:

![Waymark Search and Filtering](./screenshots/search-view.png)

---

## Core Principles

- **Ordered trails over link piles:** Every section tells the learner what to study, how to approach it (`read`, `watch`, `build`, `drill`), common pitfalls, and a concrete proof-of-skill deliverable.
- **No login, local-only data:** Progress, saved plans, personal notes, and theme settings stay in `localStorage` under versioned keys (`waymark:v1:*`) and are never transmitted to any backend.
- **Static HTML readability:** Next.js `output: "export"` compiles every roadmap and section page into pre-rendered HTML (`out/`), so reading notes and resources works even without client JavaScript.
- **Global section graph:** Progress is keyed by global section ID, not by roadmap. Completing `git-basics` or `http-and-the-web` once marks it completed across every roadmap and merged plan.
- **Honest timelines:** Estimates appear as ranges (`0.8x` to `1.4x` base hours divided by weekly availability) rather than false single-number promises.

---

## System Architecture

Waymark separates authored content (`content/`), framework-independent planning logic (`src/engine/`), browser persistence (`src/storage/`), and static UI rendering (`src/app/` and `src/components/`).

```mermaid
flowchart TD
    Content["Content Files (content/sections/*.md + content/roadmaps/*.yaml)"] --> Validator["Build Validator (scripts/validate-content.ts)"]
    Validator -->|Zod schema, DAG cycles, word counts| Loader["Build Loader (src/content/loader.ts)"]
    Loader --> NextBuild["Next.js Static Export (next build)"]
    NextBuild --> StaticOut["Static Site Output (out/: 403 HTML Pages + Assets)"]
    StaticOut --> Browser["Student Browser"]

    subgraph Browser["Student Browser (Zero Backend)"]
        RSC["Pre-rendered Static HTML"] --> UI["Interactive Client Components"]
        UI --> Engine["Pure Engine (src/engine/: graph, next-up, planner, merge)"]
        UI --> Store["Storage Layer (src/storage/: waymark:v1:*)"]
        Engine --> Store
        SW["Service Worker (public/sw.js)"] --> StaticOut
    end
```

### Technology Stack

| Layer | Technology | Role |
|---|---|---|
| Framework | Next.js 16 (App Router, `output: "export"`) | Static HTML generation across 403 pre-rendered routes |
| Language | TypeScript (strict mode) | Shared types across content schemas, pure engine, storage, and UI |
| Styling | Tailwind CSS v4 (`@theme inline`) + CSS variables | Design-token-bound styling with separate light and dark palettes |
| Fonts | `next/font/local` (`Barlow`, `Barlow Condensed`, `Source Serif 4`) | Self-hosted WOFF2 fonts in `src/fonts/` with zero external network requests |
| Content Parsing | `gray-matter`, `yaml`, `marked`, `zod` | Build-time frontmatter parsing, Markdown rendering, and strict validation |
| Testing | Vitest + `fast-check` | Unit, contrast, backup, property-based merge, and 120-pair matrix tests |

---

## Data Model and Global Graph

Content entities live as plain text files in the repository, while learner state lives solely in browser storage.

```mermaid
erDiagram
    ROADMAP ||--o{ ROADMAP_SECTION : lists
    SECTION ||--o{ ROADMAP_SECTION : appears_in
    ROADMAP ||--o{ TRACK : defines
    TRACK ||--o{ ROADMAP_SECTION : scopes
    SECTION ||--o{ SECTION : requires
    SECTION ||--o{ RESOURCE : references
    SECTION ||--o{ GEAR_ITEM : recommends
    PLAN }o--o{ ROADMAP : combines
    PROGRESS ||--o{ COMPLETION : records
    SECTION ||--o{ COMPLETION : keyed_by
    SECTION ||--o{ PERSONAL_NOTE : annotated_with

    ROADMAP {
        string id
        string title
        string kind "tech or craft"
        string audience
        string reviewedBy
        string lastReviewed
    }
    SECTION {
        string id "immutable global slug"
        string title
        string kind "learn, practice, project, gear, checkpoint"
        string stage "foundations, core, depth"
        number baseHours
        string[] prerequisites
        string lastReviewed
    }
    ROADMAP_SECTION {
        string roadmapId
        string sectionId
        number orderHint
        boolean minPath
        string trackId
    }
    TRACK {
        string id
        string title
        string description
    }
    PLAN {
        string id
        string name
        string[] roadmapIds
        object weights
        number hoursPerWeek
        object levels
        string deadline
        boolean minPathOnly
    }
    COMPLETION {
        string sectionId
        string completedOn
    }
```

### Section State Machine

Every section in a trail resolves to one of four explicit states computed from local storage and the pure Next Up engine:

```mermaid
stateDiagram-v2
    [*] --> NotStarted
    NotStarted --> NextUp: All prerequisites satisfied & first in plan order
    NotStarted --> Completed: User marks completed
    NotStarted --> AssumedKnown: User confirms experience-level skip list
    NextUp --> Completed: User marks completed (8s Undo toast; next section highlighted)
    NextUp --> AssumedKnown: User confirms experience-level skip list
    Completed --> NotStarted: Undo or unmark (no cascade to dependents)
    AssumedKnown --> NotStarted: User clears assumed-known selection
```

---

## Roadmap Library (16 Paths, 208 Sections)

Waymark ships with 16 complete roadmaps (14 technology paths and 2 craft paths) backed by 208 deduplicated global sections. Shared foundational topics (`terminal-and-shell`, `git-basics`, `linux-fundamentals`, `networking-and-dns`, `http-and-the-web`, `sql-fundamentals`, `data-modeling`, `testing-fundamentals`, `docker-containers`, `web-security-owasp`, `ci-cd-basics`, and others) are authored once and reused across paths.

| Roadmap ID | Title | Kind | Special Capabilities | Reviewer Status |
|---|---|---|---|---|
| `ai-forward-deployed-engineer` | AI forward deployed engineer | Tech | Featured #1 path: deployment lifecycle, enterprise OAuth/SSO/MCP, messy data pipelines, ACL-aware RAG, LoRA fine-tuning, evals/tracing, AI security, discovery, capstone, and interview checkpoint | Waymark Core |
| `python-full-stack` | Python full-stack developer | Tech | Featured #2 path: React/TypeScript frontend, Python OOP/async, Django + DRF, FastAPI, Flask, PostgreSQL, Redis, pytest, Docker/Nginx/CI, capstone, and readiness checkpoint | Waymark Core |
| `frontend` | Frontend engineer | Tech | Semantic HTML/CSS drills, TypeScript, React, WCAG 2.2 AA, Next.js, Core Web Vitals | Waymark Core |
| `backend` | Backend engineer | Tech | Shared computing/SQL foundations, API testing practice, REST API project, depth scaling | Waymark Core |
| `full-stack` | Full stack engineer | Tech | Peer path combining frontend, backend, CORS/cookie auth, deployment, and capstone | Waymark Core |
| `mobile-flutter` | Mobile Application Development Using Flutter | Tech | Dart, widgets, layout, theming, Riverpod, drift/SQLite, networking, Firebase, testing, DevTools, native plugins, CI/CD, and 4 portfolio apps | Waymark Core |
| `mobile-react-native` | Mobile Application Development Using React Native | Tech | Reuses JS/TS/React foundations; Expo Router, FlashList, forms, MMKV/SQLite, TanStack Query, Reanimated, device APIs, EAS, and 4 portfolio apps | Waymark Core |
| `mobile-swiftui` | Mobile Application Development Using SwiftUI | Tech | Xcode, Swift, SwiftUI layout/state, NavigationStack, SwiftData, concurrency, URLSession, Swift Charts, system frameworks, UIKit interop, App Store, and 4 portfolio apps | Waymark Core |
| `dsa-interview` | DSA and interview prep | Tech | Big-O, patterns, trees/graphs, DP, timed problem sprints, LLD/STAR mock checkpoint | Waymark Core |
| `data-analyst` | Data analyst | Tech | Spreadsheets, SQL drills, Python/pandas, A/B testing, BI star schemas, window functions | Waymark Core |
| `ml-ai` | ML / AI engineer | Tech | Linear algebra/calculus intuition, scikit-learn, leakage, PyTorch, RAG, evals, FastAPI serving | Waymark Core |
| `devops-cloud` | DevOps and cloud | Tech | Nginx/TLS, IAM/VPCs, Terraform IaC, Kubernetes, Prometheus/Grafana, automated deployment | Waymark Core |
| `ui-ux` | UI/UX design | Tech | Visual hierarchy, typography/colour, copy-work, interviews, IA, Figma Variables, usability drills | Waymark Core |
| `cybersecurity` | Cybersecurity | Tech | Shared security/crypto/Wireshark base with forked `red-team` and `blue-team` tracks | Waymark Core |
| `photography` | Photography | Craft | Exposure/light/composition, 50-shot walks, INR gear tiers (`starter`, `step-up`, `serious`), 10-photo story | Draft (Needs practitioner review) |
| `cooking` | Cooking | Craft | Knife skills, Maillard browning, aromatics practice, tadka tempering, INR cookware tiers, pantry checkpoint | Draft (Needs practitioner review) |

---

## Features and Functionality

### 1. Roadmap Library and Live Trail Preview
- Implemented in [HomeDirectory.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/home/HomeDirectory.tsx) on `/` and `/roadmaps/`.
- Lists all roadmaps in a scannable typographic directory grouped under **Technology** and **Craft**, showing section counts, estimated weeks at 8 hours/week, and live completion counts once progress exists.
- Hovering or keyboard-focusing a row on desktop updates the sticky right-hand **Live Trail Preview** showing the upcoming sections and current **Next up** blaze.
- Returning learners with saved progress see a **Continue** banner at the top linking straight to their next section.

### 2. Trail View and Collapsible Stages
- Implemented in [TrailWorkspace.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/trail/TrailWorkspace.tsx) and [SectionMarker.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/trail/SectionMarker.tsx).
- Renders sections in prerequisite-respecting order inside three collapsible disclosure stages: **Foundations**, **Core**, and **Depth**. The stage containing the active or **Next up** section opens automatically.
- Displays both shape and text for every section kind (`circle` = Learn, `square` = Practice, `diamond` = Project, `hexagon` = Gear, `flag` = Checkpoint) paired with green (`--done`) and yellow (`--next`) blaze marks.
- Includes a **Notes** tab in the left rail that collects every section's authored quick note in trail order for uninterrupted reading.

### 3. Section Detail Panel and Static Readability
- Implemented in [SectionDetailView.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/section/SectionDetailView.tsx) and [SectionCompleteButton.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/section/SectionCompleteButton.tsx).
- Renders server-side into static HTML on `/roadmaps/[roadmap]/[section]/`:
  - Wide desktop (`>= 1200px`): three-column layout (`220px` rail | `<= 720px` trail | `<= 460px` side detail panel).
  - Smaller viewports (`< 1200px`): slide-over drawer/sheet with scrim backdrop and back link preserving trail navigation.
- Fixed content order: summary, why it matters, what to learn (or repeatable exercise / tiered equipment table), how to learn it, proof of skill, common mistakes, up to 5 free/paid resources (`rel="noopener noreferrer"`), quick notes, personal notes, and clickable prerequisite/unlock links.

### 4. Mark as Completed and Undo
- Sections can be marked completed or undone either from the trail row (`Done` / `Undo`) or inside the section detail panel (`Mark as completed`).
- Completion is stored by global `sectionId` with an ISO completion date; completing a section out of order is permitted without cascading unmarks, and every toggle shows an 8-second bottom toast with one-click **Undo**.
- First completion on a roadmap automatically creates a default saved plan so the learner can adjust weekly pacing immediately.

### 5. Next Up Calculation
- Powered by `computeNextUp` in [next-up.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/engine/next-up.ts).
- Finds the first uncompleted, non-assumed section whose in-plan prerequisites are all satisfied and highlights it as the single **Next up** target, plus up to two parallel ready alternatives under **Also available**.
- Falls back cleanly to the earliest unfinished section if all remaining items have unmet prerequisites, and announces completion when every section is finished.

### 6. Authored Quick Notes
- Markdown notes stored directly in each section file (`150–300` words, at most one code block or table, ending with a 3-line **Recap**), compiled to static HTML at build time via [markdown.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/content/markdown.ts).
- Styled in `Source Serif 4` (`19px / 30px`, `62ch` line measure, left vertical hairline) with horizontally scrollable, keyboard-focusable (`tabindex="0"`) code blocks.

### 7. Light and Dark Themes
- Implemented in [ThemeToggle.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/layout/ThemeToggle.tsx), [globals.css](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/app/globals.css), and an inline `<head>` script in [layout.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/app/layout.tsx).
- Three-way switcher (**System**, **Light**, **Dark**) applies `[data-theme]` before first paint so dark-mode users never see a bright flash on reload.

### 8. Time Planner and Experience Levels
- Powered by [planner.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/engine/planner.ts) inside the **Plan settings** tab of [TrailWorkspace.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/trail/TrailWorkspace.tsx).
- Accepts **Hours per week** (`1–80` with inline accessible validation), **Optional target deadline**, and **Starting experience** (`New to this`, `Some experience`, `Comfortable`).
- Selecting experience presets populates a **reversible confirmation checklist** of Foundations (or Foundations + half of Core) sections to mark **Assumed known**—nothing is ever hidden silently.
- Calculates remaining hours per stage (`Foundations`, `Core`, `Depth`), week range (`ceil(hours * 0.8 / hpw)` to `ceil(hours * 1.4 / hpw)`), finish-date window, and deadline gap messages suggesting exact required weekly hours or switching to the minimum path.

### 9. Minimum Path Filter
- Trail header toggle (`Minimum path: On/Off`) filters sections by per-roadmap `minPath` flags using `applyMinimumPath`.
- Any non-minimum-path prerequisite required by a minimum-path section is automatically kept and labelled `Required for <Section>`, while excluded depth sections fold into a collapsible **Optional depth** list at the bottom.

### 10. Progress Backup, Restore, Share Links, and Reset
- Implemented in [BackupClient.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/backup/BackupClient.tsx), [backup.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/storage/backup.ts), and [share.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/storage/share.ts) on `/backup/`.
- **Export:** Downloads a dated JSON file (`waymark-backup-YYYY-MM-DD.json`) containing progress, assumed-known list, plans, personal notes, and settings.
- **Import:** Validates uploaded JSON (`<= 5 MB`, `"app": "waymark"`, schema version guard rejecting backups from newer app versions, field-level error reporting) and shows an exact **Import preview** before offering **Merge** (keeping the earlier completion date per section) or **Replace**.
- **Share link:** Encodes completed section IDs and assumed-known IDs as Base64URL in `/backup/#import=...` so data stays in the URL fragment and never hits a server.
- **Reset & Reminder:** Prompts the learner to export first before confirming full local reset; displays a gentle backup reminder banner once 10 or more sections are completed.

### 11. My Plans Workspace
- Implemented in [PlansClient.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/plans/PlansClient.tsx) (`/plans/`) and [PlanTrailClient.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/plans/PlanTrailClient.tsx) (`/plans/view/?id=...`).
- Lists all auto-created and custom merged plans with remaining hours, week ranges, and next section; supports inline rename, duplicate, and undoable delete (explicitly preserving section completion progress).

### 12. Roadmap Merge and Focus Split
- Implemented in [MergeBuilderClient.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/merge/MergeBuilderClient.tsx) (`/merge/`) and [merge.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/engine/merge.ts).
- Combines **2 to 5 roadmaps** (enforcing bounds with clear guidance) with per-roadmap minimum-path checkboxes, auto-normalizing **100% Focus Split** sliders, live overlap savings (`Shared sections saved N hours`), and an explanation note when one roadmap is weighted higher.
- Saved merged trails display origin roadmap labels per section and support per-roadmap minimum-path toggling inside `/plans/view/`.

### 13. Sub-Role Tracks and Forked Trails
- Implemented for `Cybersecurity` (`red-team` and `blue-team` tracks) inside [TrailWorkspace.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/trail/TrailWorkspace.tsx).
- Provides a track selector (`Red team`, `Blue team`, `Both tracks`, `Decide later`). Selecting `Decide later` renders the shared base plus a `Track fork: Choose a track` notice; selecting `Both tracks` renders a responsive two-lane **Track fork comparison** grid (side-by-side on `xl`, stacked on narrow screens).

### 14. Gear Tiers and Practice Sections
- **Gear sections** (`photo-starter-gear`, `photo-lenses-and-focal-lengths`, `cooking-essential-kitchen-gear`, `cooking-step-up-cookware-gear`) render a responsive table of `Starter`, `Step up`, and `Serious` tiers with INR (`₹`) price bands, `"Upgrade when"` criteria, checked month stamps, and an automatic `"Prices may be out of date"` flag if any item is over 12 months old.
- **Practice sections** replace standard topic lists with a dedicated **Repeatable exercise** block detailing the drill, frequency cadence, and `"What good looks like"`.

### 15. Search and Filtering
- Implemented in [SearchClient.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/search/SearchClient.tsx) on `/search/` (also reachable via `/` from any trail).
- Searches titles, summaries, and quick-note text across all 208 sections, filtering by **Roadmap**, **Kind**, **Stage**, and **Not completed only**, showing each section once with all parent roadmaps and live local completion status.

### 16. Personal Notes
- Implemented in [PersonalNotesBox.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/section/PersonalNotesBox.tsx).
- Provides a collapsible **My notes** textarea inside every section detail panel (`20,000` character limit with live counter), saved immediately to `localStorage`, included in JSON backups, and surfaced with a `Note` indicator on trail rows.

### 17. Offline PWA Support
- Implemented via [manifest.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/app/manifest.ts), [sw.js](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/public/sw.js), and [ServiceWorkerRegister.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/layout/ServiceWorkerRegister.tsx).
- Caches core app-shell routes and visited pages (`network-first` for HTML navigations with cache fallback; `stale-while-revalidate` for static assets) on non-localhost origins.

### 18. Last Reviewed and Suggest a Fix
- Every section displays its `lastReviewed` date (flagging sections older than 12 months) and a **Suggest a fix** control ([SuggestFixControl.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/section/SuggestFixControl.tsx)) that copies prefilled section metadata to the clipboard alongside a `mailto:` report link.

### 19. Keyboard Navigation and Shortcuts
- Available across trails in [TrailWorkspace.tsx](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/components/trail/TrailWorkspace.tsx):
  - `j` / `k`: Move focus to next or previous section row
  - `Enter`: Open focused section detail
  - `m`: Toggle completed on active or focused section
  - `/`: Open Search (`/search/`)
  - `Esc`: Close open section panel or shortcut dialog
  - `?`: Toggle Keyboard Shortcuts help dialog

---

## Pure Engine Internals

All planning and graph logic lives in `src/engine/` with zero React or DOM imports so it runs identically in build validation, Node unit tests, and browser bundles.

### Merge and Weighted Scheduling Pipeline

```mermaid
flowchart LR
    Select["1. Select 2-5 Roadmaps + Tracks"] --> MinFilter["2. Apply Per-Roadmap minPath Flags"]
    MinFilter --> Union["3. Union by Global sectionId + Deduplicate"]
    Union --> Prereq["4. Pull Missing Transitive Prerequisites ('Required for ...')"]
    Prereq --> Overlap["5. Compute Overlap Savings (Sum of Parts - Union Hours)"]
    Overlap --> Sort["6. Topological Sort: Stage -> Weighted Hours Ratio -> orderHint -> ID"]
    Sort --> Output["7. Deterministic Merged Trail with Origin Labels"]
```

Key invariants enforced by property-based tests in [merge.test.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/engine/__tests__/merge.test.ts):
1. **Uniqueness:** Every section appears at most once in the merged trail.
2. **DAG Validity:** Every prerequisite always precedes all of its dependent sections.
3. **Order Independence:** When weights are equal, selecting `[A, B]` or `[B, A]` produces the exact same sequence.
4. **Completion Stability:** Marking or unmarking a section completed never reorders other sections (scheduling ratios track `baseHours` of placed sections regardless of completion status).

---

## Browser Storage, Backup, and Share Links

```mermaid
flowchart LR
    Tabs["Open Browser Tabs"] <-->|"storage event sync"| LS["localStorage (waymark:v1:progress, plans, settings, notes)"]
    LS --> Export["Export Dated JSON"]
    LS --> Share["Encode Fragment (#import=...)"]
    Export --> Preview["Import Preview (Zod + Version Guard + Diff)"]
    Share --> Preview
    Preview -->|"Merge (keep earlier dates)"| LS
    Preview -->|"Replace"| LS
```

- **Storage Keys (`src/storage/schema.ts`):**
  - `waymark:v1:progress`: `{ schemaVersion, completed: Record<sectionId, YYYY-MM-DD>, assumedKnown: string[] }`
  - `waymark:v1:plans`: `{ schemaVersion, plans: StoredPlan[] }`
  - `waymark:v1:settings`: `{ schemaVersion, theme: "system" | "light" | "dark", lastPlanId, lastRoadmapId }`
  - `waymark:v1:notes`: `{ schemaVersion, notes: Record<sectionId, string> }`
- **Private Browsing Resilience:** All `localStorage` calls are wrapped in `try/catch`; if storage is blocked or full, Waymark keeps an in-memory session store active and renders a persistent top notice reminding the learner to export before closing the tab.

---

## Visual Design System and Accessibility

Waymark uses a custom light and dark palette defined in [globals.css](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/app/globals.css) and mapped into Tailwind v4 `@theme inline`:

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#F2F5F1` | `#0F2620` | Primary page background |
| `--panel` | `#E7ECE5` | `#163229` | Rail, detail panels, form surfaces |
| `--line` | `#C5D0C6` | `#2C4A3F` | 1 px dividers, resting trail line |
| `--ink` | `#14342B` | `#E9F0EA` | Primary text |
| `--ink-soft` | `#4D5F58` | `#A3B8AE` | Secondary metadata |
| `--done` | `#2F6B47` | `#7BD3A0` | Completed blaze and filled check markers |
| `--next` | `#F2B705` | `#F2B705` | Next-up blaze signal only (paired with `#14342B` text) |
| `--link` | `#1F5FA8` | `#7FB2F0` | Links and 2 px `:focus-visible` ring |
| `--alert` | `#B3382C` | `#FF9A8F` | Validation and destructive errors |

- **Accessibility Commitments:** WCAG 2.2 AA contrast ratios (`>= 4.5:1` verified in [contrast.test.ts](file:///c:/Users/Siddhant/Documents/GitHub/Waymark/src/engine/__tests__/contrast.test.ts)), skip link to `#main-content`, semantic ordered lists and disclosure buttons, distinct marker shapes paired with screen-reader state text (never colour alone), tabular numerals on timelines, and `prefers-reduced-motion` transition disabling.

---

## Routes and Page Map

| Route | Component | Purpose |
|---|---|---|
| `/` | `src/app/page.tsx` | Home page with Continue block, My plans summary, Roadmap directory, and desktop live preview |
| `/roadmaps/` | `src/app/roadmaps/page.tsx` | Full Technology & Craft roadmap library |
| `/roadmaps/[roadmap]/` | `src/app/roadmaps/[roadmap]/page.tsx` | Static trail view for each of the 16 roadmaps (`Foundations`, `Core`, `Depth`, `Notes`, `Plan settings`) |
| `/roadmaps/[roadmap]/[section]/` | `src/app/roadmaps/[roadmap]/[section]/page.tsx` | Trail + open section detail panel (371 pre-rendered section-in-roadmap pages) |
| `/merge/` | `src/app/merge/page.tsx` | Interactive 2–5 roadmap merge builder with Focus Split sliders and overlap calculation |
| `/plans/` | `src/app/plans/page.tsx` | Manage, rename, duplicate, and delete saved single or merged plans |
| `/plans/view/` | `src/app/plans/view/page.tsx` | Client-rendered merged plan trail workspace (`?id=<planId>`) with origin labels |
| `/backup/` | `src/app/backup/page.tsx` | JSON export, validated import preview, `#import=` share link generator/reader, and reset |
| `/search/` | `src/app/search/page.tsx` | Full-text and faceted search (`roadmap`, `kind`, `stage`, `not completed`) across 208 sections |
| `/manifest.webmanifest` | `src/app/manifest.ts` | Web App Manifest for standalone installation |
| `/sitemap.xml` & `/robots.txt` | `src/app/sitemap.ts`, `src/app/robots.ts` | Static search engine metadata |

---

## Project Structure

```text
Waymark/
├── content/
│   ├── roadmaps/               # 16 roadmap YAML files (metadata, tracks, section refs)
│   └── sections/               # 208 global section Markdown files with YAML frontmatter
├── public/
│   └── sw.js                   # Offline caching service worker
├── scripts/
│   ├── validate-content.ts     # Schema, DAG cycle, word count (150-300), recap, and visual-block checks
│   ├── check-links.ts          # External resource HTTP status checker
│   └── review-report.ts        # Reports sections >12 months old and roadmaps awaiting review
├── src/
│   ├── app/                    # Next.js App Router pages, layout, fonts, and Tailwind globals.css
│   ├── components/             # Client islands & RSC views (home, trail, section, merge, plans, backup, search)
│   ├── content/                # Zod schemas, catalog metadata, Markdown compiler, and content loaders
│   ├── engine/                 # Pure TypeScript planning, graph, next-up, and merge modules + Vitest tests
│   ├── fonts/                  # Self-hosted Barlow, Barlow Condensed, and Source Serif 4 WOFF2 files
│   └── storage/                # Versioned localStorage store, backup import/export, and share-link codec + tests
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── vitest.config.ts
```

---

## Getting Started and Scripts

### Prerequisites

- Node.js 20+ (verified with Node `v24.20.0` and `npm 11.19.0`)

### Installation and Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server |
| `npm run validate:content` | Validates all 208 section files and 16 roadmaps (Zod schemas, global DAG acyclicity, word counts, visual blocks, recaps) |
| `npm run typecheck` | Runs strict TypeScript compiler checks (`tsc --noEmit`) |
| `npm test` | Runs the Vitest unit, property-based, contrast, and 120-pair merge test suites |
| `npm run build` | Runs `npm run validate:content` followed by `next build` to generate the static export in `out/` |
| `npm run start` | Serves the generated static `out/` directory locally via `npx serve out` |
| `npm run report:review` | Lists sections older than 12 months and roadmaps flagged for practitioner review |
| `npm run check:links` | Fetches every unique external resource URL across all sections to flag broken links (`>= 400`) |

---

## Testing and Quality Gates

Current automated verification coverage across `src/engine/__tests__/` and `src/storage/__tests__/`:

- **Graph Utilities (`graph.test.ts`):** Acyclic verification, cycle path detection, topological sorting with stage/order hints, transitive prerequisites, and direct unlocks.
- **Next Up (`next-up.test.ts`):** Ready section selection, up to 2 parallel alternatives, prerequisite unlocking, out-of-order completion handling, and all-done state.
- **Time Planner (`planner.test.ts`):** Minimum-path prerequisite auto-closure, `0.8x–1.4x` week ranges, deadline gap math, past-deadline and fully-completed edge cases, and experience-level assumed-known candidates.
- **Merge Engine (`merge.test.ts` & `all-pairs-merge.test.ts`):** Overlap deduplication, hours saved, focus-split ordering shifts, `fast-check` property invariants (50 randomized runs), and an exhaustive matrix merge across all **120 pairs** of the 16 real roadmaps.
- **Design Contrast (`contrast.test.ts`):** Programmatic WCAG `>= 4.5:1` contrast verification across all foreground/background token pairs in both light and dark themes.
- **Storage & Backup (`schema.test.ts` & `backup.test.ts`):** Schema validation, non-Waymark and newer-version rejection, merge preserving earlier completion dates, and `#import=` fragment round-tripping.

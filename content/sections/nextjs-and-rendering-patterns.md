---
id: nextjs-and-rendering-patterns
title: Next.js App Router and rendering patterns
kind: learn
stage: depth
baseHours: 10
prerequisites:
  - react-components-and-state
  - forms-routing-and-data-fetching
lastReviewed: "2026-12-16"
summary: Understand static site generation (SSG), server rendering (SSR), React Server Components, and client islands in Next.js.
whyItMatters: Choosing the right rendering mode keeps JavaScript bundles small, content fast, and hosting costs near zero.
whatToLearn:
  - Static export (SSG / output export) vs dynamic SSR vs client-side rendering
  - React Server Components vs "use client" leaf boundaries
  - Keeping heavy dependencies and content parsing strictly on the server/build side
  - Metadata, generateStaticParams, and self-hosted next/font optimization
howToLearn:
  - mode: read
    guidance: Read Next.js App Router docs on Server vs Client Components and Static Exports.
  - mode: build
    guidance: Build a Markdown-backed static site using App Router with RSC for content rendering and small "use client" interactive islands.
proofOfSkill: Configure a Next.js App Router project with output export generating static HTML pages while keeping Markdown parsing exclusively out of client JS bundles.
commonMistakes:
  - Adding "use client" at the top of layout.tsx or page.tsx and accidentally shipping the whole app as client JS
  - Trying to read browser window or localStorage directly during server pre-rendering without useEffect/hydration guards
resources:
  - title: Next.js Docs — Server and Client Components
    url: https://nextjs.org/docs/app/getting-started/server-and-client-components
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Next.js Docs — Static Exports
    url: https://nextjs.org/docs/app/guides/static-exports
    type: read
    free: true
    checkedOn: "2026-12"
---

React Server Components (RSC) in Next.js App Router let you parse Markdown, read files, and render static prose during build or server execution without shipping those libraries to the user's browser. Every component is a Server Component by default until you mark a file with `"use client"`.

Push `"use client"` boundaries as far down the tree as possible—wrap interactive buttons, forms, or local-storage drawers in small client leaves, and pass pre-rendered HTML or plain serialized props from Server Components above them.

When building content-heavy or local-first tools, `output: 'export'` compiles your entire site into plain static HTML, CSS, and split JS chunks that deploy for free on any CDN and stay readable even before JavaScript finishes executing.

```tsx
// Server Component parses Markdown at build time; Client Island handles clicks
export default function Page({ html }: { html: string }) {
  return <article dangerouslySetInnerHTML={{ __html: html }} />;
}
```

### Recap
- Keep layouts and content pages as Server Components; push `"use client"` strictly to interactive leaves.
- Use `output: 'export'` and `generateStaticParams` when content is known at build time and needs zero server runtime.
- Guard `window`/`localStorage` reads inside `useEffect` so pre-rendered HTML matches initial hydration cleanly.

---
id: rn-performance-and-debugging
title: Performance and debugging
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - rn-testing
lastReviewed: "2026-12-21"
summary: "Performance and debugging: Re-renders, Hermes, profiling, images, startup. Users uninstall slow apps. Knowing how to find wasted renders, JS thread stalls and heavy images lets you fix real problems instead of guessing."
whyItMatters: Users uninstall slow apps. Knowing how to find wasted renders, JS thread stalls and heavy images lets you fix real problems instead of guessing.
whatToLearn:
  - "React Native DevTools: React profiler, component tree, highlight updates"
  - JS thread vs UI thread frame drops; the Perf Monitor
  - "`React.memo`, `useMemo`, `useCallback`, and the React Compiler"
  - "Images: `expo-image` caching, correct sizes, WebP/AVIF"
  - "Startup time: lazy imports, fewer providers at root, Hermes bytecode"
  - Memory leaks from listeners and timers; bundle size analysis
howToLearn:
  - mode: read
    guidance: Read the RN "Performance overview" and Callstack's free "Ultimate Guide to React Native Optimization".
  - mode: drill
    guidance: Profile one screen of Project 3, list the top 3 components by render time, fix them, and record before/after numbers.
  - mode: build
    guidance: "A performance budget doc for your app: max JS frame time, startup time and bundle size, with how you measured each."
proofOfSkill: A release build on a mid-range Android phone cold-starts under 2 seconds and holds 60fps while scrolling your main list.
commonMistakes:
  - Profiling in development mode
  - Wrapping everything in `useMemo` without measuring
  - Loading full-size remote images into small thumbnails
resources:
  - title: "React Native: Performance overview"
    url: https://reactnative.dev/docs/performance
    type: read
    free: true
    checkedOn: 2026-12
  - title: React Native DevTools
    url: https://reactnative.dev/docs/react-native-devtools
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Callstack: Ultimate Guide to RN Optimization"
    url: https://www.callstack.com/ebooks/the-ultimate-guide-to-react-native-optimization
    type: read
    free: true
    checkedOn: 2026-12
---

Two threads can drop frames: if the JS thread is busy, touches and React updates lag; if the UI thread is busy, scrolling and native animations stutter. The Perf Monitor shows both frame rates so you know which side to fix.

```tsx
// load a heavy screen only when needed
const Charts = React.lazy(() => import('./Charts'));

// stable callback so memoised rows don't re-render
const onPress = useCallback((id: string) => router.push('/event/' + id), []);

<Image source={{ uri }} style={{ width: 96, height: 96 }}
  contentFit="cover" cachePolicy="memory-disk" recyclingKey={id} />
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Measure in release builds.
- Find whether JS or UI thread is the bottleneck.
- Memoise where the profiler says it matters.

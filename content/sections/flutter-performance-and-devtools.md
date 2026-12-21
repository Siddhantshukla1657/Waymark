---
id: flutter-performance-and-devtools
title: Performance and DevTools
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - flutter-testing-and-code-quality
lastReviewed: "2026-12-21"
summary: "Performance and DevTools: Rebuilds, jank, memory, app size. Users notice jank and slow startup immediately, and app stores rank fast, small apps higher. Knowing how to profile separates guessing from fixing."
whyItMatters: Users notice jank and slow startup immediately, and app stores rank fast, small apps higher. Knowing how to profile separates guessing from fixing.
whatToLearn:
  - Debug vs profile vs release modes; always measure in profile mode on a real device
  - "Flutter DevTools: Performance (frame chart, UI vs raster thread), CPU profiler, Memory, Widget rebuild counts"
  - "Reducing rebuilds: `const`, splitting widgets, `select` in Riverpod"
  - "Expensive operations: `saveLayer`, opacity, clipping, large images; `RepaintBoundary`"
  - "Image optimisation: `cacheWidth`, `cached_network_image`, correct resolutions"
  - App size analysis with `--analyze-size`, deferred components, tree shaking
howToLearn:
  - mode: read
    guidance: Read the Flutter performance best practices and the DevTools Performance view docs.
  - mode: drill
    guidance: Run Project 3 in profile mode, record a scroll, and find the three slowest frames. Write what caused each.
  - mode: build
    guidance: Fix a deliberately slow list (big images, no const, heavy build) and document before/after frame times.
proofOfSkill: A 1000-item image list scrolls with no frames over 16ms on a mid-range Android phone in profile mode, and you can show the DevTools trace that proves it.
commonMistakes:
  - Measuring performance in debug mode, which is much slower by design
  - Loading full-resolution photos into thumbnails
  - Premature micro-optimisation without profiling
resources:
  - title: Performance best practices
    url: https://docs.flutter.dev/perf/best-practices
    type: read
    free: true
    checkedOn: 2026-12
  - title: Flutter DevTools
    url: https://docs.flutter.dev/tools/devtools
    type: read
    free: true
    checkedOn: 2026-12
  - title: Measuring app size
    url: https://docs.flutter.dev/perf/app-size
    type: read
    free: true
    checkedOn: 2026-12
---

Each frame has about 16ms at 60Hz (8ms at 120Hz). The UI thread runs your Dart build/layout code; the raster thread turns layers into GPU commands. A tall bar on the UI thread points to heavy build logic; on the raster thread it points to expensive painting such as blurs, shadows or `saveLayer`.

```dart
flutter run --profile
flutter build apk --analyze-size --target-platform android-arm64

// rebuild only when the count changes, not the whole cart
final count = ref.watch(cartProvider.select((items) => items.length));

Image.network(url, cacheWidth: 300); // decode at display size
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Profile mode on a real device, always.
- Split UI vs raster problems using the frame chart.
- Decode images at the size you display them.

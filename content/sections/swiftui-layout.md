---
id: swiftui-layout
title: Layout
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - swiftui-views-modifiers-and-composition
lastReviewed: "2026-12-21"
summary: "Layout: Stacks, frames, alignment, Grid, lazy containers, adaptive layout. SwiftUI layout is negotiation between parent and child. Once you understand proposals and sizes, building any screen on every device size becomes routine."
whyItMatters: SwiftUI layout is negotiation between parent and child. Once you understand proposals and sizes, building any screen on every device size becomes routine.
whatToLearn:
  - "`VStack`, `HStack`, `ZStack`, `Spacer`, alignment and spacing"
  - "The layout process: parent proposes a size, child chooses, parent places"
  - "`frame` (fixed, min/max, `.infinity`), `fixedSize`, `layoutPriority`"
  - "`Grid`, `LazyVGrid`/`LazyHGrid`, `LazyVStack` inside `ScrollView`"
  - "Adaptive layout: `ViewThatFits`, size classes, `containerRelativeFrame`, `GeometryReader` (sparingly)"
  - Safe areas, `safeAreaInset`, `ignoresSafeArea`; the custom `Layout` protocol
howToLearn:
  - mode: read
    guidance: Read Apple's "Building layouts with stack views" and "Composing custom layouts with SwiftUI" sample, and Paul Hudson's layout chapters.
  - mode: drill
    guidance: Build the same product grid with `LazyVGrid` using fixed, flexible and adaptive columns; compare on iPhone SE and iPad.
  - mode: build
    guidance: A profile screen that shows stats side by side on wide screens and stacked on narrow ones using `ViewThatFits`.
proofOfSkill: Your screen works on iPhone SE, iPhone Pro Max landscape and iPad split view, with the largest accessibility text size, without truncated key content.
commonMistakes:
  - Using `GeometryReader` for everything, breaking layout
  - Hardcoding widths and heights from a single device
  - Using `VStack` for long lists instead of `List` or `LazyVStack`
resources:
  - title: Layout fundamentals
    url: https://developer.apple.com/documentation/swiftui/layout-fundamentals
    type: read
    free: true
    checkedOn: 2026-12
  - title: Composing custom layouts (sample)
    url: https://developer.apple.com/documentation/swiftui/composing-custom-layouts-with-swiftui
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Hacking with Swift: SwiftUI by Example"
    url: https://www.hackingwithswift.com/quick-start/swiftui
    type: read
    free: true
    checkedOn: 2026-12
---

A parent proposes a size, the child decides its own size, and the parent places it. `Text` takes only what it needs; `Color` and `Spacer` take everything offered. `.frame(maxWidth: .infinity)` is how you make a view greedy.

```swift
let columns = [GridItem(.adaptive(minimum: 160), spacing: 12)]

ScrollView {
  LazyVGrid(columns: columns, spacing: 12) {
    ForEach(products) { ProductCard(product: $0) }
  }
  .padding()
}

ViewThatFits(in: .horizontal) {
  HStack { stats }      // tried first
  VStack(alignment: .leading) { stats }  // fallback when too narrow
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Parent proposes, child decides, parent places.
- Lazy containers for long scrolling content.
- Prefer adaptive APIs over GeometryReader.

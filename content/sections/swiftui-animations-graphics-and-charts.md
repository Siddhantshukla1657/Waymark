---
id: swiftui-animations-graphics-and-charts
title: Animations, graphics and charts
kind: learn
stage: core
baseHours: 8
prerequisites:
  - swiftui-networking
lastReviewed: "2026-12-21"
summary: "Animations, graphics and charts: withAnimation, transitions, matchedGeometryEffect, phase/keyframe animators, Canvas, Swift Charts. Fluid motion is a defining trait of great iOS apps. SwiftUI makes animation declarative, and Swift Charts gives you production charts in a few lines."
whyItMatters: Fluid motion is a defining trait of great iOS apps. SwiftUI makes animation declarative, and Swift Charts gives you production charts in a few lines.
whatToLearn:
  - Implicit `.animation(_:value:)` vs explicit `withAnimation`; springs as the default
  - Transitions, `matchedGeometryEffect`, `.navigationTransition(.zoom)`
  - "`PhaseAnimator`, `KeyframeAnimator`, SF Symbol effects, `contentTransition`"
  - "Gestures: drag, magnify, rotate, combining gestures, `sensoryFeedback`"
  - Drawing with `Shape`, `Path`, `Canvas`, `TimelineView`; Metal shaders via `.colorEffect`
  - "Swift Charts: marks, scales, selection, accessibility"
howToLearn:
  - mode: read
    guidance: Read Apple's "Animating views and transitions" tutorial and the Swift Charts documentation.
  - mode: drill
    guidance: Recreate 5 animations from Apple apps (App Store card expand, Weather icon effects, Wallet card stack, Activity rings, Music scrubber).
  - mode: build
    guidance: A dashboard with an animated ring, a bar chart with selection using Swift Charts, and a card that expands with `matchedGeometryEffect`.
proofOfSkill: Animations respect "Reduce Motion" (`@Environment(\.accessibilityReduceMotion)`), charts are readable by VoiceOver via Audio Graphs, and nothing drops frames in Instruments.
commonMistakes:
  - Animating everything, making the app feel slow
  - Using deprecated `.animation(_:)` without a value
  - Forgetting chart accessibility labels
resources:
  - title: Animating views and transitions
    url: https://developer.apple.com/tutorials/swiftui/animating-views-and-transitions
    type: drill
    free: true
    checkedOn: 2026-12
  - title: Swift Charts
    url: https://developer.apple.com/documentation/charts
    type: read
    free: true
    checkedOn: 2026-12
  - title: Animations (SwiftUI)
    url: https://developer.apple.com/documentation/swiftui/animations
    type: read
    free: true
    checkedOn: 2026-12
---

SwiftUI animates by interpolating between two states. Change state inside `withAnimation` and every view that depends on it animates. Springs are the default because they feel natural and handle interruptions gracefully.

```swift
struct WeeklyChart: View {
  let days: [DayStat]
  @State private var selected: String?
  var body: some View {
    Chart(days) { d in
      BarMark(x: .value("Day", d.label), y: .value("Minutes", d.minutes))
        .foregroundStyle(d.label == selected ? Color.orange : Color.accentColor)
    }
    .chartXSelection(value: $selected)
    .frame(height: 220)
  }
}

Image(systemName: "heart.fill")
  .symbolEffect(.bounce, value: likes)
  .sensoryFeedback(.success, trigger: likes)
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- State change + animation = motion.
- Use symbol effects and haptics for polish.
- Swift Charts for data, with accessibility built in.

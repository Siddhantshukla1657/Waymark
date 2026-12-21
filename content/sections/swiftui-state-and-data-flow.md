---
id: swiftui-state-and-data-flow
title: State and data flow
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - swiftui-layout
lastReviewed: "2026-12-21"
summary: "State and data flow: @State, @Binding, @Observable, @Environment, @Bindable. In SwiftUI, the UI is a function of state. Choosing the right property wrapper and a single source of truth is the most important skill in the whole framework."
whyItMatters: In SwiftUI, the UI is a function of state. Choosing the right property wrapper and a single source of truth is the most important skill in the whole framework.
whatToLearn:
  - "`@State` for simple view-owned values; `@Binding` to let a child edit parent state"
  - "The Observation framework: `@Observable` classes for shared models (iOS 17+)"
  - Owning an observable with `@State`, passing it down, editing with `@Bindable`
  - "`@Environment` for system values and injecting your own models"
  - Single source of truth; derived values as computed properties
  - "Legacy: `ObservableObject`, `@Published`, `@StateObject`, `@ObservedObject` (to read older codebases)"
howToLearn:
  - mode: read
    guidance: Read Apple's "Managing model data in your app" and "Migrating from ObservableObject to Observable".
  - mode: drill
    guidance: Build a counter, a toggle-controlled detail panel and a form that edits a model; use each property wrapper at least once and justify the choice in a comment.
  - mode: build
    guidance: A shared `@Observable` cart model injected through the environment, updated from a list screen and shown in a toolbar badge.
proofOfSkill: Use `Self._printChanges()` to show that editing one property of your observable only re-evaluates the views that read that property.
commonMistakes:
  - Creating an observable model in a view with `let model = Model()`, so it resets on every redraw
  - Duplicating the same data in two `@State` properties that drift apart
  - Mixing `ObservableObject` and `@Observable` patterns randomly
resources:
  - title: Managing model data in your app
    url: https://developer.apple.com/documentation/swiftui/managing-model-data-in-your-app
    type: read
    free: true
    checkedOn: 2026-12
  - title: Migrating to the Observable macro
    url: https://developer.apple.com/documentation/swiftui/migrating-from-the-observable-object-protocol-to-the-observable-macro
    type: read
    free: true
    checkedOn: 2026-12
  - title: Observation framework
    url: https://developer.apple.com/documentation/observation
    type: read
    free: true
    checkedOn: 2026-12
---

With `@Observable`, SwiftUI tracks which properties each view's `body` actually reads and only updates those views when those properties change. That is finer-grained than the older `@Published` approach.

```swift
@Observable final class Cart {
  var items: [Product] = []
  var total: Decimal { items.reduce(0) { $0 + $1.price } }
  func add(_ p: Product) { items.append(p) }
}

@main struct ShopApp: App {
  @State private var cart = Cart()          // owner
  var body: some Scene {
    WindowGroup { RootView().environment(cart) }
  }
}

struct CartBadge: View {
  @Environment(Cart.self) private var cart  // reader
  var body: some View { Text("\(cart.items.count)") }
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- `@State` owns, `@Binding` lends write access.
- `@Observable` for shared models; inject with `.environment`.
- One source of truth; compute the rest.

---
id: swiftui-views-modifiers-and-composition
title: Views, modifiers and composition
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - swiftui-swift-language-essentials
lastReviewed: "2026-12-21"
summary: "Views, modifiers and composition: View protocol, some View, modifier order, ViewBuilder. Every SwiftUI screen is a tree of small views and modifiers. Understanding how modifiers wrap views and why order matters is the base for every layout and style."
whyItMatters: Every SwiftUI screen is a tree of small views and modifiers. Understanding how modifiers wrap views and why order matters is the base for every layout and style.
whatToLearn:
  - The `View` protocol, `body`, and opaque return types (`some View`)
  - "Built-in views: `Text`, `Image` (SF Symbols), `Label`, `Button`, `Shape`s"
  - Modifiers return new views; why `.padding().background()` differs from `.background().padding()`
  - Extracting subviews and custom `ViewModifier`s
  - "`@ViewBuilder`, conditional views and `ForEach`"
  - SF Symbols rendering modes and variable values
howToLearn:
  - mode: read
    guidance: Read Apple's "Declaring a custom view" and "Configuring views" articles; browse the SF Symbols app.
  - mode: drill
    guidance: Rebuild 5 UI components from Apple's own apps (Weather tile, Settings row, Music mini-player) using only built-in views and modifiers.
  - mode: build
    guidance: A reusable `CardStyle` view modifier and a `StatTile` view used in a small dashboard.
proofOfSkill: Predict, then verify in a preview, what four different modifier orders of `padding`, `background`, `frame` and `border` look like.
commonMistakes:
  - Writing 300-line `body` properties instead of extracting views
  - Using `AnyView` to make types match instead of `@ViewBuilder`
  - Copy-pasting style modifiers rather than creating a `ViewModifier`
resources:
  - title: SwiftUI documentation
    url: https://developer.apple.com/documentation/swiftui
    type: read
    free: true
    checkedOn: 2026-12
  - title: Configuring views
    url: https://developer.apple.com/documentation/swiftui/configuring-views
    type: read
    free: true
    checkedOn: 2026-12
  - title: SF Symbols
    url: https://developer.apple.com/sf-symbols/
    type: read
    free: true
    checkedOn: 2026-12
---

A modifier does not change a view; it wraps it in a new view. `Text("Hi").padding().background(.blue)` paints blue behind the padded area, while reversing the order paints only behind the text. Reading modifier chains as "wrap, then wrap again" makes layout predictable.

```swift
struct CardStyle: ViewModifier {
  func body(content: Content) -> some View {
    content
      .padding()
      .background(.background.secondary, in: .rect(cornerRadius: 16))
  }
}
extension View { func card() -> some View { modifier(CardStyle()) } }

struct StatTile: View {
  let title: String; let value: String; let symbol: String
  var body: some View {
    VStack(alignment: .leading, spacing: 6) {
      Label(title, systemImage: symbol).font(.subheadline).foregroundStyle(.secondary)
      Text(value).font(.title.bold()).contentTransition(.numericText())
    }
    .frame(maxWidth: .infinity, alignment: .leading)
    .card()
  }
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Views are value-type descriptions.
- Modifiers wrap; order matters.
- Extract subviews and modifiers early.

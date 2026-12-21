---
id: swiftui-navigation
title: Navigation
kind: learn
stage: core
baseHours: 8
prerequisites:
  - swiftui-project1-reading-list
lastReviewed: "2026-12-21"
summary: "Navigation: NavigationStack, value-based navigation, TabView, sheets, split views. Navigation defines how users move through your app and how deep links and state restoration work. SwiftUI's value-based navigation makes this programmatic and testable."
whyItMatters: Navigation defines how users move through your app and how deep links and state restoration work. SwiftUI's value-based navigation makes this programmatic and testable.
whatToLearn:
  - "`NavigationStack` with `NavigationLink(value:)` and `.navigationDestination(for:)`"
  - Programmatic navigation with a `NavigationPath` or a typed array path; popping to root
  - "`TabView` with the new `Tab` API, per-tab stacks"
  - Sheets, full-screen covers, inspectors, presentation detents
  - "`NavigationSplitView` for iPad and Mac sidebars"
  - Toolbars, titles, search placement; handling URLs with `.onOpenURL`
howToLearn:
  - mode: read
    guidance: Read Apple's "Migrating to new navigation types" and the `NavigationStack` docs.
  - mode: drill
    guidance: Implement a 3-level drill-down where a button anywhere pops to root, using a router `@Observable` holding the path.
  - mode: build
    guidance: A tab app (Home, Library, Settings) where Library uses `NavigationSplitView` on iPad and a stack on iPhone, plus a sheet with medium/large detents.
proofOfSkill: Open `myapp://book/123` from Safari on the simulator and land on the right detail screen inside the right tab.
commonMistakes:
  - Using deprecated `NavigationView` in new code
  - Putting `navigationDestination` inside lazy containers so it is not registered
  - Passing heavy objects through navigation instead of identifiers
resources:
  - title: Migrating to new navigation types
    url: https://developer.apple.com/documentation/swiftui/migrating-to-new-navigation-types
    type: read
    free: true
    checkedOn: 2026-12
  - title: NavigationStack
    url: https://developer.apple.com/documentation/swiftui/navigationstack
    type: read
    free: true
    checkedOn: 2026-12
  - title: NavigationSplitView
    url: https://developer.apple.com/documentation/swiftui/navigationsplitview
    type: read
    free: true
    checkedOn: 2026-12
---

Value-based navigation separates what you navigate to (a value, like `Book.ID`) from how it is shown (a destination view registered once). Because the path is plain data, you can push, pop, save and restore it in code.

```swift
enum Route: Hashable { case book(Book.ID), author(String) }

@Observable final class Router { var path: [Route] = [] }

struct LibraryRoot: View {
  @State private var router = Router()
  var body: some View {
    NavigationStack(path: $router.path) {
      BookList()
        .navigationDestination(for: Route.self) { route in
          switch route {
          case .book(let id): BookDetail(id: id)
          case .author(let name): AuthorView(name: name)
          }
        }
    }
    .environment(router)
    .onOpenURL { url in if let r = Route(url: url) { router.path = [r] } }
  }
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Navigate with values; register destinations once.
- Keep the path in a model for programmatic control.
- Split views for iPad and Mac.

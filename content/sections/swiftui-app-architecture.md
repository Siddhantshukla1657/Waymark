---
id: swiftui-app-architecture
title: App architecture
kind: learn
stage: core
baseHours: 8
prerequisites:
  - swiftui-persistence-with-swiftdata
lastReviewed: "2026-12-21"
summary: "App architecture: MVVM with Observation, dependency injection, modules, TCA overview. As apps grow, logic stuffed into views becomes untestable. A clear, light architecture keeps features independent and makes testing and teamwork possible."
whyItMatters: As apps grow, logic stuffed into views becomes untestable. A clear, light architecture keeps features independent and makes testing and teamwork possible.
whatToLearn:
  - "Where logic belongs: views for layout, models/view models for behaviour, services for I/O"
  - MVVM with `@Observable` view models; when plain models are enough
  - Dependency injection via initialisers and the environment; protocols for services
  - Splitting features into local Swift packages for faster builds and boundaries
  - Error presentation patterns
  - Overview of The Composable Architecture (TCA) so you can read codebases that use it
howToLearn:
  - mode: read
    guidance: Read Apple's "Food Truck" sample code structure and the TCA README to compare approaches.
  - mode: drill
    guidance: Take Project 1 and move all non-UI logic out of views into a model with unit tests; views should contain no business rules.
  - mode: build
    guidance: A `BookService` protocol with a live implementation and a mock, injected through the environment, used by a view model.
proofOfSkill: You can run the whole app with mock services by changing one line at the app entry point, and your view models have unit tests that do not touch SwiftUI.
commonMistakes:
  - Creating a view model for every tiny view
  - Singletons everywhere, making tests impossible
  - Copying UIKit-era MVC/MVVM patterns that fight SwiftUI's data flow
resources:
  - title: "Food Truck: Building a SwiftUI multiplatform app"
    url: https://developer.apple.com/documentation/swiftui/food_truck_building_a_swiftui_multiplatform_app
    type: read
    free: true
    checkedOn: 2026-12
  - title: The Composable Architecture
    url: https://github.com/pointfreeco/swift-composable-architecture
    type: read
    free: true
    checkedOn: 2026-12
  - title: Organizing code with local packages
    url: https://developer.apple.com/documentation/xcode/organizing-your-code-with-local-packages
    type: read
    free: true
    checkedOn: 2026-12
---

Keep it light: an `@Observable` type that owns state and async actions for a feature, with services passed in through its initialiser. Views read it and call methods; nothing more.

```swift
protocol BookService: Sendable { func search(_ q: String) async throws -> [BookDTO] }

@Observable @MainActor final class SearchModel {
  var query = ""
  private(set) var results: [BookDTO] = []
  private(set) var error: String?
  private let service: BookService
  init(service: BookService) { self.service = service }

  func search() async {
    do { results = try await service.search(query); error = nil }
    catch { self.error = "Couldn't load results." }
  }
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Views lay out; models decide.
- Inject services through protocols.
- Local packages enforce feature boundaries.

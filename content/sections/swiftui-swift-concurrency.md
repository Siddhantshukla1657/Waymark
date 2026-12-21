---
id: swiftui-swift-concurrency
title: Swift concurrency
kind: learn
stage: core
baseHours: 8
prerequisites:
  - swiftui-project2-habit-tracker
lastReviewed: "2026-12-21"
summary: "Swift concurrency: async/await, Task, TaskGroup, actors, MainActor, Sendable, Swift 6. Every network call, database fetch and heavy computation needs concurrency. Swift 6 checks data races at compile time, so understanding actors and `Sendable` is now mandatory, not optional."
whyItMatters: Every network call, database fetch and heavy computation needs concurrency. Swift 6 checks data races at compile time, so understanding actors and `Sendable` is now mandatory, not optional.
whatToLearn:
  - "`async`/`await`, `async let` for parallel work"
  - "`Task`, cancellation, `.task` modifier tied to view lifetime"
  - "`TaskGroup` for dynamic parallelism"
  - Actors for protected mutable state; `@MainActor` for UI state
  - "`Sendable` and Swift 6 strict concurrency; approachable concurrency defaults in recent Xcode"
  - "`AsyncSequence` and `AsyncStream` for event streams"
howToLearn:
  - mode: read
    guidance: Read the Concurrency chapter of The Swift Programming Language and the Swift 6 migration guide on swift.org.
  - mode: drill
    guidance: Fetch 10 URLs sequentially, with `async let`, and with a `TaskGroup`; time each and add cancellation when the view disappears.
  - mode: build
    guidance: An image downloader actor with an in-memory cache that never downloads the same URL twice concurrently.
proofOfSkill: Your project compiles in Swift 6 language mode with complete concurrency checking and zero warnings.
commonMistakes:
  - Using `Task { }` in `onAppear` instead of `.task`, so work is never cancelled
  - Updating UI state off the main actor
  - Marking things `@unchecked Sendable` or `nonisolated(unsafe)` to silence errors
resources:
  - title: "Swift book: Concurrency"
    url: https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Swift 6 migration guide
    url: https://www.swift.org/migration/documentation/migrationguide/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Updating an app to use strict concurrency
    url: https://developer.apple.com/documentation/swift/updating-an-app-to-use-strict-concurrency
    type: read
    free: true
    checkedOn: 2026-12
---

An actor protects its own state: only one task touches it at a time, and callers must `await` to get in. `@MainActor` is the special actor for UI. The compiler uses `Sendable` to prove that values crossing between actors cannot cause data races.

```swift
actor ImageCache {
  private var cache: [URL: UIImage] = [:]
  private var inFlight: [URL: Task<UIImage, Error>] = [:]

  func image(for url: URL) async throws -> UIImage {
    if let img = cache[url] { return img }
    if let task = inFlight[url] { return try await task.value }
    let task = Task {
      let (data, _) = try await URLSession.shared.data(from: url)
      guard let img = UIImage(data: data) else { throw URLError(.cannotDecodeContentData) }
      return img
    }
    inFlight[url] = task
    defer { inFlight[url] = nil }
    let img = try await task.value
    cache[url] = img
    return img
  }
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- `.task` ties async work to view lifetime and cancels it.
- Actors protect mutable state; UI lives on `@MainActor`.
- Aim for Swift 6 mode with no warnings.

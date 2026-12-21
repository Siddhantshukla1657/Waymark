---
id: swiftui-testing
title: Testing
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - swiftui-uikit-interop
  - testing-fundamentals
lastReviewed: "2026-12-21"
summary: "Testing: Swift Testing, XCTest UI tests, testable design. Tests protect your logic through refactors and iOS updates. Swift Testing makes writing them pleasant, and iOS teams expect unit and UI tests in serious code."
whyItMatters: Tests protect your logic through refactors and iOS updates. Swift Testing makes writing them pleasant, and iOS teams expect unit and UI tests in serious code.
whatToLearn:
  - "Swift Testing: `@Test`, `#expect`, `#require`, parameterised tests, suites, tags"
  - Testing async code and actors
  - Mocking with protocols; in-memory SwiftData containers for tests
  - "XCTest UI tests: launching, querying by accessibility identifier, launch arguments for test data"
  - Snapshot testing with a package such as swift-snapshot-testing
  - Code coverage and test plans in Xcode
howToLearn:
  - mode: read
    guidance: Read Apple's Swift Testing documentation and "Recording UI automation" for XCTest UI tests.
  - mode: drill
    guidance: Write 15 Swift Testing tests for Project 2's streak logic, including parameterised tests over many date scenarios.
  - mode: build
    guidance: A UI test that launches the app with a mock data flag, adds a habit, checks it off and verifies the streak label.
proofOfSkill: Test plan runs unit + UI tests in under 2 minutes, coverage of model and view-model code above 70%, and tests run in CI.
commonMistakes:
  - Logic inside views, so it cannot be unit tested
  - UI tests depending on real network or real persisted data
  - Sleeping in tests instead of awaiting or using expectations
resources:
  - title: Swift Testing
    url: https://developer.apple.com/documentation/testing
    type: read
    free: true
    checkedOn: 2026-12
  - title: XCTest
    url: https://developer.apple.com/documentation/xctest
    type: read
    free: true
    checkedOn: 2026-12
  - title: swift-snapshot-testing
    url: https://github.com/pointfreeco/swift-snapshot-testing
    type: read
    free: true
    checkedOn: 2026-12
---

Swift Testing uses macros instead of naming conventions. `#expect` captures the whole expression, so a failure shows the actual values of every part.

```swift
import Testing
@testable import Habits

@Suite struct StreakTests {
  @Test(arguments: [(3, 3), (0, 0), (7, 7)])
  func consecutiveDays(days: Int, expected: Int) {
    let habit = Habit.fixture(completedLast: days)
    #expect(StreakCalculator.current(for: habit, today: .fixedToday) == expected)
  }

  @Test func breaksAfterMissedDay() throws {
    let habit = try #require(Habit.fixture(pattern: "xx_xx"))
    #expect(StreakCalculator.current(for: habit, today: .fixedToday) == 2)
  }
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- `@Test` + `#expect` for unit tests.
- Inject time, data and services for determinism.
- A few UI tests for critical flows.

---
id: swiftui-project1-reading-list
title: Project 1 · Reading List
kind: project
stage: foundations
baseHours: 10
prerequisites:
  - swiftui-lists-forms-and-controls
lastReviewed: "2026-12-21"
summary: A personal bookshelf app with sample data in memory. The aim is to build fluent SwiftUI screens with correct data flow before adding persistence.
whyItMatters: This hands-on project ties together Xcode, previews, device runs, Swift structs, enums, optionals, closures, Views, modifiers, layout, @State, @Binding, @Observable, @Environment into one shippable app.
whatToLearn:
  - Shelves (Reading, Want to read, Finished) as sections in a `List` with search
  - "Add/edit book form: title, author, genre picker, rating stepper, start date, notes, with `@FocusState`"
  - Swipe to move between shelves, delete with confirmation
  - Book detail with cover placeholder, rating stars and progress bar
  - Shared `@Observable` library model injected via environment
  - Dark mode, Dynamic Type and VoiceOver labels on all controls
howToLearn:
  - mode: build
    guidance: Model types and sample data
  - mode: build
    guidance: List and detail screens with previews for each state
  - mode: build
    guidance: Add/edit form and shelf moves
  - mode: build
    guidance: Accessibility, dark mode and device-size pass
proofOfSkill: Runs on a real iPhone, previews exist for empty, full and error-like states, and no force unwraps in the code base.
commonMistakes:
  - Trying to build all stretch goals before the core user flow works end to end
  - Skipping empty, loading, and error states while focusing only on the happy path
  - Leaving platform warnings or layout overflows untested on smaller phone screens
resources:
  - title: Apple SwiftUI Documentation
    url: https://developer.apple.com/documentation/swiftui/
    type: read
    free: true
    checkedOn: 2026-12
  - title: The Swift Programming Language Guide
    url: https://docs.swift.org/swift-book/documentation/the-swift-programming-language/
    type: read
    free: true
    checkedOn: 2026-12
---

A personal bookshelf app with sample data in memory. The aim is to build fluent SwiftUI screens with correct data flow before adding persistence.

What this project exercises:
- Xcode, previews, device runs
- Swift structs, enums, optionals, closures
- Views, modifiers, layout
- @State, @Binding, @Observable, @Environment
- List, Form, search, swipe actions

Stretch ideas once core flows pass:
- Reading goal ring for the year
- Haptic feedback on finishing a book
- iPad layout with a sidebar

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Runs on a real iPhone, previews exist for empty, full and error-like states, and no force unwraps in the code base.

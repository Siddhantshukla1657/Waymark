---
id: swiftui-project2-habit-tracker
title: Project 2 · Habit Tracker
kind: project
stage: core
baseHours: 10
prerequisites:
  - swiftui-app-architecture
lastReviewed: "2026-12-21"
summary: A daily habit app with streaks, reminders and history. It is your first fully persistent SwiftUI app with a scalable structure.
whyItMatters: This hands-on project ties together NavigationStack, TabView, sheets, deep links, SwiftData models, queries, migrations, MVVM with @Observable and injected services, All Phase 1 skills into one shippable app.
whatToLearn:
  - Habits with name, SF Symbol, colour, schedule (daily / specific weekdays) and goal per day
  - Today screen with check-off buttons, streak counters and a completion ring
  - History calendar grid and per-habit detail with stats
  - SwiftData models (`Habit`, `Completion`) with relationships and a migration to v2
  - TabView with value-based navigation and a deep link to a habit
  - Settings with `@AppStorage` (week start, haptics, theme)
howToLearn:
  - mode: build
    guidance: Models and preview container with sample history
  - mode: build
    guidance: Today and history screens
  - mode: build
    guidance: Habit editor and settings
  - mode: build
    guidance: Streak logic with unit tests, migration, accessibility pass
proofOfSkill: Data survives relaunch and a schema migration; streak logic has unit tests including edge cases (timezone change, skipped days); runs on iPhone and iPad.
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

A daily habit app with streaks, reminders and history. It is your first fully persistent SwiftUI app with a scalable structure.

What this project exercises:
- NavigationStack, TabView, sheets, deep links
- SwiftData models, queries, migrations
- MVVM with @Observable and injected services
- All Phase 1 skills

Stretch ideas once core flows pass:
- Local notification reminders (pairs with module 13)
- Charts of completion rate
- Export to CSV with `ShareLink`

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

Finish with a quick manual checklist covering offline behavior, empty states, error handling, dark mode, and accessibility labels so the finished project feels genuinely shippable.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Data survives relaunch and a schema migration; streak logic has unit tests including edge cases (timezone change, skipped days); runs on.

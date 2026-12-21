---
id: swiftui-project4-capstone-study-planner-pro
title: "Project 4 · Capstone: Study Planner Pro"
kind: project
stage: depth
baseHours: 22
prerequisites:
  - swiftui-shipping-to-the-app-store
lastReviewed: "2026-12-21"
summary: "A study planner for students: subjects, tasks, focus sessions and exam countdowns, deeply integrated with iOS. It combines every phase and ends on the App Store or public TestFlight."
whyItMatters: This hands-on project ties together Every module in the four phases, Concurrency, SwiftData + CloudKit, system frameworks, Testing, performance, accessibility, localisation, release into one shippable app.
whatToLearn:
  - Subjects, tasks and exams in SwiftData with iCloud sync via CloudKit
  - Focus timer with a Live Activity and Dynamic Island showing time left
  - Home and Lock Screen widgets (next exam countdown, today's tasks) with interactive check-off
  - 'App Intents: "Start a 25-minute focus session for DevOps" via Siri and Shortcuts'
  - Stats dashboard with Swift Charts (hours per subject per week)
  - Calendar export with EventKit; reminders via notifications
  - iPhone, iPad (split view) and Mac (Designed for iPad or native)
  - StoreKit 2 Pro subscription; English + Hindi; full accessibility; Swift 6 mode; unit + UI tests
howToLearn:
  - mode: build
    guidance: Spec, data model and navigation map
  - mode: build
    guidance: Core CRUD, focus timer and tests
  - mode: build
    guidance: Widgets, Live Activity, App Intents, charts
  - mode: build
    guidance: Accessibility, localisation, performance pass, StoreKit, TestFlight → App Store
proofOfSkill: Live on the App Store or public TestFlight, at least five real testers for a week, zero crashes in Organizer, README with architecture diagram, screenshots and demo video.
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

A study planner for students: subjects, tasks, focus sessions and exam countdowns, deeply integrated with iOS. It combines every phase and ends on the App Store or public TestFlight.

What this project exercises:
- Every module in the four phases
- Concurrency, SwiftData + CloudKit, system frameworks
- Testing, performance, accessibility, localisation, release

Stretch ideas once core flows pass:
- Apple Watch companion with WatchConnectivity
- visionOS window
- On-device summaries with the Foundation Models framework on supported devices

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Live on the App Store or public TestFlight, at least five real testers for a week, zero crashes in Organizer, README with architecture.

---
id: swiftui-project3-weather-dashboard
title: Project 3 · Weather Dashboard
kind: project
stage: core
baseHours: 14
prerequisites:
  - swiftui-animations-graphics-and-charts
lastReviewed: "2026-12-21"
summary: A beautiful weather app using the free Open-Meteo API (no key required). It practises concurrency, typed networking, caching and expressive UI.
whyItMatters: This hands-on project ties together Swift concurrency, actors, TaskGroup, URLSession, Codable, error handling, Animations, symbol effects, Swift Charts, SwiftData and architecture from Phase 2 into one shippable app.
whatToLearn:
  - City search with geocoding, saved cities stored with SwiftData
  - Current conditions with animated SF Symbols and a background gradient that changes with weather
  - Hourly forecast in a horizontal scroll; 7-day forecast with Swift Charts temperature ranges
  - Parallel loading of all saved cities with a `TaskGroup`; pull-to-refresh
  - 'Offline cache: last result shown with "updated X min ago"'
  - Unit toggle (°C/°F) with `@AppStorage`; full VoiceOver support
howToLearn:
  - mode: build
    guidance: API client and decoding tests with saved JSON fixtures
  - mode: build
    guidance: City list and detail views with loading states
  - mode: build
    guidance: Charts, animations and gradients
  - mode: build
    guidance: Caching, offline handling, Swift 6 mode cleanup
proofOfSkill: Swift 6 mode with zero warnings, correct behaviour in airplane mode, and readable on iPhone SE with the largest text size.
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

A beautiful weather app using the free Open-Meteo API (no key required). It practises concurrency, typed networking, caching and expressive UI.

What this project exercises:
- Swift concurrency, actors, TaskGroup
- URLSession, Codable, error handling
- Animations, symbol effects, Swift Charts
- SwiftData and architecture from Phase 2

Stretch ideas once core flows pass:
- Current location with CoreLocation
- Rain alerts via local notifications
- A Home Screen widget (preview of module 13)

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Swift 6 mode with zero warnings, correct behaviour in airplane mode, and readable on iPhone SE with the largest text size.

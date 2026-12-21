---
id: rn-project3-local-events-explorer
title: Project 3 · Local Events Explorer
kind: project
stage: core
baseHours: 14
prerequisites:
  - rn-native-device-apis
lastReviewed: "2026-12-21"
summary: Discover events and places near you, on a list and a map. It joins server state, device APIs and gestures into one fluid app.
whyItMatters: This hands-on project ties together TanStack Query, pagination, optimistic updates, Reanimated and gestures, Location, maps, notifications, permissions, Expo Router deep links, Zustand filters into one shippable app.
whatToLearn:
  - Location-based event feed from a public API (e.g. Ticketmaster Discovery or your own mock API) with infinite scroll
  - Map view with clustered markers; tapping a marker opens a bottom sheet
  - Filters (date, category, distance) stored in Zustand and part of the query key
  - Save events with optimistic mutation; reminders via local notifications
  - Swipeable cards for "interested / skip" built with Reanimated + Gesture Handler
  - Share an event deep link; open directions in maps
howToLearn:
  - mode: build
    guidance: API client with zod schemas and query hooks
  - mode: build
    guidance: List and map views sharing the same query
  - mode: build
    guidance: Gestures, bottom sheet, saved events
  - mode: build
    guidance: Notifications, deep links, offline cache persistence
proofOfSkill: Smooth swipes on a mid-range Android phone, no API key in the repo (use EAS environment variables), and correct behaviour when location is denied.
commonMistakes:
  - Trying to build all stretch goals before the core user flow works end to end
  - Skipping empty, loading, and error states while focusing only on the happy path
  - Leaving platform warnings or layout overflows untested on smaller phone screens
resources:
  - title: Expo Official Documentation
    url: https://docs.expo.dev/
    type: read
    free: true
    checkedOn: 2026-12
  - title: React Native Official Documentation
    url: https://reactnative.dev/docs/getting-started
    type: read
    free: true
    checkedOn: 2026-12
---

Discover events and places near you, on a list and a map. It joins server state, device APIs and gestures into one fluid app.

What this project exercises:
- TanStack Query, pagination, optimistic updates
- Reanimated and gestures
- Location, maps, notifications, permissions
- Expo Router deep links, Zustand filters

Stretch ideas once core flows pass:
- Calendar integration with `expo-calendar`
- Home-screen quick actions
- Web build with Expo Router

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

Finish with a quick manual checklist covering offline behavior, empty states, error handling, dark mode, and accessibility labels so the finished project feels genuinely shippable.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Smooth swipes on a mid-range Android phone, no API key in the repo (use EAS environment variables), and correct behaviour when location is.

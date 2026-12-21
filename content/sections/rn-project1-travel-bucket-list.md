---
id: rn-project1-travel-bucket-list
title: Project 1 · Travel Bucket List
kind: project
stage: foundations
baseHours: 10
prerequisites:
  - rn-theming-design-systems-and-accessibility
lastReviewed: "2026-12-21"
summary: An inspiration app for destinations you want to visit, built from bundled JSON. The focus is clean components, lists, theming and accessibility before any networking or routing complexity.
whyItMatters: This hands-on project ties together TypeScript models and immutable updates, Hooks and custom hooks, Expo setup, Fast Refresh, dev build, Core components, Flexbox, safe areas into one shippable app.
whatToLearn:
  - Home feed of destinations with hero images using `expo-image` and a FlashList
  - Horizontal category chips (Beaches, Mountains, Heritage) filtering the list
  - Detail modal with gallery, best season, budget range and a "visited" toggle (local state)
  - Search with debounce via your custom hook
  - Light/dark themes from tokens, custom font, icon set
  - Full accessibility labelling and large-font support
howToLearn:
  - mode: build
    guidance: Type the data model and write the JSON
  - mode: build
    guidance: Build primitives (Card, Chip, Screen)
  - mode: build
    guidance: Feed, filters, search
  - mode: build
    guidance: Detail modal, theming, accessibility pass
proofOfSkill: Runs smoothly on Android and iOS, no TypeScript errors under `strict`, every screen passes a screen-reader walkthrough.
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

An inspiration app for destinations you want to visit, built from bundled JSON. The focus is clean components, lists, theming and accessibility before any networking or routing complexity.

What this project exercises:
- TypeScript models and immutable updates
- Hooks and custom hooks
- Expo setup, Fast Refresh, dev build
- Core components, Flexbox, safe areas
- Lists and memoisation
- Theming and accessibility

Stretch ideas once core flows pass:
- Shared element-style transition from card to detail
- Randomise "next trip" with a shake gesture
- Tablet two-column layout

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Runs smoothly on Android and iOS, no TypeScript errors under `strict`, every screen passes a screen-reader walkthrough.

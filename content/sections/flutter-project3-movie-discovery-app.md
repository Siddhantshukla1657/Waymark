---
id: flutter-project3-movie-discovery-app
title: Project 3 · Movie Discovery App
kind: project
stage: core
baseHours: 14
prerequisites:
  - flutter-animations-and-custom-ui
lastReviewed: "2026-12-21"
summary: A movie browser backed by the TMDB API with offline cache and favourites. This is your first app with a proper layered architecture and real network edge cases.
whyItMatters: This hands-on project ties together dio + interceptors, freezed models, Repository + DI + feature-first structure, drift cache, Riverpod async state, Animations and custom painting into one shippable app.
whatToLearn:
  - Trending, top-rated and search tabs with infinite scroll
  - Detail screen with cast carousel, trailer link and a `Hero` poster transition
  - Favourites and watchlist stored locally, available offline
  - "Offline-first repository: cached results show instantly, refresh in background"
  - Debounced search with recent searches
  - Shimmer skeletons, error/retry states, animated rating ring with `CustomPainter`
howToLearn:
  - mode: build
    guidance: Set up dev/prod config with the API key passed through `--dart-define`
  - mode: build
    guidance: Build services and repositories with unit tests and fake data
  - mode: build
    guidance: UI screens with AsyncValue states
  - mode: build
    guidance: Caching, favourites, animations, deep links
proofOfSkill: Cold start in airplane mode still shows the last trending list and favourites; the API key is not in the Git repo; every screen handles loading, error and empty.
commonMistakes:
  - Trying to build all stretch goals before the core user flow works end to end
  - Skipping empty, loading, and error states while focusing only on the happy path
  - Leaving platform warnings or layout overflows untested on smaller phone screens
resources:
  - title: Flutter Official Documentation
    url: https://docs.flutter.dev/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Dart Language Tour
    url: https://dart.dev/language
    type: read
    free: true
    checkedOn: 2026-12
---

A movie browser backed by the TMDB API with offline cache and favourites. This is your first app with a proper layered architecture and real network edge cases.

What this project exercises:
- dio + interceptors, freezed models
- Repository + DI + feature-first structure
- drift cache, Riverpod async state
- Animations and custom painting
- Navigation with deep links /movie/:id

Stretch ideas once core flows pass:
- "Where to watch" by region
- Share a movie deep link
- Tablet two-pane layout

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Cold start in airplane mode still shows the last trending list and favourites; the API key is not in the Git repo; every screen handles.

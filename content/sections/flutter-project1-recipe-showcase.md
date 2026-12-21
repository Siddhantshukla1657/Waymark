---
id: flutter-project1-recipe-showcase
title: Project 1 · Recipe Showcase
kind: project
stage: foundations
baseHours: 10
prerequisites:
  - flutter-theming-material-3-assets-and-accessibility-basics
lastReviewed: "2026-12-21"
summary: "A polished, offline recipe browser using bundled JSON data. The goal is pure UI craft: layout, theming, widget composition and basic async loading of a local asset."
whyItMatters: This hands-on project ties together Setup & CLI, Dart classes, null safety, collections, Futures (asset loading), Stateless/Stateful widgets, keys into one shippable app.
whatToLearn:
  - Home screen with a collapsing `SliverAppBar`, category chips and a responsive recipe grid
  - "Recipe detail screen: hero image, ingredients list with checkboxes (local `setState`), numbered steps"
  - Recipes loaded from `assets/recipes.json` with `rootBundle.loadString` and parsed into Dart model classes
  - Search bar that filters the in-memory list
  - Light/dark theme from a seed colour, custom font, app icon
  - Empty state and a loading indicator while the asset loads
howToLearn:
  - mode: build
    guidance: Design 3 screens on paper first, then write the `Recipe` model with `fromJson`
  - mode: build
    guidance: Build the grid and detail screen with hardcoded data
  - mode: build
    guidance: Swap to the JSON asset, add search and chips
  - mode: build
    guidance: Theme, icons, accessibility pass, test on a small phone and a tablet
proofOfSkill: Runs on a 5-inch phone and a tablet without overflow, works fully offline, passes a TalkBack/VoiceOver walkthrough, and has zero analyzer warnings.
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

A polished, offline recipe browser using bundled JSON data. The goal is pure UI craft: layout, theming, widget composition and basic async loading of a local asset.

What this project exercises:
- Setup & CLI
- Dart classes, null safety, collections
- Futures (asset loading)
- Stateless/Stateful widgets, keys
- Layout, slivers, responsive grid
- Theming, assets, semantics

Stretch ideas once core flows pass:
- Add a "cooking mode" that keeps the screen on and shows one step at a time
- Scale ingredient quantities by servings
- Add a simple `Hero` transition from card to detail

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Runs on a 5-inch phone and a tablet without overflow, works fully offline, passes a TalkBack/VoiceOver walkthrough, and has zero analyzer.

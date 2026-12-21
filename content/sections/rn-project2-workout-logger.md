---
id: rn-project2-workout-logger
title: Project 2 · Workout Logger
kind: project
stage: core
baseHours: 10
prerequisites:
  - rn-on-device-storage
lastReviewed: "2026-12-21"
summary: "A gym and home workout tracker: create routines, log sets and see progress. It is a realistic multi-screen app where all data is user-created and stored on device."
whyItMatters: This hands-on project ties together Forms, keyboard handling, Expo Router tabs, stacks, modals, deep links, Zustand + persist, SQLite/Drizzle + migrations, SecureStore into one shippable app.
whatToLearn:
  - "Tabs: Today, Routines, History, Settings (Expo Router groups and nested stacks)"
  - Routine builder form with exercises, sets, reps and rest time (react-hook-form + zod)
  - Live workout screen with a rest timer and set checkboxes
  - History stored in SQLite via Drizzle, with personal-best detection
  - Settings (units, theme, rest default) in a persisted Zustand store
  - Deep link `myapp://routine/:id` to start a routine
howToLearn:
  - mode: build
    guidance: Schema and migrations first, with seed data
  - mode: build
    guidance: Navigation skeleton and stores
  - mode: build
    guidance: Routine builder and live workout flow
  - mode: build
    guidance: History, PB detection, settings, accessibility pass
proofOfSkill: Works fully offline; force-quitting during a workout restores the session; a v2 migration ships without data loss.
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

A gym and home workout tracker: create routines, log sets and see progress. It is a realistic multi-screen app where all data is user-created and stored on device.

What this project exercises:
- Forms, keyboard handling
- Expo Router tabs, stacks, modals, deep links
- Zustand + persist
- SQLite/Drizzle + migrations, SecureStore
- All Phase 1 skills

Stretch ideas once core flows pass:
- Progress charts with `victory-native` or Skia
- Export history to CSV and share
- Keep-awake during workouts

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Works fully offline; force-quitting during a workout restores the session; a v2 migration ships without data loss.

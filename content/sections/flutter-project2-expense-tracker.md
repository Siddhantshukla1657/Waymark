---
id: flutter-project2-expense-tracker
title: Project 2 · Expense Tracker
kind: project
stage: core
baseHours: 10
prerequisites:
  - flutter-local-persistence
lastReviewed: "2026-12-21"
summary: A personal finance tracker that works fully offline. It is the first app where data is created by the user, shared across screens and persisted, which is the shape of most real apps.
whyItMatters: This hands-on project ties together Forms & validation, go_router, ShellRoute, deep link to /expense/:id, Riverpod notifiers and AsyncValue, drift + migrations, shared_preferences into one shippable app.
whatToLearn:
  - Add/edit/delete expenses with a validated form (amount, category, date picker, note)
  - "Bottom navigation: Transactions, Insights, Settings, with go_router and per-tab stacks"
  - Monthly summary with a pie chart by category and a bar chart by day (`fl_chart`)
  - Filters by month and category; swipe-to-delete with undo SnackBar
  - Data in drift; theme, currency and default category in shared_preferences
  - Budget limit per category with a warning banner when exceeded
howToLearn:
  - mode: build
    guidance: Data model and drift tables first, with seed data
  - mode: build
    guidance: Riverpod providers for expenses, filters and computed totals
  - mode: build
    guidance: Screens and navigation
  - mode: build
    guidance: Charts, budgets, polish, then a v2 migration adding a "tags" column
proofOfSkill: "Kill the app mid-session and reopen: everything is there. Totals in charts match a manual SQL query. Rotation and font scaling do not break any screen."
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

A personal finance tracker that works fully offline. It is the first app where data is created by the user, shared across screens and persisted, which is the shape of most real apps.

What this project exercises:
- Forms & validation
- go_router, ShellRoute, deep link to /expense/:id
- Riverpod notifiers and AsyncValue
- drift + migrations, shared_preferences
- Everything from Phase 1

Stretch ideas once core flows pass:
- CSV export via `share_plus`
- Recurring expenses
- Biometric lock with `local_auth`

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify Kill the app mid-session and reopen: everything is there. Totals in charts match a manual SQL query. Rotation and font scaling do not.

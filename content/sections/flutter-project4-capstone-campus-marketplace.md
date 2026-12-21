---
id: flutter-project4-capstone-campus-marketplace
title: "Project 4 · Capstone: Campus Marketplace"
kind: project
stage: depth
baseHours: 22
prerequisites:
  - flutter-internationalisation-release-and-ci-cd
lastReviewed: "2026-12-21"
summary: "A buy/sell/swap app for students on one campus. It combines everything: auth, real-time data, images, chat, push notifications, native features, tests, localisation and a store release."
whyItMatters: This hands-on project ties together Every module in all four phases, Firebase Auth, Firestore, Storage, FCM, Architecture, DI, testing, performance, release into one shippable app.
whatToLearn:
  - College email sign-up plus Google sign-in; profile with photo
  - Create listings with up to 5 photos (camera or gallery, compressed before upload to Storage)
  - Feed with category filters, search and pagination; saved items offline
  - 1:1 chat per listing with real-time Firestore messages and read receipts
  - Push notifications for new messages and price drops (FCM)
  - Report/block users; Firestore Security Rules tested in the emulator
  - English + Hindi, dark mode, accessibility pass, Crashlytics
  - CI on GitHub Actions, released to Play internal testing or TestFlight
howToLearn:
  - mode: build
    guidance: Write a one-page spec and Firestore schema + rules first
  - mode: build
    guidance: Auth, profile and listing CRUD with tests
  - mode: build
    guidance: Feed, search, chat, notifications
  - mode: build
    guidance: Native polish (camera, permissions), l10n, performance pass, CI, store release
proofOfSkill: At least five real users can sign up, post and chat from store-installed builds; crash-free sessions above 99% in Crashlytics over a week; README with architecture diagram and screenshots.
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

A buy/sell/swap app for students on one campus. It combines everything: auth, real-time data, images, chat, push notifications, native features, tests, localisation and a store release.

What this project exercises:
- Every module in all four phases
- Firebase Auth, Firestore, Storage, FCM
- Architecture, DI, testing, performance, release

Stretch ideas once core flows pass:
- Admin moderation panel with Flutter web
- Cloud Functions for notifications and image thumbnails
- A home-screen widget showing new listings

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify At least five real users can sign up, post and chat from store-installed builds; crash-free sessions above 99% in Crashlytics over a week;.

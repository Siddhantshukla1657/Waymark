---
id: rn-project4-capstone-real-time-community-app
title: "Project 4 · Capstone: Real-time Community App"
kind: project
stage: depth
baseHours: 22
prerequisites:
  - rn-shipping-with-eas
lastReviewed: "2026-12-21"
summary: "A community app for a college club or interest group: posts, events and real-time chat. It brings every phase together and ends in production on both platforms."
whyItMatters: This hands-on project ties together Every module across the four phases, Backend security (RLS/rules), realtime, storage, Native modules, testing, performance, release into one shippable app.
whatToLearn:
  - Auth with email OTP, Google and Sign in with Apple; onboarding and profiles
  - Feed of posts with images (upload to storage with progress), likes and comments with optimistic updates
  - Real-time group chat with typing indicators and unread counts (Supabase Realtime or Firestore)
  - Events with RSVP, calendar add and reminders; push notifications for mentions and new events
  - Offline cache of feed and chat history; retry queue for failed sends
  - One custom native module (e.g. haptic patterns or a native share sheet extension)
  - Jest + RNTL tests, two Maestro flows, Sentry, CI, EAS Update channel
howToLearn:
  - mode: build
    guidance: Spec, schema and security policies first
  - mode: build
    guidance: Auth, profiles, feed with tests
  - mode: build
    guidance: Chat, events, notifications, offline
  - mode: build
    guidance: Native module, performance pass, CI, store releases
proofOfSkill: At least five real users on store-installed builds for a week, crash-free rate above 99% in Sentry, and a README with architecture diagram, screenshots and a demo video.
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

A community app for a college club or interest group: posts, events and real-time chat. It brings every phase together and ends in production on both platforms.

What this project exercises:
- Every module across the four phases
- Backend security (RLS/rules), realtime, storage
- Native modules, testing, performance, release

Stretch ideas once core flows pass:
- Web version from the same Expo Router codebase
- Moderation tools and reporting
- In-app purchases for club memberships with RevenueCat

Start by getting a minimal vertical slice running on an emulator or device before polishing visuals. Keep commits small so you can verify each feature independently as you build.

When you hit a layout or state bug, reproduce it with minimal sample data first, fix the root cause rather than layering workarounds, and re-test on both small and large screens.

### Recap
- Ship the core working flow first before starting stretch goals.
- Verify At least five real users on store-installed builds for a week, crash-free rate above 99% in Sentry, and a README with architecture.

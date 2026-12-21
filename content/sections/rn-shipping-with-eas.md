---
id: rn-shipping-with-eas
title: Shipping with EAS
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - rn-performance-and-debugging
lastReviewed: "2026-12-21"
summary: "Shipping with EAS: Builds, submit, OTA updates, env vars, monitoring. Expo Application Services handle signing, cloud builds, store submission and over-the-air updates, so a student can ship to both stores without owning a Mac for every step."
whyItMatters: Expo Application Services handle signing, cloud builds, store submission and over-the-air updates, so a student can ship to both stores without owning a Mac for every step.
whatToLearn:
  - "`eas.json` build profiles (development, preview, production)"
  - "Credentials: Android keystore and iOS certificates managed by EAS"
  - EAS Submit to Play Console and App Store Connect; TestFlight and internal testing tracks
  - EAS Update for over-the-air JS updates, channels, runtime versions and rollbacks
  - Environment variables and secrets with EAS environment variables
  - Crash and error monitoring with Sentry; store listing, privacy policy, data safety form
howToLearn:
  - mode: read
    guidance: Read the EAS Build, EAS Submit and EAS Update introductions.
  - mode: drill
    guidance: Create a preview build, install it on two phones via a link, push an OTA update that changes a text label, and roll it back.
  - mode: build
    guidance: A GitHub Actions workflow that runs tests and triggers an EAS production build on version tags.
proofOfSkill: Your app is available through Play internal testing or TestFlight, and you have shipped at least one OTA fix to it.
commonMistakes:
  - Shipping a native-code change as an OTA update, crashing old binaries (runtime versions prevent this)
  - Secrets committed to `app.json`
  - No crash reporting, so you learn about bugs from reviews
resources:
  - title: EAS Build
    url: https://docs.expo.dev/build/introduction/
    type: read
    free: true
    checkedOn: 2026-12
  - title: EAS Update
    url: https://docs.expo.dev/eas-update/introduction/
    type: read
    free: true
    checkedOn: 2026-12
  - title: EAS Submit
    url: https://docs.expo.dev/submit/introduction/
    type: read
    free: true
    checkedOn: 2026-12
---

An OTA update replaces only the JS bundle and assets. Native code changes still need a new store build. Runtime versions make sure an update only reaches binaries that can run it.

```tsx
npm i -g eas-cli && eas login
eas build:configure
eas build --profile preview --platform android   # installable APK link
eas build --profile production --platform all
eas submit --platform ios --latest
eas update --channel production --message "Fix typo on paywall"
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Build profiles per environment.
- OTA for JS fixes, store builds for native changes.
- Monitoring from day one.

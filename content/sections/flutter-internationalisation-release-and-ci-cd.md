---
id: flutter-internationalisation-release-and-ci-cd
title: Internationalisation, release and CI/CD
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - flutter-platform-integration-and-native-code
lastReviewed: "2026-12-21"
summary: "Internationalisation, release and CI/CD: gen-l10n, flavors, signing, stores, automation. Shipping is a skill in itself. Signing keys, store listings, versioning and automated builds are where many student projects stop; getting past this step makes your work real and verifiable."
whyItMatters: Shipping is a skill in itself. Signing keys, store listings, versioning and automated builds are where many student projects stop; getting past this step makes your work real and verifiable.
whatToLearn:
  - Localisation with `flutter_localizations` and ARB files via gen-l10n; plurals, dates and RTL layouts
  - Flavors / build variants for dev, staging and prod
  - "Android: app signing, `flutter build appbundle`, Play Console internal testing, target API level requirements"
  - "iOS: certificates, provisioning, `flutter build ipa`, TestFlight, App Store Connect, privacy nutrition labels"
  - "CI/CD with GitHub Actions or Codemagic: analyze, test, build, upload"
  - Crash reporting (Crashlytics or Sentry), versioning and release notes
howToLearn:
  - mode: read
    guidance: Read the Flutter internationalisation guide and both deployment guides (Android and iOS).
  - mode: drill
    guidance: Add Hindi and Marathi to Project 2, including a plural string and a localised date.
  - mode: build
    guidance: A GitHub Actions workflow that runs `flutter analyze` and tests on every PR and builds a signed release AAB on tags.
proofOfSkill: One app of yours is live on Google Play internal or closed testing (or TestFlight), installed from the store link on a phone other than your own.
commonMistakes:
  - Losing the Android upload keystore or committing it to Git
  - Hardcoded strings that make translation a rewrite
  - Bumping the version name but not the build number, so the store rejects the upload
resources:
  - title: Internationalizing Flutter apps
    url: https://docs.flutter.dev/ui/accessibility-and-internationalization/internationalization
    type: read
    free: true
    checkedOn: 2026-12
  - title: Build and release an Android app
    url: https://docs.flutter.dev/deployment/android
    type: read
    free: true
    checkedOn: 2026-12
  - title: Build and release an iOS app
    url: https://docs.flutter.dev/deployment/ios
    type: read
    free: true
    checkedOn: 2026-12
---

gen-l10n turns ARB files into a typed `AppLocalizations` class, so a missing translation key is a compile error, not a runtime surprise.

```dart
# .github/workflows/ci.yml
name: ci
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with: { channel: stable, cache: true }
      - run: flutter pub get
      - run: flutter analyze
      - run: flutter test --coverage
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- ARB + gen-l10n gives typed translations.
- Back up signing keys outside the repo.
- Automate analyze → test → build in CI.

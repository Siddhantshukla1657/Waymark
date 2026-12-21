---
id: flutter-platform-integration-and-native-code
title: Platform integration and native code
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - flutter-performance-and-devtools
lastReviewed: "2026-12-21"
summary: "Platform integration and native code: Plugins, permissions, platform channels, Pigeon, FFI. Sooner or later you need something no package covers: a vendor SDK, a sensor, a system API. Knowing how Flutter talks to Kotlin and Swift makes you the person who can unblock the team."
whyItMatters: "Sooner or later you need something no package covers: a vendor SDK, a sensor, a system API. Knowing how Flutter talks to Kotlin and Swift makes you the person who can unblock the team."
whatToLearn:
  - "Using plugins: camera, image_picker, geolocator, permission_handler, local_auth"
  - Runtime permissions on Android and iOS, Info.plist and AndroidManifest entries
  - "Platform channels: `MethodChannel`, `EventChannel`, threading rules"
  - Pigeon for type-safe generated channel code
  - Writing a small federated plugin
  - Dart FFI for C libraries; embedding native views with platform views
howToLearn:
  - mode: read
    guidance: Read "Writing custom platform-specific code" and the Pigeon package README.
  - mode: drill
    guidance: Call a native API (battery level) via `MethodChannel` on Android and iOS, then rewrite it with Pigeon.
  - mode: build
    guidance: A plugin that streams the device's step count (Android sensor / iOS CoreMotion) to Dart through an `EventChannel`.
proofOfSkill: Your native call works on both platforms, handles "permission denied" gracefully, and has a Dart-side fake used in widget tests.
commonMistakes:
  - Forgetting usage descriptions in Info.plist, causing an instant crash or App Store rejection
  - Calling channel methods from background threads on the native side
  - Asking for every permission at launch instead of in context
resources:
  - title: Writing custom platform-specific code
    url: https://docs.flutter.dev/platform-integration/platform-channels
    type: read
    free: true
    checkedOn: 2026-12
  - title: Pigeon package
    url: https://pub.dev/packages/pigeon
    type: read
    free: true
    checkedOn: 2026-12
  - title: Developing packages and plugins
    url: https://docs.flutter.dev/packages-and-plugins/developing-packages
    type: read
    free: true
    checkedOn: 2026-12
---

A platform channel sends messages between Dart and the host platform asynchronously. Pigeon generates the boilerplate on both sides from one Dart interface definition, removing string-typed method names and manual casting.

```dart
// pigeons/battery.dart
@HostApi()
abstract class BatteryApi {
  int getBatteryLevel();
}
// dart run pigeon --input pigeons/battery.dart
// Implement BatteryApi in Kotlin and Swift, then in Dart:
final level = await BatteryApi().getBatteryLevel();
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Prefer a well-maintained plugin; write native code when none fits.
- Pigeon > hand-written MethodChannels for type safety.
- Request permissions in context and handle denial.

---
id: flutter-environment-tooling-and-the-flutter-cli
title: Environment, tooling and the Flutter CLI
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - networking-and-dns
lastReviewed: "2026-12-21"
summary: "Environment, tooling and the Flutter CLI: SDK, emulators, hot reload, pubspec. Every hour lost to a broken SDK path, a missing Android licence or a stuck emulator is an hour not spent building. A clean setup and knowing the CLI make every later topic faster."
whyItMatters: Every hour lost to a broken SDK path, a missing Android licence or a stuck emulator is an hour not spent building. A clean setup and knowing the CLI make every later topic faster.
whatToLearn:
  - Installing the Flutter SDK, adding it to `PATH` and reading `flutter doctor -v` output line by line
  - Android Studio SDK manager, an Android emulator (AVD), and on macOS Xcode plus the iOS Simulator
  - "Project anatomy: `lib/`, `pubspec.yaml`, `android/`, `ios/`, `test/`, and what you may and may not edit"
  - Hot reload vs hot restart vs full rebuild, and when each one is needed
  - Adding packages from pub.dev with `flutter pub add`, version constraints and `pubspec.lock`
  - VS Code or Android Studio Flutter extensions, the analyzer and `dart format` / `dart fix`
howToLearn:
  - mode: read
    guidance: Follow the official install guide for your OS end to end, then read the "Hot reload" page so you know exactly what state survives a reload.
  - mode: drill
    guidance: "Create, run and delete three throwaway apps from the terminal only: `flutter create`, `flutter run -d` on two different devices, `flutter clean`."
  - mode: build
    guidance: Change the counter template so the button decrements, the colour comes from a seed colour, and the title shows your name. Use hot reload for every change.
proofOfSkill: "`flutter doctor` shows no errors for at least one mobile platform, and you can explain from memory why changing `main()` or a global initializer needs a hot restart instead of a hot reload."
commonMistakes:
  - Installing the SDK inside a folder that needs admin rights or contains spaces, then fighting permission errors
  - Editing generated files under `android/` or `ios/` without understanding them, then being unable to rebuild
  - Using caret versions blindly and never committing `pubspec.lock` for an app, so builds differ between machines
resources:
  - title: "Flutter docs: Get started / Install"
    url: https://docs.flutter.dev/get-started/install
    type: read
    free: true
    checkedOn: 2026-12
  - title: Hot reload explained
    url: https://docs.flutter.dev/tools/hot-reload
    type: read
    free: true
    checkedOn: 2026-12
  - title: Dart package dependencies (pubspec)
    url: https://dart.dev/tools/pub/dependencies
    type: read
    free: true
    checkedOn: 2026-12
---

The `flutter` command is a front end for everything: creating projects, fetching packages, running on a device, building release binaries and running tests. `flutter doctor` checks each toolchain (Android SDK, Xcode, Chrome, connected devices) and tells you exactly what is missing.

Hot reload injects changed Dart code into the running VM and rebuilds the widget tree while *keeping state*. That is why it is fast, and also why changes to `main()`, static fields or `initState` logic do not show until a hot restart, which resets state.

```dart
flutter doctor -v            # check toolchains
flutter create --org com.shubh my_app
cd my_app && flutter devices
flutter run -d emulator-5554   # r = hot reload, R = hot restart
flutter pub add http
flutter analyze && dart format .
```

Treat `pubspec.yaml` as your app manifest: name, version (`1.0.0+1` means version name + build number), SDK constraint, dependencies and assets.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

### Recap
- `flutter doctor` is the first command whenever anything toolchain-related breaks.
- Hot reload keeps state; hot restart resets it; native changes need a full rebuild.
- Packages come from pub.dev and are pinned by `pubspec.lock`.

---
id: rn-native-modules-and-the-new-architecture
title: Native modules and the New Architecture
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - rn-authentication-and-backend
lastReviewed: "2026-12-21"
summary: "Native modules and the New Architecture: Expo Modules API, Turbo Modules, Fabric, config plugins. When no library exists, you write native code. Being able to add a Swift/Kotlin module and wire it into JS is what separates senior React Native developers."
whyItMatters: When no library exists, you write native code. Being able to add a Swift/Kotlin module and wire it into JS is what separates senior React Native developers.
whatToLearn:
  - "Continuous Native Generation: `npx expo prebuild`, why `android/` and `ios/` can be generated"
  - Writing config plugins to modify native projects
  - "Expo Modules API: modules in Swift and Kotlin with functions, events and native views"
  - Turbo Modules and Codegen specs; Fabric native components
  - JSI basics and when synchronous native calls matter
  - Reading native crash logs in Xcode and Logcat
howToLearn:
  - mode: read
    guidance: Read the Expo Modules API "Get started" and the RN "Turbo Native Modules" guide.
  - mode: drill
    guidance: Create a local Expo module that returns the device's battery saver state, in both Swift and Kotlin.
  - mode: build
    guidance: A native view module that wraps a platform blur view or a native date picker and exposes props and events to JS.
proofOfSkill: Your module builds via EAS for both platforms, has TypeScript types, and a JS-side mock used in Jest tests.
commonMistakes:
  - Committing generated native folders and then also using prebuild, so changes get overwritten
  - Blocking the main thread in native code
  - Ignoring library New Architecture compatibility
resources:
  - title: "Expo Modules API: Overview"
    url: https://docs.expo.dev/modules/overview/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Turbo Native Modules
    url: https://reactnative.dev/docs/turbo-native-modules-introduction
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Expo: Continuous Native Generation"
    url: https://docs.expo.dev/workflow/continuous-native-generation/
    type: read
    free: true
    checkedOn: 2026-12
---

The Expo Modules API lets you write native modules in Swift and Kotlin with a small DSL. It generates the JSI glue, so your function is callable from JS like any import.

```tsx
// ios/BatteryModule.swift
import ExpoModulesCore
public class BatteryModule: Module {
  public func definition() -> ModuleDefinition {
    Name("Battery")
    Function("isLowPower") { ProcessInfo.processInfo.isLowPowerModeEnabled }
  }
}
// index.ts
import { requireNativeModule } from 'expo-modules-core';
export const Battery = requireNativeModule<{ isLowPower(): boolean }>('Battery');
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Generate native projects; customise with config plugins.
- Expo Modules API is the fastest path to Swift/Kotlin modules.
- New Architecture = Fabric + Turbo Modules + JSI.

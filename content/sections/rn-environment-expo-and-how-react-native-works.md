---
id: rn-environment-expo-and-how-react-native-works
title: Environment, Expo and how React Native works
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - react-components-and-state
lastReviewed: "2026-12-21"
summary: "Environment, Expo and how React Native works: Expo, dev builds, Metro, the New Architecture. Knowing what runs where (JS thread, UI thread, native modules) explains performance problems and build errors. Expo is now the officially recommended way to start a React Native app."
whyItMatters: Knowing what runs where (JS thread, UI thread, native modules) explains performance problems and build errors. Expo is now the officially recommended way to start a React Native app.
whatToLearn:
  - Creating a project with `npx create-expo-app`; project structure and `app.json`/`app.config.ts`
  - Expo Go vs development builds (`expo-dev-client`) and when you need the latter
  - Metro bundler, Fast Refresh, the dev menu, React Native DevTools
  - Android Studio emulator and Xcode simulator setup
  - "How RN renders: JS → React reconciler → Fabric → native views; JSI and Turbo Modules replace the old bridge"
  - Hermes JavaScript engine
howToLearn:
  - mode: read
    guidance: Read the React Native "Get started" (which points to Expo) and the Expo "Create a project" guide; then the New Architecture overview.
  - mode: drill
    guidance: Create an Expo app, run it on a physical phone with Expo Go, then create a development build and run it on an emulator.
  - mode: build
    guidance: A "device info" screen using `expo-device` and `expo-constants` showing OS, model, app version and whether it is a dev build.
proofOfSkill: Draw from memory a diagram of how a button press travels from native to your JS handler and back to an updated native view, naming the JS thread, UI thread and Fabric.
commonMistakes:
  - Staying in Expo Go and hitting a wall when a library needs custom native code
  - Ejecting to bare React Native too early instead of using config plugins
  - Mismatched library versions; use `npx expo install` to get SDK-compatible versions
resources:
  - title: "React Native: Get started"
    url: https://reactnative.dev/docs/environment-setup
    type: read
    free: true
    checkedOn: 2026-12
  - title: Expo documentation
    url: https://docs.expo.dev
    type: read
    free: true
    checkedOn: 2026-12
  - title: About the New Architecture
    url: https://reactnative.dev/architecture/landing-page
    type: read
    free: true
    checkedOn: 2026-12
---

Your TypeScript is bundled by Metro and runs on Hermes in a JavaScript thread. React computes what changed; Fabric (the renderer) creates and updates real `UIView`/`android.view.View` objects on the UI thread. Through JSI, JS can hold references to C++ objects and call native functions synchronously.

```tsx
npx create-expo-app@latest my-app
cd my-app
npx expo start            # scan QR with Expo Go
npx expo install expo-dev-client
npx expo run:android      # local development build
npx expo install expo-device expo-constants  # SDK-matched versions
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Start with Expo; use development builds when you need native code.
- JS thread runs logic; UI thread renders native views.
- `npx expo install` keeps library versions compatible.

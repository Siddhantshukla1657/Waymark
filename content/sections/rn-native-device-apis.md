---
id: rn-native-device-apis
title: Native device APIs
kind: learn
stage: core
baseHours: 8
prerequisites:
  - rn-animations-and-gestures
lastReviewed: "2026-12-21"
summary: "Native device APIs: Camera, location, images, notifications, permissions. Using the camera, location, contacts and notifications is what makes a mobile app more than a website. Permission handling is also a common source of store rejections."
whyItMatters: Using the camera, location, contacts and notifications is what makes a mobile app more than a website. Permission handling is also a common source of store rejections.
whatToLearn:
  - Permissions model on Android and iOS; Expo permission hooks; asking in context
  - "`expo-image-picker` and `expo-camera` (photos, barcode scanning)"
  - "`expo-location`: foreground, background, geofencing; maps with `react-native-maps`"
  - "`expo-notifications`: local notifications, push tokens, channels on Android"
  - Haptics, sharing, clipboard, linking to settings
  - Config plugins to set Info.plist usage strings and Android permissions
howToLearn:
  - mode: read
    guidance: Read the Expo guides for permissions, ImagePicker, Location and Push notifications setup.
  - mode: drill
    guidance: "One screen per API: pick and crop a photo, scan a QR code, show your location on a map, schedule a local notification in 10 seconds."
  - mode: build
    guidance: 'A "nearby places" screen: request location, show a map with markers, open directions in Google/Apple Maps.'
proofOfSkill: 'Deny a permission, then grant it from system settings: your app explains why it needs it, offers a "Open settings" button, and recovers without restart.'
commonMistakes:
  - Asking for all permissions on launch
  - Missing usage descriptions causing App Store rejection
  - Assuming background location works like foreground (it needs extra config and justification)
resources:
  - title: "Expo: Permissions"
    url: https://docs.expo.dev/guides/permissions/
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Expo: Push notifications overview"
    url: https://docs.expo.dev/push-notifications/overview/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Expo Location
    url: https://docs.expo.dev/versions/latest/sdk/location/
    type: read
    free: true
    checkedOn: 2026-12
---

Expo SDK modules wrap native APIs with a consistent JS interface and a config plugin that writes the right native permission entries at build time, so you do not hand-edit Info.plist or AndroidManifest.

```tsx
// app.json
{ "expo": { "plugins": [
  ["expo-location", { "locationWhenInUsePermission": "Show places near you." }],
  ["expo-image-picker", { "photosPermission": "Attach photos to your listing." }]
] } }

const [status, request] = Location.useForegroundPermissions();
if (!status?.granted) return <AskPermission onAsk={request} canAskAgain={status?.canAskAgain} />;
const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Ask in context and explain why.
- Config plugins set native permission strings.
- Handle denied and "never ask again" states.

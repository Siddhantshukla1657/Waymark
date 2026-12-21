---
id: rn-navigation-with-expo-router
title: Navigation with Expo Router
kind: learn
stage: core
baseHours: 8
prerequisites:
  - rn-forms-input-and-keyboard-handling
lastReviewed: "2026-12-21"
summary: "Navigation with Expo Router: Stacks, tabs, modals, dynamic routes, deep links. Navigation is the skeleton of the app. Expo Router gives you file-based routes with deep linking and typed URLs built in, on top of React Navigation."
whyItMatters: Navigation is the skeleton of the app. Expo Router gives you file-based routes with deep linking and typed URLs built in, on top of React Navigation.
whatToLearn:
  - "File-based routing: `app/` directory, `_layout.tsx`, `index.tsx`"
  - Stack, Tabs and modal presentations; nested layouts
  - Dynamic routes `[id].tsx`, `useLocalSearchParams`, typed routes
  - "`Link`, `router.push`/`replace`/`back`"
  - Route groups `(auth)`/`(tabs)` and protected routes / redirects
  - Deep links and universal/app links via the `scheme` in app config
howToLearn:
  - mode: read
    guidance: Read the Expo Router introduction, "Core concepts" and "Authentication" guides. Skim React Navigation docs to understand what sits underneath.
  - mode: drill
    guidance: Build an app skeleton with tabs (Home, Explore, Profile), a stack inside Home, a modal and a dynamic detail route in under an hour.
  - mode: build
    guidance: "Auth-gated navigation: unauthenticated users only see `(auth)` screens; after login they land in `(tabs)`; logout resets the stack."
proofOfSkill: '`npx uri-scheme open "myapp://product/42" --android` (or `xcrun simctl openurl`) opens the right screen with a working back stack.'
commonMistakes:
  - Passing whole objects as params instead of IDs
  - Using `push` after login so users can go "back" to the login screen
  - Putting heavy data loading in layouts so every child screen waits
resources:
  - title: Expo Router introduction
    url: https://docs.expo.dev/router/introduction/
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Expo Router: Authentication"
    url: https://docs.expo.dev/router/advanced/authentication/
    type: read
    free: true
    checkedOn: 2026-12
  - title: React Navigation docs
    url: https://reactnavigation.org/docs/getting-started
    type: read
    free: true
    checkedOn: 2026-12
---

In Expo Router, the file path is the URL. `app/(tabs)/_layout.tsx` defines a tab navigator; `app/product/[id].tsx` handles `/product/42`. Because every screen has a URL, deep links, notifications and the web version all work the same way.

```tsx
// app/_layout.tsx
export default function Root() {
  const { session } = useAuth();
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="product/[id]" options={{ headerShown: true }} />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
// app/product/[id].tsx
const { id } = useLocalSearchParams<{ id: string }>();
```

`Stack.Protected` is available in recent Expo Router versions; in older ones, use a `Redirect` in the group layout.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- File path = route = deep link.
- Route groups organise flows without changing URLs.
- Guard routes centrally, not per screen.

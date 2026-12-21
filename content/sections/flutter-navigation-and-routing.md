---
id: flutter-navigation-and-routing
title: Navigation and routing
kind: learn
stage: core
baseHours: 8
prerequisites:
  - flutter-user-input-and-forms
lastReviewed: "2026-12-21"
summary: "Navigation and routing: Navigator, go_router, deep links, nested tabs. Real apps have dozens of screens, bottom tabs, login redirects and links from emails or notifications. Picking a declarative router early saves a painful rewrite later."
whyItMatters: Real apps have dozens of screens, bottom tabs, login redirects and links from emails or notifications. Picking a declarative router early saves a painful rewrite later.
whatToLearn:
  - Imperative `Navigator.push`/`pop`, returning results from a screen
  - "Declarative routing with `go_router`: routes, path and query parameters, `context.go` vs `context.push`"
  - "`ShellRoute`/`StatefulShellRoute` for bottom navigation that keeps each tab's stack"
  - Redirects for auth guards
  - Deep links / app links on Android and universal links on iOS
  - Dialogs, bottom sheets and full-screen modals as routes
howToLearn:
  - mode: read
    guidance: Read the Flutter "Navigation and routing" overview, then the go_router package README and examples.
  - mode: drill
    guidance: "Implement the same 3-screen flow twice: once with `Navigator`, once with `go_router`. Write down which was easier to reason about."
  - mode: build
    guidance: A 3-tab app (Home, Search, Profile) where each tab keeps its own back stack, plus a `/item/:id` route reachable from a deep link.
proofOfSkill: Open your app with `adb shell am start -a android.intent.action.VIEW -d "myapp://item/42"` (or the iOS simulator equivalent) and land on the right screen with a working back button.
commonMistakes:
  - Mixing `Navigator.push` and go_router randomly so the URL and stack disagree
  - Passing big objects through routes instead of IDs, which breaks deep links
  - Putting auth checks in every screen instead of one router redirect
resources:
  - title: Navigation and routing
    url: https://docs.flutter.dev/ui/navigation
    type: read
    free: true
    checkedOn: 2026-12
  - title: go_router package
    url: https://pub.dev/packages/go_router
    type: read
    free: true
    checkedOn: 2026-12
  - title: Deep linking
    url: https://docs.flutter.dev/ui/navigation/deep-linking
    type: read
    free: true
    checkedOn: 2026-12
---

`go_router` maps URL-like paths to screens. Because every screen has a path, deep links, web URLs and redirects (for example "not logged in → /login") all work through one mechanism.

```dart
final router = GoRouter(
  initialLocation: '/home',
  redirect: (context, state) {
    final loggedIn = auth.isLoggedIn;
    final atLogin = state.matchedLocation == '/login';
    if (!loggedIn && !atLogin) return '/login';
    if (loggedIn && atLogin) return '/home';
    return null;
  },
  routes: [
    GoRoute(path: '/login', builder: (_, __) => const LoginScreen()),
    GoRoute(path: '/home', builder: (_, __) => const HomeScreen(), routes: [
      GoRoute(path: 'item/:id',
        builder: (_, s) => ItemScreen(id: s.pathParameters['id']!)),
    ]),
  ],
);
// MaterialApp.router(routerConfig: router)
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Pass IDs in routes, load data on the destination screen.
- Use redirects for auth guards.
- `StatefulShellRoute` keeps per-tab stacks.

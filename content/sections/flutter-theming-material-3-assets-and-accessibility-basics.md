---
id: flutter-theming-material-3-assets-and-accessibility-basics
title: Theming, Material 3, assets and accessibility basics
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - flutter-layout-and-responsive-design
lastReviewed: "2026-12-21"
summary: "Theming, Material 3, assets and accessibility basics: ThemeData, dark mode, fonts, images, semantics. A consistent theme is what makes an app look professional instead of a tutorial. Centralising colours and text styles also means dark mode and rebranding take minutes, not days."
whyItMatters: A consistent theme is what makes an app look professional instead of a tutorial. Centralising colours and text styles also means dark mode and rebranding take minutes, not days.
whatToLearn:
  - "`ThemeData` with `useMaterial3`, `ColorScheme.fromSeed`, light and dark themes, `ThemeMode`"
  - "`TextTheme` roles (displayLarge, titleMedium, bodyMedium) instead of hardcoded sizes"
  - Component themes (`FilledButtonTheme`, `CardTheme`, `InputDecorationTheme`) and `ThemeExtension` for custom tokens
  - "Assets: images at 1x/2x/3x, custom fonts in `pubspec.yaml`, SVGs with `flutter_svg`, app icons and splash screens"
  - Cupertino widgets and adaptive constructors for an iOS feel
  - "Accessibility basics: contrast, tap target size, text scaling, `Semantics` labels"
howToLearn:
  - mode: read
    guidance: Read the Material 3 theming guide and the Flutter accessibility page.
  - mode: drill
    guidance: Pick three brand colours, generate schemes with `ColorScheme.fromSeed`, and switch the whole app between light, dark and system with one toggle.
  - mode: build
    guidance: A settings screen with theme mode, accent colour picker and font-size preview that updates the whole app live.
proofOfSkill: Turn on the largest system font size and TalkBack/VoiceOver; your screens still fit and every icon button is announced with a meaningful label.
commonMistakes:
  - "Hardcoding `Colors.blue` and `fontSize: 14` all over the codebase"
  - Forgetting to declare assets in `pubspec.yaml`, then getting "Unable to load asset"
  - Icon-only buttons without `tooltip` or semantics labels
resources:
  - title: Use themes to share colors and font styles
    url: https://docs.flutter.dev/cookbook/design/themes
    type: read
    free: true
    checkedOn: 2026-12
  - title: Material 3 design
    url: https://m3.material.io
    type: read
    free: true
    checkedOn: 2026-12
  - title: Accessibility in Flutter
    url: https://docs.flutter.dev/ui/accessibility-and-internationalization/accessibility
    type: read
    free: true
    checkedOn: 2026-12
---

Material 3 generates a full, accessible palette from one seed colour. Widgets read colours from `Theme.of(context).colorScheme`, so changing the seed or switching to dark mode updates everything consistently.

```dart
MaterialApp(
  themeMode: ThemeMode.system,
  theme: ThemeData(
    colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF0B6E4F)),
    textTheme: GoogleFonts.interTextTheme(),
  ),
  darkTheme: ThemeData(
    colorScheme: ColorScheme.fromSeed(
      seedColor: const Color(0xFF0B6E4F), brightness: Brightness.dark),
  ),
  home: const HomeScreen(),
);
// in a widget:
final cs = Theme.of(context).colorScheme;
Text('Hello', style: Theme.of(context).textTheme.titleLarge);
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- One seed colour → full light and dark schemes.
- Read colours and text styles from the theme, never hardcode.
- Declare every asset and font in `pubspec.yaml`.
